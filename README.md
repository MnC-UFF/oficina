# Cientista de Papel: papercraft doll creator

A browser tool for the Meninas nas Ciências workshops. Students customise the
papercraft scientist doll in 3D (hair, clothes, accessories, colours) and print
the matching cut-and-fold sheet on A4 or A3, with the cut lines, fold lines and
glue tabs already drawn.

No game engine and no install. It is plain HTML + JavaScript.

## How to open it

- **Easiest:** open `index.html` in Chrome, Edge or Firefox. It needs internet
  the first time to load three.js (3D), jsPDF (PDF export) and the fonts.
- **To share with students:** upload the whole `doll-creator` folder to any
  static host (GitHub Pages, Netlify, the project website). Nothing runs on a
  server.
- **Offline / PNG art files:** if you add PNG artwork as separate files, open
  the app through a local web server, because browsers block reading image
  files from `file://` pages:
  `python3 -m http.server` inside the folder, then visit http://localhost:8000.
  SVG artwork written inside `js/catalog.js` works without a server.

## How it works

The Pepakura file `Modelo Base.pdo` (TitanPapercraft model, commissioned for
the project) contains everything: the 3D mesh, the unfolded net in mm, which
edges are folds or cuts, glue tabs, and five 2024 x 2024 px textures. The
build script decodes it, so the app never has to "unfold" anything:

```
choices + colours  ->  5 texture canvases (layers painted in texture space)
                   ->  3D doll  (three.js, mapped by the model's own UVs)
                   ->  printed net (each paper face drawn from the same
                       textures + cut/fold lines + glue tabs, packed on A4/A3)
```

So anything painted into a texture shows on the 3D doll and on the printed
sheet in the right place automatically. That is the "fixed slot" idea from the
Fiverr conversation, done in the browser.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | the page |
| `js/catalog.js` | **the file you edit**: hairstyles, clothes, accessories, colours, regions |
| `js/app.js` | the engine (compositing, 3D, net, PDF). Normally untouched |
| `data/model.js` | generated from the PDO: mesh, UVs, net, fold/cut lines, tabs |
| `data/layers.js` | generated: the model's own art split into recolourable layers |
| `data/layers/*.png` | the same layers as images, plus the original textures |
| `data/templates/*.png` | one template per region, for artists |
| `tools/pdo.py` | Pepakura v6 `.pdo` reader (ported from the open-source pdo-tools) |
| `tools/build_model.py` | rebuilds `data/` from a `.pdo` file |
| `tools/make_templates.py` | rebuilds the artist templates |
| `tools/import_ashley.py` | turns Ashley Campos's hair groups in `assets-src/Assets.psd` into `data/ashley.js` (+ `data/ashley/*.png`) |
| `data/ashley.js` | generated: Ashley's hairstyles as tintable fill / shade / line layers |
| `data/brand.js` | the Meninas nas Ciências logo (printed on the base, shown in the (i) dialog) |
| `assets-src/` | source art: `Assets.psd` and the logo PNG |

## Adding a hairstyle, outfit detail or accessory

1. Open `js/catalog.js` and find the slot (`hair`, `print`, `sleevecut`,
   `shirtlen`, `bottoms`, `belt`, `sapatos`, `nose`, `glasses`, `headwear`,
   `earrings`, `pockets`...). Copy one option.
2. Give it a new `id` and `label`. It appears automatically in that row's
   `< option >` arrows.
3. Give it `layers`. Each layer names a **region** (a rectangle on one of the
   textures) and a drawing:
   - `svg: '...'` SVG code in the region's own pixel coordinates, or
   - `src: 'assets/my-hair.png'` an image exactly the size of the region.
4. Open `data/templates/<region>.png` in Inkscape, Illustrator, Krita or
   Photoshop. It is the region at full size with the paper faces outlined in
   magenta. Draw on a layer above it, hide the template, export.
5. Colours: in SVG write `{hair}`, `{hair-dark}`, `{hair-light}`, `{skin}`,
   `{accent}`, `{print}`... and the colour wheel drives them. For a PNG, paint
   the recolourable part in white/grey (white = the chosen colour, grey = a
   shadow of it, black stays black) and add `tint: 'hair'`.
6. `hide: ['cabelo_frente']` removes a paper piece while that option is
   selected (3D and print), `show: [...]` adds one.

Regions available: `hair.front`, `hair.back` (the two flat hair cut-outs),
`head.front`, `head.side`, `head.back`, `head.top`, `arms`, `body.front`,
`body.back`, `body.all`, `base.top`, `base.label`. `head.top` is the top of the
head (front edge at the bottom); every hairstyle paints it, so the printed top
matches the hair colour. You can add more in `regions` at the top of
`catalog.js` (texture number, x, y, width, height).

Face parts: the book's own eyes, eyebrows and mouth are separate layers
(`eyes:original`, `brows:original`, `mouth:original`), so the `eyes`, `brows`
and `mouth` slots can swap them. Eye centres in `head.front` are x 196 / 690,
y 540, the mouth is at x 444, y 752. The `pair()` helper draws a shape on both
eyes (mirrored), `glasses()` builds a pair of glasses from one lens shape.

