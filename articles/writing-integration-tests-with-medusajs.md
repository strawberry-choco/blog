---
title: Writing Integration Tests with MedusaJs
date: 2024-04-03
---

We have a project where we use [MedusaJs](https://medusajs.com/) and here is how we set our code base up for integration tests. What we want to have working at the end: Medusa services can be tested against a real database.

## Test Case Setup

The first thing we did was to ditch `jest` for `vitest`. Not that `jest` is awful or what we did later wouldn't work with `jest`. We are already using the `vite` ecosystem in our frontend and didn't see why we would want to have two different test frameworks.

The test driven development approach suits this use case quite will. Thus, writing a simple test for a service that, of course, does not work is our next step. Since there is already a `OnboardingService` provided by the MedusaJs boilerplate generated with `npx create-medusa-app@latest`, we can use that.

```typescript
// imports omitted

describe('OnboardingService', () => {
    let service: OnboardingService;

    // ???

    it('given service when retrieving data then data exists after retrieving', async () => {
        const data = await service.retrieve();

        expect(data).toBeDefined();
    });
});
```

Now we need to ask how we can create the service. It has two dependencies, the `EntityManager` from `typeorm` and the `OnboardingRepository`. Funnily enough, `OnboardingRepository.manager` is of type `Entitymanager` and we can directly use that.

```typescript
// imports omitted

describe('OnboardingService`, () => {
    let service: OnboardingService;

    beforeEach(() => {
        service = new OnboardingService({
            manager: OnboardingRepository.manager,
            onboardingRepository: OnboardingRepository,
        });
    });

    it('given service when retrieving data then data exists after retrieving', async () => {
        const data = await service.retrieve();

        expect(data).toBeDefined();
    });
});
```

Now let's run `vitest run` and see what happens.

![Vitest failing with ColumnTypeUndefinedError on OnboardingState#current_step](./assets/writing-integration-tests-with-medusajs/s1.png)

Say what? Typescript decorators do not work? After some research we found out that `esbuild`, which `vite` uses per default, does not support decorators. The alternative is to use `@rollup/plugin-swc`. So we add the following config to `vite`.

```typescript
    // ...
    esbuild: false,
    plugins: [
        swc({
            jsc: {
                parser: {
                    syntax: 'typescript',
                    dynamicImport: true,
                    decorators: true,
                },
                target: 'es2021',
                transform: {
                    decoratorMetadata: true,
                },
            },
        }),
    ],
    // ...
```

Now let's run the tests again.

![Vitest failing with TypeError: this.activeManager_.withRepository is not a function](./assets/writing-integration-tests-with-medusajs/s2.png)

## Connecting to the Database

`activeManager_` is the `OnboardingRepository.manager` we passed in. The `withRepository` method exists on its type. How can it not work? So we take a look at the implementation of `OnboardingRepository`.

```typescript
import { dataSource } from '@medusajs/medusa/dist/loaders/database';
import { OnboardingState } from '../models/onboarding';

const OnboardingRepository = dataSource.getRepository(OnboardingState);

export default OnboardingRepository;
```

`dataSource` is from medusa. Thus, we go into the source of medusa, in order to see how they create `dataSource`. Wait a minute...

```typescript
// https://github.com/medusajs/medusa/blob/2d00625729e7dab02149751327239992dea3a8e1/packages/medusa/src/loaders/database.ts

export let dataSource: DataSource

// ...

if (process.env.NODE_ENV === "test") {
  dataSource = {
    getRepository: (target) => new Repository(target, {} as any) as any,
    getTreeRepository: (target) => new TreeRepository(target, {} as any) as any,
  } as unknown as DataSource
}

// ...
```

Mocking `dataSource` directly in the source code instead of somewhere in the test setup? I hope this code is not in the compiled output. \<Checks code in `node_modules`.\> Uff... is... is it also mocking `dataSource` when I execute our own tests? \<Debugs into the test.\> Yes, it does... fuck.

Thankfully, a few lines down lies the real initialization code for `dataSource`. We can call it manually to overwrite the mocked `dataSource`.

```typescript
// https://github.com/medusajs/medusa/blob/2d00625729e7dab02149751327239992dea3a8e1/packages/medusa/src/loaders/database.ts

