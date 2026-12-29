# slides-template

Starting point for a course slide repository. It holds the slide design system and one sample deck.

## What is here

- `design-system/` holds the rules (`README.md`), the colors and type (`tokens.json`), the slide styles, the reveal.js setup and the reveal.js library.
- `design-system/reveal-sample.html` is the seven slide layouts as a working deck with speaker notes.

## Starting a course

1. On GitHub, choose "Use this template" and create the course repository.
2. Add each deck as an HTML file at the top of the repository. To start one, copy `design-system/reveal-sample.html` and change its paths so they begin with `design-system/`.
3. Turn on GitHub Pages for the course repository (Settings > Pages, deploy from the `main` branch).

## Changing the design

Change it in this repository first, then copy the `design-system` folder into each course repository that should receive the change.
