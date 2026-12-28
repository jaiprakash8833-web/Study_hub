# Study_Hub Phase 1 asset map

This branch contains a safe extraction of the existing inline assets from `index.html`.
The original order and runtime type of scripts have been preserved. The live `main` branch is not changed.

## CSS
- `css/legacy.css`: all 18 original inline style blocks concatenated in their original order.

## JavaScript
- `js/legacy-01.js`: loading progress indicator
- `js/legacy-02.js`: homepage search helper
- `js/legacy-04.js`: homepage class selection
- `js/legacy-05.js`: notes search interaction
- `js/legacy-06.js`: class/subject chapter library and notes rendering
- `js/legacy-07.js`: Study_Hub AI chat request
- `js/legacy-08.js`: Firebase Google authentication (ES module)
- `js/legacy-09.js`: quiz interface and question logic
- `js/legacy-10.js`: bookmarks
- `js/legacy-11.js`: recently viewed notes
- `js/legacy-12.js`: reading progress indicator
- `js/legacy-13.js`: notes font-size controls
- `js/legacy-14.js`: copy buttons for notes
- `js/legacy-15.js`: service-worker registration
- `js/legacy-16.js`: HUD clock
- `js/legacy-17.js`: AI robot canvas animation

The original external Google Model Viewer script remains external and in its original location in `index.html`; therefore there is intentionally no `legacy-03.js`.

## Safety notes
- Class 9 notes and PDF files were not edited, moved, or renamed.
- The existing HTML feature IDs and JavaScript logic were retained.
- This is an extraction stage, not a logic rewrite. Further semantic refactoring should happen in small, tested changes.
- Deploy only after browser testing of the upgrade branch. Do not merge to `main` before validation.
