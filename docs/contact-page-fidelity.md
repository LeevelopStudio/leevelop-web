# Contact page — design fidelity

Issue #19. Reference: [Stephanie's published Contact page](https://blessed-evolution-647343.framer.app/contact).

## Page-by-page workflow

1. Select one approved Framer page and record its URL or version.
2. Measure the visible layout and typography. Export the original assets.
3. Implement the route in the existing Next.js App Router; reuse shared components, design tokens and native HTML. CSS Modules own layout; client components own only browser interaction.
4. Compare the local production build and Vercel Preview to Framer at the same viewport and settled animation state.
5. Record visual, responsive, functional and accessibility deviations. Obtain design approval before merging and move to the next page. Never publish template claims or unfinished routes.

## Reference measurements and implementation

Measured on the published Framer Contact page at 1348px of content width (1363px browser viewport).

| Element | Reference | Implementation |
|---|---|---|
| Header | 151px tall; 117×48px logo; centered availability label | Shared header with local logo, keyboard-operable menu and responsive margins |
| Contact hero | Cal Sans 72px / 80px, weight 400; three lines; 81×64px inline photos; 16px gaps | One semantic H1, same desktop scale, two original photos; responsive sizing |
| Supporting paragraph | Inter 24px / 36px, max width 552px | Same desktop scale and max width |
| Form section | #EFF5FF; 40px vertical padding; max 1144px | Same surface, width and padding |
| Form title | Cal Sans 64px / 68px | Same desktop typography |
| Form | 588px wide, 32px field groups, 40px controls, 56px button | Same desktop measurements; six original options and Portuguese labels |
| Artwork | 456×570px with 24px radius | Original web image, 4:5 desktop ratio; stacked on narrow screens |
| Footer | Dark navy, 64px Cal Sans heading, large gradient wordmark | Shared footer with functional return-to-top and root section links |

The images are source files delivered by the published Framer page, not crops of screenshots. Files are served locally and have no Framer runtime dependency:
- `public/images/brand/leevelop-logo.avif`
- `public/images/contact/hero-business.avif`
- `public/images/contact/hero-team.avif`
- `public/images/contact/workspace.webp`

Confirm rights to redistribute and use all four brand/media assets before production. This record does not grant a new license for media.

## Form behavior

This increment uses an email composer without a server, database, analytics or marketing integration. The visitor must review and send the email in their own client. Native required/email validation, a fixed topic allowlist, field length limits, trimming and URL encoding are implemented. No message is represented as successfully delivered.

A real delivery integration (for example, a server-side mail provider behind a validated, rate-limited endpoint) is a separate increment after choosing the recipient/provider, consent and retention policy. Direct email is the fallback. Do not put service secrets in the browser.

## Verification

Run on Node 24:

```bash
npm ci
npm run test:contact
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

Local production validation completed:
- [x] Unit tests: topic allowlist; trimmed/encoded message; both pass.
- [x] ESLint and TypeScript pass.
- [x] Next.js production build succeeds, rendering both `/` and `/contact` statically.
- [x] Chromium responsive tests at widths 1440, 1348, 768, 390, 320: no document horizontal overflow, one H1, four loaded images, form fits viewport, Cal Sans computed heading font.
- [x] Native menu Enter/Escape, required field validation, whitespace-only name rejection and Home-to-Contact CTA navigation.
- [x] No uncaught page exceptions during browser smoke tests.
- [x] Desktop and mobile renders inspected locally.
- [ ] Vercel Preview deployment and cross-browser checks.
- [ ] Stephanie's approval against the current Framer mobile/tablet layouts.
- [ ] Final email delivery, media-rights, legal routes and verified LinkedIn URL.

Known differences: the reference's colored hero lettering, small eyebrow and gradient button have slightly darker accessible variants for text contrast; the form has a transparent email-composer explanation; it uses a semantic single H1 and no letter-by-letter entrance animation. The reference's placeholder LinkedIn link was not copied. Privacy/terms remain non-interactive pending approved content. Preserve the original heading wording ("Todo começa"); ask design to confirm whether "Tudo começa" was intended. The responsive mobile composition and shared menu use native behavior rather than copying Framer internals. Next 16 emits a non-blocking Cal Sans fallback-metrics warning; the production font loaded locally.

Do not close issue #19 or merge the PR until the remaining approval items are addressed.
