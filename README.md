# Stitch File Editor

Open machine embroidery files in your browser, edit them, fit them to a Brother SE700, preview them on a shirt or hoodie, and save a ready-to-sew file. Nothing is uploaded: every file is read and written on your own device.

**Live site:** https://theburg51.github.io/stitch-file-editor/

## What it does

- **Opens** DST, EXP, JEF, PES and PEC files (PES files keep their Brother thread colors).
- **Saves** PES (Brother), DST (Tajima) and EXP (Melco). The PES writer is byte-for-byte identical to pyembroidery's for the same stitches, and long stitches are split to fit each format's limits.
- **Brother SE700 mode** (the default): locks the 4 × 4 in (10 × 10 cm) hoop, checks the 100,000-stitch limit, estimates sew time at 400 stitches a minute, shows the nearest Brother thread name for each color, and has a one-tap Fit to hoop.
- **Layers:** a design is split into parts wherever the machine trims or jumps somewhere new. Tap a part to select it, rename it, reorder it (later = on top), recolor, move, scale, rotate, mirror, hide, duplicate, merge (with a confirm when the colors differ: the merged part takes the lower part's thread), group it with other parts so they move and resize together while keeping their colors, delete, or cut/copy/paste it (including into another design).
- **Splitting parts:** draw a loop around a shape to split it off, or Break apart a part at every jump.
- **Clean up:** remove stitches shorter than a set length.
- **Preview:** zoom and pan, a stitch-out slider that replays the sewing order, and a fabric color picker.
- **On a garment:** a t-shirt, crewneck or hoodie in sizes S to XL at real scale, with High center, Center chest, Mid chest and Left chest layouts, Compare all, a below-the-collar slider, and an open-jacket overlay that says whether the design stays visible. It also warns about hoodie drawstrings and the front pocket.
- **Size suggestions:** the garment view suggests a size for the layout, garment and shirt size (S–2XL), with one-tap resize.
- **Hooping help:** measurements on the garment view (collar seam to the design's center mark, sewing area), step-by-step hooping instructions with those numbers, a 1:1 template PDF to print and lay on the shirt (share sheet on phones, download on computers), and a Measure ruler for the preview.
- **Outline:** running, bold (triple) or satin border around the design or a part, with a gap you choose and a live preview.
- **Thread tools:** New brothread / Brother thread picker by spool number (40-spool kit or all 61 colors), "Match my thread colors", **Team colors** (closest spool for every NHL, NFL and MLS team color), thread order list with stitch counts and minutes, also printed on the template.
- **Find a stitch:** tap where a run went wrong to jump to the first stitch sewn there, step by 1/10 stitches or by color, read the stitch number (overall, in its color, in its part) and needle position, zoom to the needle, and split the part right there.
- **Checks:** stitch density overlay (orange and red where stitches pile up), Play button for the stitch-out, and a one-tap basting box for hooping shirts.
- **Undo/redo** for every edit. Your last design is kept on the device and reopens next visit, and the page warns before you leave with unsaved edits. Works offline and installs to the home screen.

## Layout

Header: Open and Save (Save uses the format picked in the Save tab). Preview: hoop or garment view, undo/redo, zoom, fabric color, stitch-out slider. Selecting a part shows its controls under the preview on phones and at the top of the side panel on wide screens. Side panel tabs: **Design** (machine, hoop fit, details), **Layers** (parts, paste, colors), **Adjust** (transform with a Whole design / Selected part switch, clean up), **Save** (format, preview image, SE700 steps).

## Scaling caveat

Resizing multiplies every stitch position, which keeps the shape but not the density: about ±10–20% is safe. Bigger changes need re-digitizing from the original design objects, which machine files don't contain. The page warns past 20%.

## What's in the repo

| File | What it is |
| --- | --- |
| `index.html` | The whole app in one page: styles, file readers and writers, and the interface. The format code sits between `//CORE-START` and `//CORE-END` so it can be tested on its own. |
| `sw.js` | Service worker: saves the page on the device for instant repeat visits and offline use. Network first, so updates show up right away. Bump `V` to make everyone drop their saved files. |
| `fonts/archivo.woff2` | Archivo (variable weight and width, Latin), self-hosted. The title uses the wide cut. |
| `manifest.webmanifest`, `icons/` | App name and icons for Add to Home Screen. |
| `preview.png` | The image shown when the link is shared in a chat. |
| `tools/check.cjs` | Syntax-checks every script block: `node tools/check.cjs`. Run it after any edit. |
| `tools/test.cjs` | Writes the sample design as DST, EXP and PES, reads each back and checks the stitches and size: `node tools/test.cjs`. |
| `CHANGELOG.md` | Every version and what changed. |

## Handy links

- Pull down from the top of the page in the home-screen app to refresh (your design is saved first). Add `?ptr` to try it in a regular browser tab.
- `?reset`: removes the saved offline copy on that device and reloads, if the page ever seems stuck.

## Before you sew

Test-sew any edited design on a scrap of similar fabric first, especially after resizing, reordering layers or splitting parts.
