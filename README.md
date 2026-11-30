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

## V2 notes (Ashley's art, sides, credits)

- **Hair planes are bigger** in V2 (`relayout_hair` in `build_model.py`, density 0.8).
  The regions `hair.front` / `hair.back` have a 9-number form
  `[tex, x, y, w, h, vx, vy, vw, vh]`: the last four are a logical viewBox, so
  old drawings made for the small planes still line up, and new art can go
  outside them (negative numbers). Any layer can also use `at: [x, y, w, h]`
  (in region coordinates) to place an image or SVG in part of a region.
- **Ashley's hairstyles**: put each style in its own group in `Assets.psd`, add
  it to `HAIRS` in `tools/import_ashley.py` and run
  `python3 tools/import_ashley.py`. The script splits front and back, fills the
  outline so it is easy to cut, keeps her shading and lines, and scales it to
  the face hole. They show up in the Cabelo row on their own.
- **Left / right / both**: a slot with `sides: true` (optionally
  `sideDefault: 'esq'`) shows small Lado chips. Layers carry `side: 'esq'|'dir'`.
  For the ears use the `EAR(svg, z)` helper (the doll's left ear is region
  `head.side.b`); for the face use `FACE2(k => svg, z)`.
- **Hiding parts of the original art**: `without: ['body_buckle']` removes a
  built-in layer (the belt buckle) for that option.
- **Credits** are in the `<dialog id="about">` in `index.html`; the printed
  footer is `CREDIT` in `js/app.js`.
- The first version is kept untouched in `../doll-creator-v1-conceito/`.

### V2.1 additions
- **Hair over the face**: the two hair planes used to have a U-shaped face opening that
  cut Ashley's locks with straight lines. Both planes are now closed (`close_hair_holes` in
  `build_model.py`); the paper is cut along the hair outline, so the opening comes from the
  hairstyle itself. (V2.2: the face stays neutral; the hair piece is only glued on top.)
- The shoulders' top face now uses the shirt colour (`fix_body_top`).
- The importer draws the outline at the final size (smooth, about 3 px wide), thins her
  inner lines a little, fits the face opening to `HOLE_W` and caps the width at `MAX_W`.
- **Testa** row: layers with `tag: 'hairline'` (the hairline drawn on the forehead by a
  hairstyle) are removed by any option with `drop: ['hairline']`.
- **`if: { slot: [ids] }`** on a layer: only used together with those options
  (e.g. the ankle cover only with bare legs).
- **Row extras**: `toggles: [{ id, label, layers, showOn }]` adds on/off chips under a row
  (eyelashes, navel piercing); `slider: { id, label, min, max, hideOn }` adds a size slider,
  and layers with `scaleBy: id, origin: [x, y]` shrink with it (shirt print).
- The logo is on the underside of the stand (`base.bottom`).
- Layout: doll with the sheet under it, then hair/face/clothes, then accessories and
  printing. Every section folds (remembered in the browser).

### V2.2 additions
- **Molde completo / simplificado** (select `#model`). Net edits live in `NET` in `js/app.js`:
  `NET.all` applies to both (arm underside removed, leg tabs shortened from the foot end
  via `lower` + `LOWER_TAB`, inner-thigh tabs removed); `NET.simples` also drops the small
  head corner tabs and the base corner tabs. Part/tab indices come from `data/model.js`
  (`parts[i].faces`, `parts[i].flaps`). A fold next to a removed face becomes a cut line.
- **Paper**: A4 = normal size, A3 = doll ~1.4x linear (2x the area). `SIZES` in `app.js`.
- Ashley hairs no longer paint anything on `head.front`; the Testa row decides the hairline.
- One-column menu with folding sections; Sortear removed; Recomeçar resets to defaults.
- Taken-off or shortened glue tabs leave a solid cut line on that edge (only on edges of kept faces).
- Lab coat (`coat: sim`) paints the arms in the coat colour (long sleeves); its toggle
  "Jaleco de manga curta" makes them short. Belt buckles are drawn as layers above the waist
  fold. `GROW` in `tools/import_ashley.py` makes chosen Ashley hairs bigger.
