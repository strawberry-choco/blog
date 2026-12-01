---
title: Feedback Cycle – Proactive Cross Functional Code Quality Improvement
date: 2024-07-14
---

## Introduction

The company I currently work for accepts and delivers projects from other big companies across diverse industries and technologies. Because of that, our project teams do not communicate much with each other, since there are no dependencies between them at all. From a technical standpoint, this led to each project team having to make the same decisions every time, have different levels of code quality and even very different set of practices in place.

My team's task is to improve the frontend code quality of all of the company's projects and standardization of frontend tooling. Projects should be able to keep their code's quality above a certain level even without constant intervention of experts.

## Our Approach

We introduced a so called feedback cycle, which consists of two parts. The first one is an interview with the frontend build service team about the projects experiences in frontend development, the pain points, which part of their frontend costed the most resource to develop and maintain, and so on. This interview only lasts one hour. The results will be discussed within the frontend build service team, action items created and prioritized.

The second part is a code base review. The projects gives the frontend build service access to their code, which can be in the form of version control access or a zip. A recommendation list will be created and handed over to the project with potential improvements. Whether, what and when the project team implements that list is up to the project.

## Results

Many interesting insights have been gathered with the interview. To name a few: A notable one is the EAA 2025 (european accessibility act) and its potential impact on our customers. A separate initiative got started just to tackle this. Another example is we found out the internal frontend documentation is hard to follow, which got a rework right afterwards.

A common code recommendation collection got created from the code reviews with 68 common code smells. 65 of them got automated with static analysis tools such as eslint. All projects using the company's eslint plugin will benefit from reduced code smells.

## Learnings

Don't expect projects to come to you with their problems. They only do that for processes that are way too painful not to. Go to them and they will show you a lot what you don't know.

For gathering feedback, questions like "what do you like about X" won't lead to qualitative answers. Instead, "tell me 3 things you like about X" and waiting for the participants to actually deliver 3 aspects is much better. The first approach is more fuzzy and doesn't set a standard for answers. Whereas the second one is very concrete in what is demanded.

Projects that participated in the feedback cycle have shown to be more proactive in involving themself in future initiatives. This is probably because a communication channel has already been established between the frontend build service and the project itself. Meaning, the barrier to involvement has been lowered.

## Afterwords

What we did here did not solve the core challenge of our communication structure, which stems from our integral business model. It needs to be solved at least on the level where it is introduced. Our feedback cycle is merely a band aid. This does not mean our business model is, thus, "bad". It just has different tradeoffs. Every project team, for example, has high degree of autonomy and does not need consensus from outside to proceed with their initiatives.

This article exists to share something we, I and the team was in, did and felt others might benefit from it too.
