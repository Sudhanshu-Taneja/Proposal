# Proposal Site 💍

Laptop-only proposal website. Runs locally, not deployed.

## Run it
```bash
npm run dev
```
Open the printed `localhost` URL in a browser.

Production preview (optional):
```bash
npm run build && npm run preview
```

## Where to edit YOUR text
All words live in **`src/content.js`**. Edit that one file:
- `friendshipParagraph` — landing page (your years as friends)
- `proposalParagraph` — the big proposal
- `celebration` — final message
- `teases` — the teasing lines near the "Maybe yes" button

## Where to drop photos
Put images in **`src/assets/photos/`** (`.jpg`, `.png`, `.webp` supported).
They auto-load into the proposal-page background collage — no code edits.
Delete the `placeholder-*.svg` files once you add real ones.

## Flow
Landing → Question → Proposal → Celebration
- **Landing:** friendship paragraph + funky gradient button.
- **Question:** "Maybe not" runs away on hover/touch; "Maybe yes" grows + teases; click Yes to proceed.
- **Proposal:** faded photo collage behind your paragraph + a playable heart button.
- **Celebration:** confetti + your message, with a replay button.

## Structure
```
src/
  content.js            all editable text
  App.jsx               view state / flow
  views/                 Landing, Question, Proposal, Celebration
  components/            FunkyButton, PhotoCollage
  assets/photos/         drop images here
  styles/global.css      styling
```
