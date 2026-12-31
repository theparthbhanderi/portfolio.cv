# Parth Bhanderi portfolio

One-page portfolio for Parth Bhanderi.

## Photos

The About section uses two photographs:

- `public/parth-bhanderi.jpg`
- `public/parth-bhanderi-outdoor.jpg`

The image files are stored as base64 text in `public/image-data/` so they can be copied into the repository. `npm run dev` and `npm run build` restore the `.jpg` files from that folder.

To replace a picture, update the matching `.jpg` and regenerate its `.b64` file.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