Pieces that stick out above the head (feathers, turban, crown, helmet) are
drawn on the front hair plane (`hair.front`, top 166 px are above the head)
with `show: ['cabelo_frente']`, so that plane is printed even with short hair.

Useful layer extras:

- `mask: 'body_shirt'` (or any built-in layer name, e.g. `head_sleeves`) clips
  a drawing to that part, which is how the striped shirt covers the front, back,
  sides and sleeves without painting over skin or trousers.
- `legs(outer, inner)` draws the trouser legs with a hem at `outer` on the
  outside and `inner` at the crotch (texture 2 y; 1240 = crotch, 1569 = ankle).
  Shorts, capri and the dress use it.
- `CAT.base` holds layers that are always drawn (the skin colour of the head top).
- The ear is in `head.side` around x 282-440, y 330-590; earrings hang from the
  lobe (about 332, 590) and the `piercing` slot sits on the upper ear.

Arms: both arms share the `arms` picture; the doll's left arm has its own copy, `arms.b`
(made by `split_arms()` in `tools/build_model.py`). For an item on one arm only, use
`ARM(svg)` in `catalog.js` with `sides: true` on the row (add `noBoth: true` for items that
can never be on both arms, like the watch). `BAND(dy)` / `RING(dy, width)` draw a band parallel
to the cuff line; the hand is everything below the cuff (that is what `Luvas` colours).

Share code: the "Código da boneca" box under the sheet always shows the current doll as a text
code (`CP1z...`: only what differs from the defaults, compressed, base64url). Pasting a code and
pressing "Aplicar código colado" restores every choice, side, toggle, colour, name and print
setting. Unknown ids in a code are ignored, so old codes keep working when options are added.

Fonts for the name on the base live in `nameFonts` (any Google Font added to
the `<link>` in `index.html`).

The menu: each slot is one row `Label  < option >  [colour]`. The slot's
`colors: ['hair', 'accent']` lists the colours its colour button opens (several
colours show as tabs in the picker). A slot with `colors` and no `options` is a
colour-only row (Pele, Sapatos). Accessory rows each have their own colour:
write `{accent}` in their SVG and it becomes `{glasses}`, `{headwear}`,
`{neck}` or `{earrings}` automatically.

A new colour: add a line to `colors` with an `id`, `label`, default `value`
and `swatches`, then use `{yourid}` in SVG or `tint: 'yourid'`.

## Rebuilding from a new Pepakura model

If the base model changes (new `.pdo`):

```
pip install pillow numpy scipy
python3 tools/build_model.py "path/to/Modelo Base.pdo"
python3 tools/make_templates.py
```

The build also gives the head top and the left side of the body proper texture
coordinates (in the original file they are a single flat colour), so that
patterns and hair show there too.

The layer split is tuned to the colours of the current base textures (skin,
hair, shirt, trousers...). A model with different base art needs those key
colours updated in `build_layers()`.

## Printing

- PDF only (A4 or A3). "Normal" is the same doll size as the
  book; "Grande" is about 40% bigger and is meant for A3.
- Print at 100% (no "fit to page").
- Solid line = cut, dashed line = fold, white flaps = glue tabs.
- The small crotch filler piece of the model is not printed (it is not needed
  to build the doll); it still shows in the 3D preview.
- Pieces are packed by their real outline (not their bounding box), turned in
  steps of 90 degrees (45 if needed), so small pieces fill the gaps. If the lab
  coat, skirt and long hair still don't fit on one sheet, the whole doll is
  scaled down slightly (never below 82%) and the note under the sheet says so.

## Credits and licence

Programming: Vladimir Pedro Peralva Borges Martins. Art and assets: Ashley Campos (Meninas nas Ciências).
Base model by TitanPapercraft, commissioned for Meninas nas Ciências (UFF).
The printed footer keeps the book's credit line and CC BY-NC-SA notice.
`tools/pdo.py` follows the format notes of pdo-tools by David Pethes.

## Assembly tutorial video

`entregas/cientista-de-papel-montagem.mp4` (1280×720, 30 fps, ~76 s) is rendered from the model itself:
`tools/video/video_scene.js` is injected into the running app. For every printed piece it builds one mesh per face,
works out the hinge rotation between neighbouring faces (faces sharing an edge in the flat net) and folds them
from flat (exactly where the piece sits on the A4 sheet) to the 3D shape, then flies the piece onto the doll.
Captions are in Portuguese. `tools/video/video_drv.js` (Playwright) picks the doll options, renders every frame
as JPEG (`node video_drv.js full <outdir>`; `test <outdir> 2,7,13` renders single times) and then:
`ffmpeg -framerate 30 -i <outdir>/f_%05d.jpg -c:v libx264 -crf 20 -pix_fmt yuv420p out.mp4`.
The driver expects the app served on localhost:8765 and three.js/jsPDF copies in a local `vendor/` folder.
