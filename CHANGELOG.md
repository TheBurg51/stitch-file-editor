# Changelog

## v1.20 · 2026-12-16
- Outline (Adjust tab): adds a border around the whole design or the selected part/group, sewn last on top as its own color stop.
  - Styles: Running (single line), Bold (triple stitch) and Satin (1 to 5 mm wide, with center underlay and pull compensation).
  - Gap from the design (0 to 10 mm), optional outlines inside holes, thread picked from your kit.
  - Faded live preview while the Adjust tab is open, with stitch count and the new size, plus a warning if it no longer fits the hoop.
  - How it works: the stitches are traced onto a 0.2 mm grid, small gaps between fill rows are closed, and the border follows a smooth line at the chosen distance. Each loop gets tie-in and tie-off stitches and a trim.

## v1.19 · 2026-12-16
- Team colors in the thread picker: pick NHL, NFL or MLS and a team, and each official team color shows the closest spool in your kit (or all 61 colors). When a closer color exists outside the 40-spool kit, it's shown too. Tap a spool to use it.
- Match quality (Very close / Close / Fair / No close thread) uses CIEDE2000 color difference, which tracks what the eye sees.
- The last league and team are remembered. Data: NHL from designyourway.net (2025-26), NFL from eggradients.com and sportsbrackets.net (2026), MLS from trucolor.net.

## v1.18 · 2026-12-09
- "Find a stitch" panel under the stitch-out slider, for tracking down where a run went wrong:
  - Find by tapping: tap the spot on the preview and it jumps to the first stitch sewn there; tap the same spot again for the next pass over it.
  - Step buttons: −1, +1, −10, +10 (hold to repeat) and previous/next color. Keyboard: , and . step 1, < and > step 10.
  - Readout: stitch number overall, within the current color and within the part; jump or trim; needle position from the hoop center; stitch length.
  - The current stitch and needle are highlighted, and the rest of the design shows faintly (switchable).
  - Zoom to needle, and Split part here (everything after the current stitch becomes its own part, ready to fix, move, recolor or delete).
- The stitch-out label now counts real stitches ("Stitch 734 of 1,317").

## v1.17 · 2026-12-09
- Fixed: the 1:1 template didn't work in the iPhone home-screen app, which doesn't support printing from a page. The button is now "1:1 template (PDF)": it builds an actual-size Letter PDF (thread order, collar-seam and center-fold lines, design outline, red center +, sewing area, 1 in and 5 cm check bars). On a phone it opens the share sheet (Print, Save to Files, AirDrop); on a computer it downloads the PDF. The PDF asks printers not to scale it.