export default async ({
  container,
  configModule,
  customOptions,
}: Options): Promise<DataSource> => {
  const entities = container.resolve("db_entities")

  const connectionString = configModule.projectConfig.database_url
  const database = configModule.projectConfig.database_database
  const extra: any = configModule.projectConfig.database_extra || {}
  const schema = configModule.projectConfig.database_schema || "public"

  dataSource = new DataSource({
```

What is important is it must happen before `dataSource` gets imported by anything. We can use vitest's [setupFiles](https://vitest.dev/config/#setupfiles) for that. Furthermore, we copy the `.env` file to `.env.test`. The content are the same for now. After adding the following setup file, we run the tests again.

```typescript
import loadDatabase from '@medusajs/medusa/dist/loaders/database';
import medusaConfig from '../../../medusa-config';
// other imports omitted

beforeAll(async () => {
    await loadDatabase({
        container: awilix.createContainer(),
        configModule: { ...medusaConfig, featureFlags: {}, modules: {} },
    });
});
```

![Vitest failing with AwilixResolutionError: could not resolve db_entities](./assets/writing-integration-tests-with-medusajs/s3.png)

We forgot that the initialization function from medusa reads the needed database entities from the awilix container. Let's add that too.

```typescript
import loadDatabase from '@medusajs/medusa/dist/loaders/database';
import medusaConfig from '../../../medusa-config';
// other imports omitted

beforeAll(async () => {
    const container = awilix.createContainer();

    container.register({
        db_entities: awilix.asValue([OnboardingState]),
    });

    await loadDatabase({
        container,
        configModule: { ...medusaConfig, featureFlags: {}, modules: {} },
    });
});
```

![Vitest failing with a PostgreSQL connection error](./assets/writing-integration-tests-with-medusajs/s4.png)

## Database Setup

Looks good. Now we need to setup a postgres database for our test suite. Vitest [supports global setup files](https://vitest.dev/config/#globalsetup), which we can use in combination with [testcontainers-node](https://github.com/testcontainers/testcontainers-node) to start postgres and redis automatically. Code omitted here since we just took the code from the official doc.

![Vitest failing with Migrations missing](./assets/writing-integration-tests-with-medusajs/s5.png)

## Running Migrations

Migrations are missing. I have the feeling we are not missing much until we get everything working. Let's just fix this real quick too. Where can I find the code for running migrations?

`https://github.com/medusajs/medusa/blob/2d00625729e7dab02149751327239992dea3a8e1/packages/medusa/src/commands/migrate.js`

\<flips table\> WHY CAN'T YOU JUST BE NORMAL AND CREATE PROPER ABSTRACTIONS? HOW AM I SUPPOSED TO CALL THIS IN MY CODE WHEN YOU PUT A `process.exit` IN THERE? \<sigh\>

I have a very bad idea. Compared to anything else, it will just work, but it's a really really bad idea. Let's spawn `npx medusa migrations run` as a subprocess in Node.js. We can do that in vitest's `globalSetup`.

```typescript
import { spawn } from 'node:child_process';
import { join, normalize } from 'node:path';

export async function setup(): Promise<void> {
    return await new Promise((resolve, reject) => {
        const migrationProcess = spawn('npx', ['medusa', 'migrations', 'run'], {
            // replace this with your root directory
            cwd: normalize(join(__dirname, '..', '..', '..')),
            env: process.env,
        });

        // ...
        // see https://nodejs.org/api/child_process.html#child_processspawncommand-args-options for reference
        // ...

        migrationProcess.on('error', (code) => {
            console.error('DB migration failed with code', code);
        });

        migrationProcess.on('close', (code) => {
            if (code === 0) {
                resolve();
            } else {
                printLogs(logs);
                reject(new Error(`DB migration failed with code ${code}`));
            }
        });
    });
}
```

Now we get the same `this.activeManager_.withRepository is not a function` error... I have no idea why, but after changing the medusa setup code and test code to the following, it worked. We are using `dataSource.manager` instead of the one from the repository, but why the repository one does not work is still strange to me.

```typescript
// imports omitted

beforeAll(async () => {
    const container = awilix.createContainer();

    container.register({
        db_entities: awilix.asValue([OnboardingState]),
    });

    const dataSource = await loadDatabase({
        container,
        configModule: { ...medusaConfig, featureFlags: {}, modules: {} },
    });

    container.register({
        manager: awilix.asValue(dataSource.manager),
    });

    globalThis.__injectionContainer = container;
});
```

```typescript
// imports omitted

describe('OnboardingService', () => {
    let container: AwilixContainer;
    let service: OnboardingService;

    beforeEach(() => {
        container = globalThis.__injectionContainer;
        container.register({
            onboardingRepository: awilix.asValue(OnboardingRepository),
            onboardingService: awilix.asClass(OnboardingService),
        });

        service = container.resolve<OnboardingService>('onboardingService');
    });

    afterEach(async () => {
        await container.dispose();
    });

    it('given service when retrieving data then data exists after retrieving', async () => {
        const data = await service.retrieve();

        expect(data).toBeDefined();
    });
});
```

## Other pitfalls

If the config of `.env.test` differs from `.env`, don't forget to set the `override` flag of `dotenv` in `medusa-config.js`, since `dotenv` does not overwrite existing values. My hypothesis is `vite` already loads `.env`. The call to `medusa-config.js`, which happens later thus does nothing.

It might be tempting to use [this function](https://github.com/medusajs/medusa/blob/2d00625729e7dab02149751327239992dea3a8e1/packages/medusa/src/loaders/models.ts#L23) to load all models. After trying it out I got some `metadata does not exist for ...` error and stopped there.

## Closing Notes

That's it. Setting up a proper integration test environment with medusa was quite the roller coaster, since they never designed it with this use case in mind. Nonetheless, everything should be working now.
