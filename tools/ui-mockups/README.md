# Sample product UI screens

Development-only generator for the **sample** product pictures in
`public/images/products/<id>-hero.webp` and `<id>-01.webp` … `<id>-03.webp`.

The screens are built as HTML with invented data (brand names, people, prices are all
made up), captured with headless Google Chrome, then placed in laptop, tablet and phone
frames for the hero picture. Product pictures are emoji on soft gradients.

They stand in until real screenshots exist. To replace one, save the real screenshot
(1600×1000) over the file with the same name, or point `heroImage` / `screenshots` in
`src/data/products.json` at a new file, and remove `"sample": true` when the entry is real.

## Regenerate

```sh
node tools/ui-mockups/render.mjs              # all products
node tools/ui-mockups/render.mjs hotelfront   # one product (its id)
```

- `lib.mjs`: shared CSS, icons, charts, photo tiles.
- `screens/<product>.mjs`: the screens of one product and which scenes to render.
- `render.mjs`: captures the screens (desktop 1440×900, phone 390×844) and the scenes
  (`desktop`, `devices`, `phones`). Set `CHROME_PATH` if Chrome is not in the default place.

Intermediate files go to `tools/ui-mockups/.out/` (ignored by Git).
