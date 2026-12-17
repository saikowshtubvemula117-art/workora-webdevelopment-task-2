# Kettle Lane

A responsive landing page for a made-up cafe: a header that becomes a menu on phones, a hero, features and cup plans laid out with Grid and Flexbox, and a sign that says whether it is open.

**Built for:** Workora Web Development, Task 2 (Responsive Landing Page)

**See it live:** PASTE YOUR LIVE ADDRESS HERE

![Kettle Lane in a browser](screenshot.png)

## What it does

- Mobile first: one column at 360 pixels, more columns as the screen grows, up to 1440 pixels
- A header whose links hide behind a Menu button on phones, with aria-expanded
- A hero in a two-column grid, with a heading that grows smoothly with clamp()
- Feature cards in an auto-fit grid, and plan cards whose buttons line up
- Visible keyboard focus, a skip link, and less motion for people who ask for it
- An open-now sign worked out from the opening hours in JavaScript

## Running it locally

You need Node.js 20 or newer for the small web server and the checks. There is nothing to install with npm.

1. In this folder, run `node serve.mjs`.
2. Open http://localhost:8080 in your browser.
3. Add `?now=2026-12-07T20:45` to the address to see the sign at another moment.
4. Run the checks: `node check.mjs`.

## How I checked it

- `node check.mjs` runs the checks that came with the task.
- WRITE ONE OR TWO LINES ON WHAT ELSE YOU TESTED BY HAND.

## What this project taught me

WRITE TWO OR THREE SENTENCES IN YOUR OWN WORDS: WHAT WAS NEW, WHAT WAS HARD, WHAT YOU WOULD DO NEXT.