- **Hand-held props** (switched OFF in the menu for now; the user wants them redrawn later, as one
  "Na mão" row with a direita/esquerda toggle. Re-enable by pushing the rows at the end of catalog.js): `PROPS` in `js/catalog.js` (SVG, `vb`, height
  `h` in doll units, `grip` point). Each chosen prop is printed upright as its own small picture and shown
  as a flat plane in front of that hand in 3D (`updateProps3D` in `app.js`). Add one there and it shows in
  both rows.
- Rows can have `showIf: { slot: [ids] }` (the Gola row only shows with long/short/no sleeves).
- Marcas row: toggles for smile lines, crow's feet, forehead lines and under-eye lines; option Covinhas.
- Jaleco toggles: "Jaleco fechado" paints the coat's front opening on the body texture (polygon mapped from
  the 3D gap between the coat panels) and "Jaleco de manga curta".
- `SOFT_TOP` in `tools/import_ashley.py`: hairs whose dark shading is faded out on top of the head (dreads, longo liso).
- Saia: long / short (`saia_curta`, made in `app.js` by moving the skirt's lower edge up, `SHORT_SKIRT`)
  and a "Plissada" toggle. Gola: redonda, U, V, decote U, decote V (drawn above the built-in lines, z 30.5).
- "Jaleco fechado" paints the whole front of the body (and of the skirt) in the coat colour.
- Hair controls: 'Comprimento' row (longo/médio/curto) for the hairs in `LENGTHS` (now only dreads; import_ashley.py makes the
  cut pieces, layers tagged `len`; for the hairs in `TIPS` (dreads) each lock gets a rounded tip instead of a flat cut,
  see `round_tips`); toggle 'Espelhar lado' (HAIR_MIRROR) under the Cabelo row, applied in app.js to layers with
  `hairfx`. ('Mais cheio' was tried and removed: it looked odd.) Hair PNGs are saved grey+alpha.
- split_pieces keeps the front piece down to its lowest tip (front tips that hang below the front/back split are no
  longer cut flat), and a back piece taller than the back plane is shrunk to fit instead of trimmed.
- 'Fundo' colour square in the Boneca panel header: background of the 3D view only (white by default, reset by
  Recomeçar); it does not change the printed sheet.
- 'Tutorial' button in the header (next to i / Recomeçar) opens `media/tutorial.mp4` (the assembly video) in a dialog.
- Socks (Calçado row, with Tênis): toggles Meia curta / Meia 3/4, colour 'socks'; only on bare legs.
- Glasses are drawn on the face only; no lab goggles.
- Shown on the page as "Protótipo" (V2 final). Page look follows the Meninas nas Ciências palette: yellow page #fed652, blue panels #015d8c, red controls #cd4245, square corners (tokens at the top of index.html, colour overrides at the end of its style block).
- CC BY-NC-SA badge: `window.DOLL_BRAND.cc` in `data/brand.js` (built from Font Awesome Free
  brand icons, CC BY 4.0; source `assets-src/cc-by-nc-sa.svg`). Shown on the page, in (i)
  and in the sheet footer.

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

## Versão 1 (2026-11-21, after the first test round)

- Badge reads "Versão 1"; "Cientista" in the title is blue.
- Menu sections (Cabelo, Rosto, Corpo, Acessórios) all start closed; each title bar has a white "Mostrar / Esconder"
  button with the red arrow, like the Molde panel.
- Menu order is set in catalog.js `MENU`: Rosto = Sobrancelhas, Olhos, Nariz, Boca, Marcas; Corpo (was "Roupa", now
  with Pele) = Pele, Camisa, Comprimento, Gola, Mangas, Calça, Bolsos, Cinto, Calçado, then Jaleco and Saia;
  Acessórios from the head down.
- Renamed: "Camiseta" → "Camisa", "Com manga" → "Manga longa", belt option "Cinto" → "Clássico".

## Volume 2 scientists (2026-11-23, artifact Version 25)

New options, all in the `// VOL2-BEGIN ... VOL2-END` block of `js/catalog.js` (appended to the end of their rows, so
defaults and old codes are unchanged): hair `cocar` (Ashley's Longo liso + a cocar drawn on `hair.front`, feathers in the
hair row's 2nd colour), hair `coquebaixo` (bun at the nape, center part), Testa `risca`, Gola `colarinho`, neck `gravata`,
prints `onca`, `florzinhas`, `geometrica` (all-over, masked like Listras). Share codes for the 10 dolls:
`/mnt/project-files/entregas/cientistas-volume2/codigos.txt` (+ previews).

### Second round (2026-11-24, artifact Version 26)
Also in the VOL2 block of `js/catalog.js`: hairs `chanelliso` (straight bob, both sides curving in, centre part),
`trancascoque` (cornrows on the head pieces going into a braided top bun), `afrocurto`, `ondascurtas`, `curtinho`,
`lisomedio` (helpers `sym()` for a symmetric piece from its left half, `puff()` for curly/wavy pieces with the face hole).
The coat row is now "Por cima": Jaleco / Sobretudo (the coat with its pockets covered) with toggles Fechado,
Manga curta and Bolsos. Neck: Cachecol, Xale. Colours can be renamed by choice with
`labelIf: [{ if: { slot: [ids] }, label }]` (`colorLabel()` in `js/app.js`): the hair's 2nd colour reads "Penas do cocar"
with the cocar.

Changes asked on 2026-11-24 (artifact Version 27): Afro curto and Ondas curtas removed from the menu; Curtinho is front
piece only (back plane hidden) and 10% bigger; the coat row is called "Terceira peça" ("Sem terceira peça" / Jaleco /
Sobretudo); options can carry `pickColors` (applied when picked with the arrows, in `step` of app.js): Sobretudo starts
grey #8a8d93, Jaleco white.

## V28 (2026-11-24): QR code, Feedback, fundos
- Imprimir: botão "QR code" abre um campo de link e a cor do QR (cor `qr`, preto por padrão). O QR vai no topo da base, na frente dos pés (base.top, quadrado branco de 340 px centrado em x 459, embaixo em y 878), gerado com qrcode-generator 1.4.4 (CDN jsdelivr, MIT). Entra no código da boneca (`qo`, `q`).
- Botão "Feedback" (itálico) ao lado de Recomeçar: janela com email, assunto e mensagem; abre o email da pessoa (mailto) para uff.mnc@gmail.com, com o código da boneca no fim.
- Fundo da boneca: 5 quadrados prontos (cinza clarinho #ececec por padrão, branco, amarelo, azul, rosa), sem seletor livre. Lembrado no navegador, fora do código.
- Seções recolhidas do menu com o mesmo espaço em cima e embaixo.
- V29: fundo da boneca = quadrados cinza clarinho (padrão), branco, vermelho claro, azul + círculo de cor livre (cor `fundo` no catálogo, fora do código da boneca).

## Page settings and music (2026-11-25)

- The ⋯ button (top right) opens the settings: page colours (Padrão, Lavanda, Menta, Preto e branco, Modo escuro),
  how the options are shown (arrows or drop-down lists) and text size. They change only the page, never the doll,
  and are kept in the browser (`localStorage` key `cientista-de-papel-ui`), apart from the doll itself.
- The project's music (`media/musica.mp3`, made from `assets-src/musica-versao-2.wav`) plays in a loop at 20%.
  Browsers only allow sound after the first click or key press, so it starts then. The speaker button mutes it.

## Header row (2026-11-25)

- A "Modo escuro" switch sits in the row above the buttons, outside the ⋯ menu; switching it off goes back to the
  last light colour scheme (`ui.lightTheme`). The ⋯ > Cores da página menu still has all the schemes.
- `alignTopRow()` in app.js lines that row up with the buttons under it (on resize, text size and font load): the switch
  spans "i" to "Tutorial", the speaker ends where "Recomeçar" ends, the volume bar spans "Feedback" to "⋯".
- Phones (2026-11-25): the big Boneca/Molde buttons are gone; each panel's title bar has "Boneca | Molde" joined
  buttons on the right (selected = blue). Boneca bar: Fundo squares centred, then Foto / De frente / Girar centred.
  Molde bar: no Esconder; the caption sits centred under the title, and the bar keeps the Boneca bar's height (`--vhead`)
  so the buttons don't move when switching. Both footers centred. The floating doll window stays below these buttons.

## Versão 1 — final (2026-11-26)

This is the closing changelog: everything above, from the first prototype to this entry, makes up **Versão 1**.

Last round (artifact Version 46):
- Opening line: "Você já viu uma cientista de papel? Já pensou em ser uma? Monte a sua, do seu jeito!"
- Código da boneca: plain text saying the code saves everything chosen; three equal buttons in one row on phone and
  desktop: **Copiar** (copies the current code), **Colar** (empties the box and pastes the copied code; if the browser
  won't let the page read the clipboard, the box is emptied and focused so it can be pasted by hand), **Aplicar** (builds
  the doll from the box). The box refills with the current code whenever the doll changes (no longer on blur, so a
  pasted code waits for Aplicar).
- Phones: Boneca and Molde are two browser-like tabs above the panels (Boneca left, Molde right); the panels' own titles
  are hidden there. Molde has no Esconder on phones.
- Footers: Boneca "Arraste para girar a boneca e role (ou use dois dedos) para aproximar"; Molde shows only the pages
  (arrows disabled with one sheet; a warning appears only when a piece does not fit).
- Imprimir: the note and the CC image left the panel; a red (i) beside Baixar PDF opens "Imprimir e montar"
  (printing at 100%, A4/A3, cutting/folding/glue, simplified vs complete, licence).
- Sobre: project logo centred above the title; music credit **leemondrop1** (highlighted, no link); a line saying these
  models were used for the paper scientists of the book *Meninas nas Ciências*, volume 1 (links to the project site home
  until the exact books page URL is known).
- Final check: every option of every row stepped through with no page errors; dialogs, dark-mode switch, code
  copy/paste/apply tested on desktop and phone widths; HTML tags balanced, no duplicate ids; stale comments fixed;
  canvases read back often use `willReadFrequently`.
- Sobre: o livro aparece como *Meninas nas Ciências - UFF: cientistas de papel*, volume 1, com links para os registros no RIUFF (https://app.uff.br/riuff/handle/1/41372) e no ARCA (https://arca.fiocruz.br/items/f602f23f-81b4-4002-8b71-af05b8ae5d8c).
- Celular: as abas Boneca e Molde ocupam a largura toda do painel (metade cada), encostadas no centro; o botão do som começa alinhado com "Recomeçar".

## Depois da Versão 1: boas-vindas, Placar e cookies (2026-11-26)

- Tela de abertura (~6 s, só visual: 4 blocos devagar, corrida até faltarem 2, pausa, os 2 últimos): fundo amarelo, logo do Meninas, barra de borda azul enchendo com retângulos vermelhos, "Carregando..." em azul, "Bem-vindo!" em vermelho e fade para o app. Tocar pula.
- Crédito da música (leemondrop1) sem negrito nem fundo amarelo, igual ao do TitanPapercraft.
- **Métricas** (menu ⋯; antes chamado "Placar"): bonecas impressas, bonecas diferentes, A4/A3, Completo/Simplificado e o top 3 de cabelo, cor da pele, cor do cabelo, boca, camisa, terceira peça, óculos e enfeite da cabeça.
  Conta só quando alguém baixa o PDF, de forma anônima: sem código da boneca, sem nome, sem IP; cor fora das prontas vira "personalizada".
  O contador é um Worker grátis do Cloudflare com banco D1: código e passo a passo em `placar/`. O endereço (https://placar-cientista.uff-mnc.workers.dev, conta Cloudflare do Meninas) vai em `js/config.js` (`placar`).
- Google Analytics: o ID G- vai em `js/config.js` (`ga`). Com ele, aparece um aviso de cookies (LGPD) e o Analytics só carrega depois de "Aceito",
  com os sinais do Google (idade/sexo) e a personalização de anúncios desligados, porque o app é usado por crianças.
- Som: o botão do som começa alinhado com "Recomeçar" (celular e computador) e o volume vai dele até o fim do "⋯", fechando o bloco.
- Computador: o texto de abertura acompanha até o fim do painel da boneca.
- Sobre: no fim de "Direitos e uso", o protocolo SIAEX 468.1.2024.
- Correção: "Baixar PDF" e "Imagem PNG" podiam travar para sempre depois de mudar uma cor que nenhuma textura usa (a espera do desenho não terminava com a fila vazia).
- Tela de abertura: o logo aparece desde o primeiro instante (data/brand.js carrega logo no começo); Métricas no singular quando é 1 ("Boneca impressa").
- "Placar" virou **Métricas** (mais formal), sem o texto explicativo no rodapé da janela; rótulos com maiúscula ("Bonecas impressas", "Bonecas diferentes").
- Modo escuro: o fundo padrão da boneca (cinza clarinho) vira um cinza escuro (#3b4049); as outras cores de fundo não mudam.
- Métricas por período (desde 26/11/2026, horário de Brasília): abre em "Este mês" e o seletor "Período" tem últimos 7/30/60/90 dias, este ano, ano passado, desde o início e personalizado (calendário). Tudo na janela segue o período. Novo quadro "Visitas ao site": uma contagem anônima por aba aberta em mnc-uff.github.io (sem cookie, sem identificação), por isso não bate com o Google Analytics, que só conta quem aceita cookies.
- Textos mais curtos: aviso de cookies ("Usamos cookies do Google Analytics para contar as visitas ao site, sem identificar você.") e avisos rápidos ("Foto salva na área de transferência.", "PDF pronto." etc.).
- Imprimir: sem os rótulos "Cor da base"/"Cor do QR"; os círculos de cor ficam na mesma coluna dos círculos das opções, e os campos de nome e QR terminam no mesmo ponto; 8px entre os campos e os botões Baixar PDF / i.
- Feedback: sem a nota embaixo da caixa de mensagem.
- Celular: as opções do menu ⋯ (Cores da página etc.) abrem com um toque só (antes o toque abria pelo "hover" e o clique fechava).
- Celular: a boneca flutuante minimizada (botão "▸ Boneca") continua aparecendo na aba Molde e reabre dali.
- Molde: sem a nota "linhas de corte e dobra incluídas"; no celular a aba Molde não tem mais a barra vazia embaixo das abas (a boneca flutuante fica logo abaixo das abas).
- Celular: a boneca flutuante (e o botão minimizado) fica sempre abaixo das abas Boneca/Molde, alinhada com a borda esquerda dos painéis. Os scripts do app são carregados com ?v=NN para o navegador não misturar versões antigas em cache.

## v69 (2026-11-26): Lenço solto (premiadas / Malala)

- New hair option `veu` "Lenço solto" (after Turbante): loose scarf in the {accent} colour ("Lenço") over the head, hair parting shows on the forehead, scarf falls to the shoulders on the front and back hair pieces and covers the ears (side cloth at z 31, above the ear layers). Made for Malala Yousafzai in the premiadas book; doll codes in /mnt/project-files/entregas/cientistas-nobel/.
- 2026-11-30: o uniforme "Química" passou a se chamar "Pesquisadora" (mesma roupa; a lista continua em ordem alfabética, com Seleção brasileira por último). Códigos de bonecas não mudam.
- 2026-11-30: Colarinho com blusa cropped: o abotoamento agora termina na barra do cropped, sem passar pela barriga e pelo umbigo (blusa normal sem mudança). Scripts com ?v=70 para renovar o cache do site.
