# Premium Wedding Invitation (React + Vite)

This is an editable recreation inspired by the public reference invitation. It is a fresh implementation, not the original website's private source code.

## 1. Edit your details

Open `src/data.js`. Change:
- Bride and groom names
- Parents' names
- Wedding date, time and venue
- Google Maps URL and full address
- Wedding events
- Story text
- Photo filenames and music filename

The countdown uses the `date` value in ISO format, including the India timezone offset (`+05:30`).

## 2. Add your photos and music

Place your photos here:
- `public/photos/couple-1.jpg`
- `public/photos/couple-2.jpg`
- `public/photos/couple-3.jpg`

Place your licensed MP3 here:
- `public/music/wedding-song.mp3`

If your files have different names, update the matching paths in `src/data.js`.
The music starts only after a visitor taps the music button; browsers generally block autoplay with sound until a user gesture.

## 3. Run locally

Install Node.js (LTS), then in this folder run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## 4. Deploy free on Vercel

1. Create a GitHub repository and upload this project.
2. Sign in to Vercel with GitHub.
3. Choose **Add New → Project** and import the repository.
4. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
5. Click Deploy.

Every time you push an edit to GitHub, Vercel will redeploy the site.

## Notes

- The visual design is a premium dark-brown, antique-gold and ivory theme with responsive layouts.
- The opening cover, temple-bell reveal, countdown, calendar download, event cards, story, gallery lightbox, venue link and music toggle are included.
- Replace the placeholder photos and wedding details before publishing.
- Use music and photographs you have permission to publish.
