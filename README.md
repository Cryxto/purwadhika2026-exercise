# Purwadhika 2026 Exercise

Exercises and code challenges from the Purwadhika bootcamp, written in JavaScript and TypeScript.

## Requirements

- Node.js
- [pnpm](https://pnpm.io/) 10

## Setup

```sh
pnpm install
```

## Running an exercise

TypeScript files run directly with [tsx](https://tsx.is/), and JavaScript files run with Node:

```sh
pnpm exec tsx src/13-11-2026/oop-exercise.ts
node src/5-11-2026/exercise_array_function.js
```

Type-check the whole project (including the Effect diagnostics) with:

```sh
pnpm typecheck
```

## Web pages and backend

[Vite](https://vite.dev/) serves browser code, [tsdown](https://tsdown.dev/) builds backend code, and both can use [Effect](https://effect.website/) v4.

| Command | What it does |
| --- | --- |
| `pnpm dev` | Vite dev server on http://localhost:5173, proxying `/api` to port 3000 |
| `pnpm dev:api` | Runs the demo API ([server.ts](src/demo/api/server.ts)) on port 3000 and reloads on changes |
| `pnpm build` | Builds pages into `dist/web` and servers into `dist/server` |
| `pnpm preview` | Serves the built pages |
| `pnpm start:api` | Runs the built demo API |

To see the demo, run `pnpm dev:api` and `pnpm dev` in two terminals, then open http://localhost:5173/demo/web/.

### Adding a web exercise

Create a folder with an `index.html` that loads a script, and optionally link it from [src/index.html](src/index.html):

```html
<!-- src/my-exercise/index.html -->
<script type="module" src="./main.ts"></script>
```

The script can be `.ts` or `.js`. Open it at http://localhost:5173/my-exercise/. Keep the trailing `/` and leave out `src`, because Vite already serves from inside `src/`. Without the trailing `/` the page is blank (404).

### Adding a server

Name the entry file `server.ts` anywhere under `src/`. `pnpm build:api` builds `src/my-api/server.ts` into `dist/server/my-api/server.mjs`. Run it during development with `pnpm exec tsx watch src/my-api/server.ts`.

### React

React 19 and `@vitejs/plugin-react` are installed, and the plugin is on in [vite.config.ts](vite.config.ts) for every page. A React exercise is a normal web exercise whose page has a `<div id="root">` and loads a `.tsx` file. See [3-12-2026](#3-12-2026-react-profile-card) for a full example.

### Tailwind

[Tailwind CSS](https://tailwindcss.com/) 4 is set up with `@tailwindcss/vite` in [vite.config.ts](vite.config.ts). A page opts in by importing it in its own CSS (`@import "tailwindcss" source("./")`, see [styles.css](src/3-12-2026/styles.css)). The `source("./")` part makes Tailwind scan only that folder, so the other exercises are not affected. There is no `tailwind.config.js`: colors, fonts and animations are declared in `@theme` in the CSS, and become classes like `bg-paper`, `text-ink-soft` and `font-sc`.

Class names are written out in full in the code (never built from pieces like `` `text-${size}` ``), because Tailwind finds classes by scanning the source text.

## Editor

`tsc` is TypeScript 7 (the native compiler), patched on install by [@effect/tsgo](https://github.com/Effect-TS/tsgo) to add Effect diagnostics. In VS Code, install the recommended extension, choose the workspace TypeScript version when asked, and restart the editor.

## Project structure

| Folder | Contents |
| --- | --- |
| `src/code_challenge_1/` | Code challenge 1 (JS) with the challenge screenshots |
| `src/5-11-2026/` | Array and function exercises: triangle pattern, FizzBuzz, BMI, filtering even numbers, splitting a sentence (JS, plus a TS port) |
| `src/13-11-2026/` | Object-oriented programming exercises (TS) with the slide screenshots |
| `src/17-11-2026/` | Algorithm and data structure exercises (TS) with the slide screenshots |
| `src/19-11-2026/` | TypeScript and Promise exercises (TS) with the slide screenshots |
| `src/26-11-2026/` | HTML and CSS: a blog preview card, plus a web component experiment |
| `src/1-12-2026/` | Responsive design: a product preview card (Figma design screenshots included) |
| `src/3-12-2026/` | React (Vite + React 19, TSX): a flip-card profile business card, with its pen.dev design |
| `src/demo/` | Example web page and Effect API sharing one schema |

### 5-11-2026: Array and function exercises

[exercise_array_function.js](src/5-11-2026/exercise_array_function.js) is the original, and [exercise-array-n-cuntion.ts](src/5-11-2026/exercise-array-n-cuntion.ts) is its typed port. Both define a small `RichNumber` helper class (extends `Number`) used by the exercises, and contain these functions:

| Function | What it does | Example |
| --- | --- | --- |
| `trianglePattern(height)` | Prints a number triangle with zero-padded numbers | `trianglePattern(4)` prints `01` / `02 03` / `04 05 06` / `07 08 09 10` |
| `fizzBuzz(n)` | Prints 1 to `n`, replacing multiples of 3 with `Fizz`, of 5 with `Buzz` and of both with `FizzBuzz` | `fizzBuzz(6)` prints `1, 2, Fizz, 4, Buzz, Fizz` |
| `bmi(weight, height)` | Returns the BMI category: `less weight`, `ideal`, `overweight`, `very overweight` or `obesity` | `bmi(70, 1.7)` returns `ideal` |
| `oddNumberInArrayRemover(array)` | Returns a new array with only the even numbers | `[1,2,3,4,5,6]` returns `[2,4,6]` |
| `sentenceToWordsEasyWay(sentence)` | Splits a sentence into an array of words | `"Hello World"` returns `["Hello", "World"]` |

[scratchpad1.js](src/5-11-2026/scratchpad1.js) is a scratch file for trying out the triangle loop.

### 13-11-2026: OOP exercises

[oop-exercise.ts](src/13-11-2026/oop-exercise.ts) holds both exercises:

- **Exercise 1: students.** Seeds random students with [Faker](https://fakerjs.dev/) and computes the highest, lowest and average age and score.
- **Exercise 2: transaction.** A `Product` class and a `Transaction` class with `addToCart`, `total`, `showBill` and `checkout`. Duplicate products are merged case-insensitively, amounts are formatted as IDR, and `checkout` prints a receipt with `console.table` and returns the transaction data.

### 17-11-2026: Algorithm and data structure exercises

[algo-n-ds.ts](src/17-11-2026/algo-n-ds.ts) holds eight exercises. Each has a `console.log` with the slide's examples at the bottom:

| # | Function | What it does | Example |
| --- | --- | --- | --- |
| 1 | `converSheetTitle(input)` | Converts an Excel column title to its column number (base 26 with letters as digits) | `"AB"` returns `28` |
| 2 | `findSingle(nums)` | Finds the number that appears only once | `[4,1,2,1,2]` returns `4` |
| 3 | `anagramCheck(s, t)` | Checks whether two strings are anagrams by comparing letter counts | `"anagram"`, `"nagaram"` returns `true` |
| 4 | `climbStairs(n)` | Counts the distinct ways to climb `n` steps taking 1 or 2 at a time (a Fibonacci loop, no recursion) | `5` returns `8` |
| 5 | `findMajorityNums(nums)` | Finds the element that appears at least half the time | `[2,2,1,1,1,2,2]` returns `2` |
| 6 | `convertRomanNumber(roman)` | Converts a Roman numeral to an integer, handling subtractive pairs like `IV` and `CM` | `"MCMXCIV"` returns `1994` |
| 7 | `pascalTriangle(n)` | Returns the first `n` rows of Pascal's triangle | `5` returns `[[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1]]` |
| 8 | `findProfit(prices)` | Finds the best single buy-then-sell profit in one pass with a running minimum | `[7,1,5,3,6,4]` returns `5` |

### 19-11-2026: TypeScript and Promise exercises

[ts-n-promise.ts](src/19-11-2026/ts-n-promise.ts) holds three exercises so far:

| # | Function | What it does | Example |
| --- | --- | --- | --- |
| 1 | `mergeStudentsArray(...students)` | Merges arrays of students (`name`, `email`) and removes duplicates by name | Two overlapping lists give 3 unique students |
| 2 | `swapKV(arrayOfRecords)` | Swaps every property and value in each object | `[{ name: "David", age: 20 }]` returns `[{ David: "name", 20: "age" }]` |
| 3 | `factorial(n)` | Calculates a factorial with recursion | `5` returns `120` |

### 26-11-2026: HTML and CSS card

Open http://localhost:5173/26-11-2026/ with `pnpm dev`.

[index.html](src/26-11-2026/index.html) is a blog preview card built from [image.png](src/26-11-2026/image.png). It uses fixed pixel sizes on purpose (not responsive), to practice the basics:

- The box model (`width`, `padding`, `border`, `margin`) and centering with `margin: 0 auto`.
- Stacking with normal flow, and a flex row for the author line.
- `border-radius`, `box-shadow`, and a picture drawn in CSS with `::before` / `::after` and `position: absolute` instead of a photo.
- BEM class names such as `card__image` (block, then `__` element).

The [app/](src/26-11-2026/app/) folder is a web component experiment (a small `WebComponent.register` helper and a `RichButton` class). It is not loaded by the page yet, because the `<script>` tag in `index.html` is commented out.

### 1-12-2026: Responsive product card

Open http://localhost:5173/1-12-2026/ with `pnpm dev`.

[index.html](src/1-12-2026/index.html) is the Figma "product preview card" ([exc-1.png](src/1-12-2026/exc-1.png), [exc-1-1.png](src/1-12-2026/exc-1-1.png)): image beside the text on desktop, image above the text on mobile. It is built mobile-first, in four steps (numbered in the code comments):

| Step | What it does |
| --- | --- |
| Viewport meta tag | Makes phones use their real width instead of pretending to be about 980px |
| `box-sizing: border-box` | Makes `width: 50%` include padding and border, so two halves fit |
| Flexible sizes | `width: 100%` with `max-width`, and `object-fit: cover` on the image |
| Media query | `@media (min-width: 640px)` switches the card from a column to a row |

To see it change, press **F12**, then **Ctrl+Shift+M** for the device toolbar, and drag the width across 640px. The image is a `placehold.co` placeholder until the real photo is exported from Figma.

### 3-12-2026: React profile card

Open http://localhost:5173/3-12-2026/ with `pnpm dev`.

A business card for a profile page, with a front and a back. It was designed first in pen.dev ([profile-card.pen](src/3-12-2026/profile-card.pen), reference: [profile-site-concept.png](src/3-12-2026/profile-site-concept.png)), then built with React and Tailwind. Swipe the card sideways (or click it, or press Enter / an arrow key while it is focused) to flip it. A faint hint under the card says how.

| Front | Back |
| --- | --- |
| ![Card front: name, title, website, company and links](src/3-12-2026/docs/front.png) | ![Card back: tagline and details rows](src/3-12-2026/docs/back.png) |

The faint line under each card is the hint. It says "Swipe" on touch screens (these shots were taken that way) and "Click" with a mouse.

The code is split into small pieces, each with one job:

| File | Role |
| --- | --- |
| `main.tsx`, `App.tsx` | Start React and lay out the page |
| `data/profile.ts` | The profile text and links, and the types for them. Edit your info here |
| `hooks/useFlipCard.ts` | Flip state plus the swipe, click and keyboard handlers |
| `components/ProfileCard.tsx` | The 3D flip container, built from the pieces below |
| `components/CardFace.tsx` | One side of the card: the paper, shadow, size and `inert` when hidden |
| `components/CardFront.tsx`, `CardBack.tsx` | The two sides, each filled from a `Profile` prop |
| `components/DetailRow.tsx` | One label and value row on the back |
| `components/LineText.tsx` | Plain text or an external link |
| `components/FlipHint.tsx` | The faint swipe or click hint and the screen reader message |
| `styles.css` | Tailwind import, the colors, fonts and animations (`@theme`) |

The card is responsive in two modes. Below 720px wide it is a tall, centered card with normal `rem` text sizes. From 720px up (`min-[720px]:` classes) it becomes the real business-card shape (7:4), and `--spacing` is re-pointed to a container-based unit (`100cqw / 1050`). Utilities like `px-84` and `text-[--spacing(60)]` then mean "84 and 60 pixels of the original 1050px-wide design", so the whole card shrinks together.

## Tooling

- TypeScript 7 with `strict`, `noUncheckedIndexedAccess` and bundler module resolution (see [tsconfig.json](tsconfig.json))
- Vite, tsdown, tsx and Effect v4
- React 19 and Tailwind CSS 4 for the React pages
- [@faker-js/faker](https://fakerjs.dev/) for seed data
