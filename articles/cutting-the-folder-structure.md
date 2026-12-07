---
title: Cutting the Folder Structure
date: 2022-12-29
---

> [!info]
> An earlier version of this essay was cross posted from the [Cloudflight engineering blog](https://engineering.cloudflight.io/cutting-the-folder-structure).

The folder structure I drew in 2022 answered where a file lives. It did not answer what the file is allowed to see.

Navigation was the visible benefit, and it is real. Editors search names, symbols, and paths faster than we can open folders. But search finds a file. It does not say who owns the file, which modules may import it, or whether the helper we are about to write exists under another name. Those questions decide whether a structure survives a growing code base, and a tree can answer them only when it is drawn as a boundary.

## What a folder is for

A folder hides information we do not need at the moment. That definition is correct, and it is incomplete. Hiding is what a folder does to a reader; a boundary is what it does to code. The two are easy to confuse because both look like a tidy tree.

Take a date formatter used by three features. In `platform/`, every feature may call it, and none of them owns it. In `text/`, only the text feature can use it without importing across the tree. The location is the policy; moving the file changes what the build should allow. A structure that is only a map can still look right in review, because nothing checks the map.

## Cut by kind or by feature

I used to call the two cuts horizontal and vertical. Both trees grow downward on screen, and “vertical” later had to mean nesting depth as well, so the names caused more confusion than they saved. Cutting by kind or by feature says what happens.

Cutting by kind puts every component in `component/`, every model in `model/`, and so on:

```
src/
|- component/
|- model/
|- pages/
|- util/
```

The tree is easy to explain, and it fails at the first feature. The categories come from a web application, so the names change from project to project; the failure does not. A crop tool needs a component for the toolbar, a model for the crop state, a page that mounts both, and a utility for the geometry, in four folders that know nothing about each other. The pull request touches four places and the reviewer has to rebuild the feature from the diff. That is the cost, not the scroll bar. A thousand files in one directory is a straw man; nobody works that way. The realistic failure is a tree that is perfectly navigable and still makes every change expensive.

Why does it fail? The first feature exposes it.

Cutting by feature puts those files together:

```
src/
|- color/
|- crop/
|- image/
|- text/
```

The crop change is now one folder, and a colleague looking for crop code has one place to start. The original essay stopped here and claimed the domains do not have much to do with each other. That is false, and the next example in the same essay contradicted it: `image/editor` and `image/filter` sat under one domain, and `crop` operates on images. Features share models and utilities. The question is not whether they relate. It is which direction the relation may run.

## Where shared code goes

When two features need the same thing, the first instinct is `common/`. It starts with a date formatter. It ends with a payment client and three copies of the same validation. Nobody can say what belongs there, because the only rule is “used in more than one place”.

Split it in two. `shared/` holds domain concepts that several features use, such as the image model that `crop` and `filter` both need. `platform/` holds code with no domain knowledge: date formatting, HTTP, logging. A thing moves into `shared/` when three features use it and it knows nothing about any one of them, and it moves out when it learns about a feature. `platform/` may not import a feature at all.

The threshold is a rule of thumb, not a law. Moving a thing too early creates a boundary that forces every feature through it. Moving it too late leaves the duplicate helper nobody found. I would rather pay the second cost for a while, because the first one is harder to undo.

## When a folder earns a level

The original essay's last rule was “too much nesting, use a prefix”. It did not say when. Three of the folders in its example were two levels deep and all three were flattened; the one branch that was three levels deep stayed nested after losing a level. The reader cannot apply that rule to a different tree.

What I should have written: a folder earns its level when it holds files of its own or marks a boundary that can be enforced. A folder with one child and no files is a prefix with extra steps. `color/rgb` and `color/hsl` hold one file each, so make them files. `image/` holds the public surface and keeps `editor` and `filter` from importing each other, so it stays. `image/filter/` owns the filter contract and every filter implements it, so the level buys something. `image/editor/` is a module with its own entry point, so it stays.

```
src/
|- color/
|  |- rgb.ts
|  |- hsl.ts
|- crop/
|- image/
|  |- index.ts
|  |- editor/
|  |- filter/
|     |- contract.ts
|     |- blackwhite/
|     |- sepia/
|- text/
|- shared/
|- platform/
```

Prefixes still have a use: a leaf module with no children and no contract of its own. If the editor were a standalone module with no `image/` domain around it, `image-editor` would be honest. The cost is that fuzzy search returns every `image-*` match for the query `image`, and the modules scatter alphabetically instead of collapsing under one folder. That cost is small at two modules and large at twenty.

## The tree has to fail the build

None of this survives by convention. The moment somebody imports `crop` from `text`, the tree is a drawing again. The rule has to live in a linter or a package boundary. A feature may import `shared` and `platform`. `shared` may import `platform`. Neither may import a feature. In a monorepo, make the boundary a package and let the build reject the import. The folder makes the rule visible; the build makes it true.

If I were starting a code base today, I would cut by feature at the top, put type folders inside a feature only after it has more than a handful of files, flatten the pure namespaces, and write the dependency rule before the first feature lands. The tree will still be wrong in two years. At least the wrong import will fail the build.