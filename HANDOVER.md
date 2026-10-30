# Psylume website: handover

For whoever looks after the site next: the Psylume team, or a developer working for them.

## What this is

A marketing and booking website for Psylume, a psychotherapy consultation platform. It is a static
React site: there is no server and no database. Every booking or contact form opens **WhatsApp** on
the visitor's phone or computer with their details already written in, and the visitor presses send.

Live pages: Home `/`, About us `/about`, Therapists `/therapists`, Book a consultation
`/consultation`, Contact `/contact`, Privacy policy `/privacy`, plus a page-not-found screen.
Built but hidden: Blogs (`src/pages/blogs/`) and Team (`src/pages/team/`).

## Run it on a computer

Needs Node 18 or newer.

```bash
npm install
npm run dev        # opens on http://localhost:5173
npm run build      # checks the code and builds the site into dist/
npm run preview    # shows the built site locally
```

## Where to change things

Most edits are in two files. Change the text, save, and push (see "How publishing works").

| To change | Edit |
| --- | --- |
| Phone, WhatsApp, email, address, hours, social links | `src/data/site.ts` |
| Grievance Officer name and email, Privacy policy date | `grievance` and `privacyUpdated` in `src/data/site.ts` |
| Therapists: name, role, description, More details, expertise tags, fee, languages, photo | `src/data/therapists.ts` |
| Therapist photos | Add a 600 × 750 px `.webp` to `src/images/` and import it in `therapists.ts` |
| Home page text | `src/pages/home/sections/` |
| About us text | `src/pages/about/sections/` |
| Booking steps | `src/pages/consultation/components/HowItWorks.tsx` |
| Privacy policy text | `src/pages/legal/PrivacyPage.tsx` |
| Footer text | `summary` in `src/data/site.ts`, layout in `src/components/layout/Footer.tsx` |
| Menu links | `navigation` in `src/data/site.ts` |
| Colours, font sizes, spacing | `src/styles/tokens.css` |

To show the hidden Blogs or Team page, follow the comments in `src/app/App.tsx` and
`src/data/site.ts`.

## How the forms work

- **Book a consultation** (`ConsultationForm.tsx`) and **Contact** (`ContactForm.tsx`) check the
  required fields and the consent tick box. The send button stays disabled until the box is ticked.
- On send, the form opens `wa.me/919526555590` with every answer in the message. **Nothing is sent
  until the visitor presses send in WhatsApp.**
- The forms are **not connected to email**. `submitRequest()` in `src/lib/submit.ts` is a placeholder
  that only waits a moment. To also receive an email copy, connect a form service there (for example
  Formspree or Web3Forms) and **update the Privacy policy**, because that service becomes another
  processor of visitor data.

## Privacy (India DPDP Act 2023 and Rules 2025)

What the site already has:

- a Privacy policy at `/privacy`, linked from the footer, both forms and the booking steps;
- a required consent tick box on both forms, linking to the policy;
- a short notice above each form saying what the details are used for;
- a note that under-18s must be booked by a parent or guardian;
- a "concern" dropdown and a hint not to share detailed history, to collect as little as possible;
- a grievance contact line in the footer and in the policy.

Still to do before relying on it:

- [ ] **Have a lawyer review `src/pages/legal/PrivacyPage.tsx`.** It is a draft and Psylume carries
      the legal duty. The core notice and consent duties apply from 13 May 2027.
- [ ] Add the Grievance Officer's name in `src/data/site.ts` (`grievance.name`).
- [ ] Decide how long WhatsApp booking chats are kept, and state that period in the policy.
- [ ] Set up the `official@psylume.co.in` mailbox, since the policy tells people to write there.
- [ ] Update the policy and `privacyUpdated` whenever a new service handles visitor data.

## How publishing works

The code is on GitHub. The host builds the site from the `main` branch: each push to `main`
publishes automatically within a minute or two. Hosting settings are in `vercel.json` (Vercel) and
`public/_redirects` (Netlify or Cloudflare Pages). Both send every address to `index.html`, which the
site needs because it handles its own page addresses.

**Hosting plan:** Vercel's free Hobby plan is for non-commercial use only. A business website needs a
paid plan (Vercel Pro), or a host whose terms allow commercial use on the plan chosen.

## Accounts and who should own them

The client, Psylume, should own every account below and hold its login. Developers get access
as collaborators.

| Account | Used for | Owner |
| --- | --- | --- |
| GitHub repository (**private**) | The code | Psylume's GitHub organisation |
| Hosting (Vercel or similar) | Publishing the site | Psylume, on a commercial plan |
| Domain `psylume.co.in` and its DNS | The web address and email | Registered in Psylume's name |
| Email `official@psylume.co.in` | Contact and privacy requests | Psylume |
| WhatsApp Business on +91 95265 55590 | All bookings | Psylume |
| Facebook, Instagram, LinkedIn pages | Social links | Psylume |
| Fontshare (Satoshi font) | Body font licence | Psylume (see `LICENSES.md`) |

## Before launch checklist

- [ ] Privacy policy reviewed by a lawyer, grievance name and retention period added.
- [ ] Instagram link confirmed (`src/data/site.ts`).
- [ ] Therapist details, credentials, languages and photos approved by each therapist.
- [ ] `responseTime` in `site.ts` ("one working day") matches what the team can promise.
- [ ] Once the domain is live, change `og:image` and `twitter:image` in `index.html` to full URLs.
- [ ] Repository is private and owned by Psylume; hosting is on a commercial plan.

## More detail

- `README.md`: brand implementation and code structure (written at the start of the project, so
  some details there are older than this file).
- `LICENSES.md`: fonts, libraries and images, and what their licences allow.
