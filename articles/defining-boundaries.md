---
title: Defining Boundaries
date: 2022-12-21
---

A type signature is not a boundary, though I believed it was for a long time. If the compiler accepted the types, I assumed the pieces of code were properly separated. Then I tried to explain why passing data around is safer than passing behavior, and the argument fell apart. Higher-order functions pass behavior, and I use them all the time. Plain JavaScript gives me no confidence about the type of the data I receive. There was a blind spot in my knowledge I did not realize before.

The mistake was to confuse the boundary with the contract. A boundary decides what the code on the other side is allowed to know. The contract states what is promised about what crosses. The type system is one way to enforce the part of the contract it can see.

## What is a boundary?

Let's start from the beginning: we have pieces of code, and some call others. When we change one piece, we want the area of effect to be as small as possible. Compartmentalization of impact is the goal, but it is a property of the dependency graph before it is a property of the type annotations. If every module can see every other module, strong types will document the mess without reducing it.

So what makes the area of effect small? A boundary that hides as much as possible. The other side should know what it needs in order to call us and nothing more. Parnas called this information hiding in 1972, and the name has survived because it is accurate. A wide interface with perfect types still couples every caller to every member.

Inside that boundary, the contract describes what is allowed to cross. The contract can talk about the shape of the data, but it can also talk about behavior. Is the function pure? Does it touch the network? Does it mutate its input? How long does it take? The more of those promises we can state, the fewer assumptions the caller has to make. The question is which mechanism can state them.

## What the type system checks

Take the following function:

```typescript
declare function sort<T>(data: T[], compareFn: (a: T, b: T) => number): T[];
```

What does the signature tell us? The first parameter is an array, and the second is a function that takes two elements and returns a number. The return value is an array of the same element type. If we pass a boolean instead of an array, or a comparator that returns a string, the type checker complains. That is real value. The contract is checked in the editor, before the code runs.

What does it not tell us? It says nothing about whether `sort` returns a new array or sorts in place. Nothing in the type stops `compareFn` from being impure, inconsistent, or unable to define a total order. A comparator that returns `Math.random() - 0.5` type-checks perfectly. The function may print “Hello world” and return an empty array, and TypeScript will have nothing to say. The type system checks the shape of the deal, not the meaning.

Every mainstream type system I have used has the same limit. Data modeling is a well-covered topic; the challenge for better type systems lies in modeling behavior.

At the outer boundary the problem gets worse: `JSON.parse` returns `any`. An interface for an API response is a promise the compiler cannot verify, because there is no compiler on the other side of the wire. One `any` or one cast is enough to silence the check. The type system gives us confidence about the code we compile, not about the data we receive. Plain JavaScript does not even offer that much, but the runtime problem is the same in TypeScript.

![A clean two-ink diagram of two code modules separated by a boundary, with a contract passing through a gate](./assets/defining-boundaries/boundary.webp)

## What fills the gap?

Who says the sort function actually sorts the array? That was the question I could not answer with types. The answer is a test. A property test can state what the signature cannot: the output is a permutation of the input, and it is ordered according to `compareFn`. The same idea works at other boundaries. A contract test can check that a consumer and a provider agree on a payload. A unit test can pin the behavior a module promises to its callers.

Tests enforce a different kind of contract: they run later than the compiler, so the feedback loop is longer, and they cost more to maintain. But they can express behavior that no mainstream type system can express. Leaving them out of the picture is what made my original argument fail.

At the outer boundary we need one more mechanism: runtime validation. A schema checks the payload before the code trusts it, and the type system can then work with the parsed result. Without that check, the type is a comment with better syntax.

What about higher-order functions, then? They are fine by themselves. A function that takes a comparator passes behavior, but the type of the comparator states part of the contract, and a test can state the rest. The problem is behavior whose promises are invisible: a callback that secretly writes to the database, a listener that fires twice, a strategy that changes global state. In those cases we are passing assumptions.

## Conventions and documentation

Some promises are outside both the type system and the tests. We expect a function to do what its name says. We expect all parameters of a function to be used. We expect the documentation to be true to the behavior it describes. These are social contracts. Contracts between humans and not code. They are cheap to write and expensive to keep true. Names drift, documentation goes out of sync, and reviewers miss things.

![Conventions](https://user-images.githubusercontent.com/20382692/224534658-1ad86df7-f571-4fea-9286-b54f1f11f89e.jpg)

This is why I treat conventions and documentation as a fallback, not a foundation. They can express intent, which no test can capture, but a document that is not tested is only a hope.

## How to choose

Every contract mechanism has a cost. Types give the earliest feedback and the cheapest refactor, but they can only express what the language can express, and they disappear at runtime. Tests can express behavior, but they cost more to write and maintain, and they only cover what we thought to test. Conventions are free to state and expensive to enforce. The right question is which one catches the failures we care about at a price we are willing to pay.

Earlier is better, but only when the check is precise. A build failure is better than a warning, and a warning is better than a rule nobody checks. A strict check that is wrong is worse than all of them, because it teaches people to bypass the check.

## So data or behavior?

This brings me back to where I started: should code pass behavior around, or only data? The answer depends on what the boundary can promise. Data is easier to pass across a strong boundary because its contract is easier to state and check: a shape, a schema, a set of invariants. Behavior can cross too, but only when the boundary can state what the behavior promises. A language with an effect system can put more of that promise in the type. Haskell separates pure code from `IO`, for example, though `IO` itself does not say which effect is running. Most of us work in languages that say much less, so the promise has to live in tests, runtime checks and review.

The default I would choose is data across a boundary we do not control. Behavior can cross when the caller needs to vary it and the contract can be checked where the behavior is used. Behavior should not cross a boundary that cannot describe it. That is the rule I wish I had written down years ago.

None of this removes the need for judgement: a boundary is a place where we decide what to hide, what to promise and what to check. The type system is a useful tool for the promises it can see. For the rest, we need tests, runtime checks, conventions, or the honesty to admit that the boundary is not there.
