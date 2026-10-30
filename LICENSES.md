# Licences

The custom code in this repository was written for Psylume. Everything listed below is third-party
material that stays under its own licence, whoever owns the custom code.

## Fonts

| Font | Used for | Licence | Licence file | What it means for this project |
| --- | --- | --- | --- | --- |
| Bricolage Grotesque | Headlines | SIL Open Font License 1.1 | `src/assets/fonts/BricolageGrotesque-OFL.txt` | Free to use, modify and share. The file here is a Latin-only WOFF2 subset, which the OFL allows. |
| Satoshi (Regular, Medium, Bold) | Body text | ITF Free Font License 2.0 (Fontshare) | `src/assets/fonts/Satoshi-LICENSE.txt` | See the notes below. |
| Anek Malayalam | Malayalam text (fallback) | SIL Open Font License 1.1 | Loaded from Google Fonts, not stored here | Free to use. Loaded from Google's servers, which is mentioned in the Privacy policy. |

### Satoshi: what the licence allows

The licence text in `src/assets/fonts/Satoshi-LICENSE.txt` (version 2.0, 17 August 2026) says:

- **Allowed:** personal and commercial use, free of charge, and self-hosting the font files on the
  licensee's own website with `@font-face` (section 01). This is how the site uses it.
- **Not allowed:** modifying, subsetting or converting the font files (section 02). The site uses
  Fontshare's official WOFF2 files unchanged, so keep them that way.
- **Not allowed:** making the font files available to other people or entities, including through a
  public repository, or handing them to "external designers, agencies, contractors" (section 02).

What to do:

1. **Keep this repository private.** A public repository would make the font files downloadable by anyone.
2. **The licence should belong to Psylume.** The licence is personal to whoever downloaded the font and
   cannot be transferred. Psylume should download Satoshi from fontshare.com itself, which binds
   Psylume to the licence directly, and replace the three `.woff2` files with its own copy (they are
   identical files).
3. **Developers and agencies** working on the site should strictly also get their own copy from
   Fontshare rather than receiving the files from Psylume.
4. **If these terms are too restrictive**, Satoshi can be swapped for an openly licensed font. That
   means editing `src/styles/fonts.css` and `--font-body` in `src/styles/tokens.css`, but it changes the
   brand look, so Psylume must approve it first.

The Brittany Signature script font from the brand book is **not used**: its free version is for
personal use only.

## Software libraries

Installed from npm (see `package.json`). They are bundled into the published site; their licence
notices stay inside `node_modules/` and the build.

| Package | Version | Licence | Used for |
| --- | --- | --- | --- |
| react, react-dom | 18.3.1 | MIT | Building the pages |
| react-router-dom | 6.30.6 | MIT | Moving between pages |
| lenis | 1.3.26 | MIT | Smooth scrolling |
| lucide-react | 0.468.0 | ISC | Interface icons |

Development tools only (not shipped to visitors):

| Package | Version | Licence |
| --- | --- | --- |
| vite | 5.4.21 | MIT |
| @vitejs/plugin-react | 4.7.0 | MIT |
| typescript | 5.6.3 | Apache-2.0 |

## Icons and images

- **WhatsApp, LinkedIn, Instagram and Facebook marks** are trademarks of their owners (Meta and
  LinkedIn). They are used only to link to Psylume's own pages and chats, as those companies' brand
  rules allow. The WhatsApp and LinkedIn icons are drawn in `src/components/icons/`.
- **Psylume logos** (`src/assets/logos/`, `public/` icons) come from the Psylume branding kit and
  belong to Psylume.
- **Therapist photos** (`src/images/`) belong to Psylume and the therapists shown. Get each
  therapist's written agreement before publishing their photo, and remove it if they leave.
