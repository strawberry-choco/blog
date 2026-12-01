---
title: On Mocks for Automated Tests
date: 2024-06-09
---

Automated tests ensure that future changes do not break existing functionalities. Thus, false positives are undesired and a sign of badly written tests. Just like there is clean code for production code, there are also best practices when it comes to writing test code.

From my personal experience, teams do not pay enough attention to the quality of test code and patterns used therein, leading to substandard tests. This in turn bites the team back in the future, when all kinds of bugs creep in even though the test coverage is high.

One of the disaster areas is mocking. We will go into detail about the dos and don'ts, and when to use and not to use it.

## Duplication of Mocks

Don't: Write a mock for a service in every test file, only mocking the parts needed in that test file.

Do: Have only one mock for that service and share it across all tests in the code base.

When we update the behaviour of a service, we need to check that all of its mocks still adhere to the assumptions they made in the past about the service's behaviour. When every test file have their own version of the mock, then this manual process will be painful and the team will not do it enough.

It is, thus, much easier to have only one version of the mock and only that one needs to be kept up to date.

## Residence of Mocks

Don't: Have mocks places spread out in the code base without a consistent pattern.

Do: Put mocks near their actual implementation. Alternatively, use a single folder where all mocks can be found.

After changing the behaviour of a certain piece of code, updating its related mocks can be forgotten by accident, leading to outdated mocks. By placing mocks near their actual implementation, such as in the same folder, the occurrence of this mistake can be reduced.

In cases where we can't do that, for example in Java, we can have a folder where all mocks reside. It can be a folder called “mocks” and inside it replicate the folder structure of the source code. As an example, in Java, `src/main/java/io/cloudflight/foo/bar/Service.java` would have a mock in `src/tests/java/mocks/io/cloudflight/foo/bar/ServiceMock.java`.

In case of external dependencies, the dependency owner is responsible to provide the mocks and keep it updated. This means the mocks of the external dependency should be importable either in the same dependency package or a separate one. With this, the user of that dependency does not need to care about it.

## Quality of Mocks

Don't: Write mocks that don't or only partially adhere to the production behaviour.

Do: Mocks should mimic production behaviour as close as possible.

For code base internal mocks, helper libraries like [moq](https://github.com/dvabuzyarov/moq.ts), [jest-auto-spies](https://github.com/hirezio/auto-spies/tree/master/packages/jest-auto-spies) and [Mockito](https://site.mockito.org/) can help with writing interface conform, type safe mocks. They reduce another source of potential errors that can happen when writing mocks.

For providers of libraries and APIs, we need to take one step further. There is an explicit interface/API contract that needs to be fulfilled. Manually verifying the mocks we provide is an option, but leads to unnecessary manpower drain and potential for human error. Since we already have tests to ensure the consistent behaviour of our contract, we can run those same tests on our mocks to verify they are up to standard too.

## Cost of Mocks

When to or not to mock is a topic that can be debated for hours. This article won't provide a clear-cut answer to add fuel to the fire. Instead, we will provide perspective on one of the criteria for that decision: cost of mocks.

### 1. Setup Cost

The setup cost involves creating and configuring objects. Is the setup cost of the mock much lower than the actual implementation? That can be a factor in deciding if mocks should be used.

### 2. Runtime Cost

The actual implementation can take a long time to run, in case it contains expensive calculations or needs to make API calls. It should be weighted how costly it is to use the actual implementation in the tests.

As an example, the H2 database was used in tests as a replacement for RDMS, since it is faster by storing everything in memory. Of course, it came with its own issues. Then Testcontainers came along and put RDMS in containers. With this new technology, databases can write everything to memory too without any modification. The runtime cost of using the actual implementation has become much faster, rendering the need for a database mock superfluous.

### 3. Maintenance Cost

Maintaining mocks is critical to ensure the accuracy of your tests. Failing to update mocks when the actual implementation changes can lead to unreliable tests and increased maintenance efforts. Be prepared to allocate time for maintaining mocks as your codebase evolves.
