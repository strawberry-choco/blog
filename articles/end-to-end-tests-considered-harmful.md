---
title: End-to-End Tests Considered Harmful
date: 2024-05-04
---

I have seen quite some inexperienced teams writing a lot of E2E tests and nearly none of the other automated ones. Their reasoning being that E2E tests can cover the majority of code from frontend to backend to everything involved in the process of the user workflow. There is no need to invest much in other kinds of automated tests because of that. Theoretically correct, but reality is more complex than that.

The added value per E2E test is high when they are testing different user flows. It diminishes when we start testing invariants. For example, when the second test case is the same as the first one, except for, we click on the second item in the list instead of the first one. The added value in this case is only the click on the second item. Logging in, navigating to the page and everything else is already covered in the first test case.

With each added test to the test suite, with each more fine-grained detail we test, the overall value of each test decreases, whereas the cost increases linearly. The tendency of E2E tests running against timeouts from time to time multiplied by the amount of test cases is the maintenance cost needed to keep our test suite running.

There are projects where they need one full-time person just to fix their end-to-end tests so they pass. Nonetheless, next week some other tests fail yet again and the cycle repeats. The sunken cost fallacy then prevents the project to move on, and the situation only gets worse.

Does that mean E2E tests should not be used any more? No. Just like nearly everything else in engineering, there are tradeoffs. Only write a handful of E2E tests covering the critical paths of your application and stop there. Going overboard is not necessary.
