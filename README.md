# StageMaker v2

A static, browser-based stage plot and audio patch planner. No external dependencies or backend.

## Run / publish

Keep `index.html`, `style.css`, `catalogue.js` and `script.js` in the same folder. Open `index.html` in a browser or use VS Code Live Server. For GitHub Pages, upload all four files to the repository root, then choose Settings → Pages → Deploy from a branch → main / (root).

## Controls

- Search 390 built-in equipment presets or filter by category. Click or drag equipment onto the plot.
- **My equipment** creates, edits and deletes reusable equipment presets. Each has a name, symbol, number of inputs, microphone/DI model, notes and color. The library is saved in browser storage and included in project JSON exports.
- **Stage settings** sets the width and depth (1–100 m), shape preset, and 3–20 outline points. Corner coordinates are percentages of the stage bounding rectangle. **Edit corners** lets you drag them on the plot. Invalid crossed outlines are rejected. Resizing preserves relative equipment positions. Equipment can sit outside the outline (e.g. PA).
- Select equipment to edit name, symbol, input count, patch, rotation, size, color, and per-input mic/DI models.
- Input list, output list, cables, undo/redo, example project, JSON import/export, CSV export and browser print/PDF are retained.

## Notes

The catalogue contains illustrative symbols and editable starting channel counts, not manufacturer's specifications. Phantom power defaults off; verify it and real routing before configuring your mixer. Symbols are not dimensionally accurate CAD drawings. Projects and custom gear are local to the browser unless exported as JSON. No automatic cloud sync or physical mixer control is included. V1 JSON project files can be imported.
