# Class 7 Interactive Learning

A static, GitHub Pages-ready CBSE Class 7 learning site with subject pages, lesson pages, labs, notes, Q&A, revision flashcards, and exam practice.

## Host On GitHub Pages

1. Push this repository to GitHub.
2. Open repository `Settings`.
3. Go to `Pages`.
4. Set `Source` to `Deploy from a branch`.
5. Select branch `main` and folder `/docs`.
6. Save. GitHub will publish the site from `docs/index.html`.

## Clean Hosted Structure

```text
docs/
  index.html
  lessons.html
  lesson.html
  404.html
  .nojekyll
  assets/
    css/
      styles.css
      theme-kids.css
    js/
      app.js
  classes/
    class-7/
      subjects/
        subjects.js
        science/
          shared.js
          lessons/
            chapter-2/
              content.js
              lab.js
            chapter-3/
              content.js
              lab.js
            chapter-4/
              content.js
              lab.js
```

## How To Add A New Lesson

For Science Chapter 5, create:

```text
docs/classes/class-7/subjects/science/lessons/chapter-5/content.js
docs/classes/class-7/subjects/science/lessons/chapter-5/lab.js
```

Then add both script tags before `assets/js/app.js` in:

- `docs/index.html`
- `docs/lessons.html`
- `docs/lesson.html`

Also mark the lesson as ready in:

```text
docs/classes/class-7/subjects/subjects.js
```

## Reliability Notes

- The site is fully static: no server, database, or build step.
- Student progress is saved in the browser using `localStorage`.
- The hosted app lives in `docs/`; older working folders can remain outside `docs/` as development backups.
- Keep shared UI behavior in `docs/assets/js/app.js`.
- Keep subject/chapter content in `docs/classes/class-7/subjects/...`.
- Keep chapter-specific lab behavior in each chapter's `lab.js`.
