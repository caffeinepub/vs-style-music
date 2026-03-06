# VS Style Music

## Current State
The website exists with dark gold theme, animated hero, songs grid, devotional section, gallery, subscribe CTA, and footer. All YouTube video IDs and channel URLs are placeholder/generic. The About section uses a decorative music icon. No artist photo exists in the site.

## Requested Changes (Diff)

### Add
- Artist photo (`/assets/uploads/png-1`) displayed prominently in the About section alongside the bio text
- Real VS Style YouTube channel URL: `https://www.youtube.com/@vsstyle-b7i`

### Modify
- All YouTube channel links (hero CTA, subscribe button, footer YouTube icon) updated to `https://www.youtube.com/@vsstyle-b7i`
- SAMPLE_SONGS updated with real VS Style video IDs and accurate titles:
  - `pwyV1o26ad4` — "Gunvant Baba - Guna Ka Dham Nirala Hai" (devotional)
  - `-TN3k-uJxf0` — "Devo Ke Vo Dev Hai - DJ Song" (devotional)
  - `MKhyoz6NBiU` — "Chalti Hai Guna Ki Hukumat" (devotional)
  - `-MnDUeAR3Z8` — "Lakhanwadi Chya Data Song" (devotional)
  - `rnd6BeySjss` — "Gunvant Baba Ahe Ek No Song" (devotional)
  - `UAuNxt27e-w` — "Chatrapati Shivaji Maharaj Nonstop" (marathi)
  - `p8FJCfHofbI` — "Jamla Jatha Lakhanwadi Song" (edit)
  - `fj2AvCx1-pc` — "VS Style DJ Mix Edit" (edit)
- About section right column: replace decorative spinning circles with the artist photo in a gold-bordered frame
- SAMPLE_DEVOTIONAL filtered from updated SAMPLE_SONGS

### Remove
- Placeholder/fake YouTube video IDs (RgKAFK5djSk, kJQP7kiw5Fk, 9bZkp7q19f0, etc.)
- Old generic channel URL `https://www.youtube.com/@VSStyle`

## Implementation Plan
1. Update SAMPLE_SONGS array with real VS Style video IDs and proper categories
2. Replace all instances of `https://www.youtube.com/@VSStyle` with `https://www.youtube.com/@vsstyle-b7i`
3. Replace the About section right column decorative graphic with the uploaded artist photo in a styled gold-framed container
4. Validate and deploy
