# Birthday Scrapbook 🎀

A Pinterest-inspired React + Vite birthday website with a polaroid gallery, music toggle, interactive letter, flip/reveal cards and a confetti cake.

## 1. Run locally

Install Node.js (LTS), then open this folder in VS Code and run:

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal (usually http://localhost:5173).

## 2. Add your own photos

Put your photos in `public/photos/` and name them exactly:

- `cover.jpg` (hero photo)
- `memory-01.jpg` through `memory-12.jpg`

JPG, PNG and WebP are fine, but if you use a different extension, update the matching filename in `src/data.js`.

The gallery includes twelve editable entries. To use 15 or 20 photos, add more objects to the `memories` array in `src/data.js`, and add matching files in `public/photos/`.

If a photo is missing, a pastel placeholder appears.

## 3. Add background music

Add an MP3 you have permission to use at:

`public/music/song.mp3`

The music button starts playback after a visitor clicks it. Browsers generally block autoplay until a user interacts with the page.

## 4. Personalize the content

Open `src/data.js` and edit:
- `birthdayPerson.name`
- `birthdayPerson.nickname`
- `birthdayPerson.age` (optional)
- `memories` captions and dates
- `reasons`
- `letterParagraphs`

You can also change the visible birthday date in `src/App.jsx` (the hero date) and `src/data.js`.

## 5. Build check

```bash
npm run build
npm run preview
```

Vite creates the production site in `dist/`.

## 6. Deploy free with Vercel

1. Create a GitHub repository and push this project.
2. Sign in at https://vercel.com/ using GitHub.
3. Choose **Add New → Project**, then import the repository.
4. Framework preset: **Vite**.
5. Build command: `npm run build`.
6. Output directory: `dist`.
7. Click **Deploy**.
8. Share the generated `*.vercel.app` URL.

Every time you push changes to the connected GitHub repository, Vercel can build and deploy the update.

## Important before sharing

- Replace the placeholder name and letter text.
- Add the personal pictures and music.
- Test the site on a phone.
- If photos are private, remember that anyone with the public website link may be able to view them.