## v1.16 · 2026-12-09
- Thread colors now use New brothread / Brother spool numbers: New brothread's Brother-assortment spools carry Brother's color numbers, so every color is labeled like "214 Deep Gold" in Layers, the selection controls, the thread order and the printed template.
- The thread picker lists those spools with a switch between "My 40-spool kit" (Brother's 40-color assortment) and all 61 Brother colors; the choice is remembered. "Any other color" is still there.
- "Match my thread colors" snaps every color to the nearest spool in the chosen kit.
- Swatches use the Brother palette the machine itself uses; 307 Linen has no machine palette entry, so its swatch is marked approximate.

## v1.15 · 2026-12-08
- Size suggestions in the garment view: a suggested size (longest side) for the chosen layout, garment and shirt size, based on common embroidery guides (adult tee left chest 3–4 in, sweatshirts and hoodies about half an inch larger, center chest up to 4 × 4 in), capped at what the SE700's hoop can sew. "Resize to …" applies it, with a warning when that's more than a 20% change. Compare all lists the suggestion for every layout.
- 2XL added to the garment sizes.
- Garment view, hooping measurements and the printed template ignore the basting box; resizing redraws it.

## v1.14 · 2026-12-07
- Home-screen app: the header now starts below the clock and notch (safe-area padding, translucent status bar), a solid strip sits behind the clock when you scroll, and the toast, footer and pull-to-refresh arrow clear the home bar.
- Brother thread picker: tapping a color swatch (selected part or a color row) opens Brother's 64 standard threads by name, plus "Any other color".
- Thread order (Save tab): each color stop in sewing order with its Brother thread name, stitch count and minutes; also printed on the 1:1 template.
- Stitch density overlay (Show → Stitch density): 2 × 2 mm cells in orange (3+ needle holes per mm²) and red (4.5+), with the densest spot reported. Useful after shrinking a design.
- Play button for the stitch-out slider.
- Basting box (Adjust tab): adds a loose 5 mm running-stitch frame that sews first to hold a shirt to the stabilizer; it shrinks to fit the hoop and can be removed in one tap.
- "Jumps" and "Stitch density" moved to their own Show row.

## v1.13 · 2026-12-07
- More playful styling, same layout: denim-textured header with a gold running stitch that sews itself in on load, a little hoop logo, an extra-wide title (Archivo's width axis; the self-hosted font now includes it).
- Buttons press down with a small bounce; Save and the selected mode wear a stitched dashed edge like a sewn-on patch.
- Tabs each get a thread-color dot and a stitched underline when active; section headings get a short stitch mark; the tools panel has a stitched inner border.
- Dotted canvas page background, springy fabric swatches, stitched-edge toasts. Motion is off for people who prefer reduced motion.

## v1.12 · 2026-12-07
- Hooping measurements on the garment view (on by default): shirt center line, collar seam, the distance from the collar seam down to the design's center mark (and across from the center line for left chest), and the SE700's 4 × 4 in sewing area. The view zooms to the chest while they're on.
- "How to hoop it on the shirt": step-by-step marking and hooping with the numbers for the current layout, in inches and cm.
- Print 1:1 template: an actual-size Letter sheet with a collar-seam line, the shirt center line, the design outline, the red center + and the sewing area, plus 1 in and 5 cm bars to check it printed at 100%.
- Measure ruler: tap Measure, then drag across the preview (hoop or garment) to read the distance in inches and mm, with the across and down parts.

## v1.11 · 2026-12-07
- Groups: "Group with…" then tap another part (any color). Grouped parts keep their own threads but move, resize, rotate and mirror together; they show a "Group A" tag in Layers and a dotted outline in the preview. "Ungroup" splits them again. Splitting a grouped part keeps the pieces in the group.
- Merge with part below now works across colors: the first tap explains that the part will be sewn in the lower part's thread, the second tap merges. Same-color merges are still one tap.
- The Adjust tab's switch reads "Selected group" when the selected part is grouped.

## v1.10 · 2026-12-07
- The page itself no longer zooms: pinch, double-tap and Ctrl+scroll zoom only work inside the preview, where they zoom the design. Pull-to-refresh and quick repeated taps are unaffected.

## v1.9 · 2026-12-07
- Pull down to refresh in the home-screen app: pull from the top of the page (not on the preview, which pans), the arrow flips when you've pulled far enough, let go to reload. The current design is saved first, so nothing is lost. Regular browser tabs keep their own pull-to-refresh.

## v1.8 · 2026-12-07
Fixes from a full UI/UX review (desktop, tablet, phone; light and dark; axe accessibility scan now passes with no violations).
- Save is in the header (labeled with the current format), next to Open. The header shows which file you're editing.
- Selecting a part shows its controls right away: under the preview on phones, at the top of the side panel on wide screens. Order and move buttons are icons.
- Side panel is now four tabs: Design, Layers (parts and colors), Adjust (transform and clean up), Save (with the SE700 steps). The last tab is remembered.
- Transform has an explicit "Whole design | Selected part" switch; "Resize or rotate" on a selected part opens it set to that part.
- Taller preview that uses the screen height; square-ish on phones.
- Colors: indigo for selected states, a darker red (5.2:1 contrast) only for primary actions, amber for warnings.
- Your work is kept: a warning before leaving with unsaved edits, and the last design is saved on the device and reopened next visit. "Start over with the sample" in Design.
- Parts can be renamed (the name field in the selection controls); duplicates are named "… copy".
- Fabric picker is one row and one Tab stop (arrow keys move between swatches); every swatch has an outline in dark mode.
- All tap targets are at least 44 px; Undo/Redo are icon buttons beside the preview mode switch; "Show jumps" moved next to zoom.
- Stitch-out slider and jump toggle hide in garment view.
- Clearer messages for unsupported or damaged files, and a "drop a file here" hint on desktop.

## v1.7 · 2026-12-07
- Published as a GitHub Pages site: self-hosted font, works offline, installs to the home screen, link preview image.
- Saving downloads the file directly (no .zip).

## v1.6 · 2026-12-07
- On a garment view: t-shirt, crewneck or hoodie (S–XL) at real scale.
- Layouts: High center, Center chest, Mid chest, Left chest, plus Compare all and a below-the-collar slider.
- Open-jacket overlay with a visibility check; hoodie drawstring and pocket warnings.

## v1.5 · 2026-12-07
- Shorter preview; fabric color swatches and a custom color picker.

## v1.4 · 2026-12-07
- Split off area (draw a loop around a shape) and Break apart.

## v1.3 · 2026-12-07
- Cut, copy and paste parts, including between designs.

## v1.2 · 2026-12-07
- Layers: tap to select parts; reorder, recolor, move, transform, hide, duplicate, merge and delete them. Color edits are undoable.

## v1.1 · 2026-11-25
- Brother SE700 mode: 4 × 4 in hoop, 100,000-stitch check, 400 spm sew time, Fit to hoop.
- PES writer (byte-identical to pyembroidery), Brother thread names, PES colors read on open.

## v1.0 · 2026-11-25
- Open DST, EXP, JEF, PES and PEC; save DST and EXP.
- Preview with zoom, pan and stitch-out slider; scale, rotate, mirror, center; per-color recolor, reorder, hide, delete; remove short stitches; undo/redo.
