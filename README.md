# Faheem — Personal Portfolio

A Next.js App Router portfolio redesigned around the supplied reference: Onest typography, a grayscale portrait with a fading orange cursor reveal, an animated intro, editorial section layouts, dark project cards, a full-screen menu, and a project request modal.

## Run locally

Requirements: Node.js 20+ (Node 22 LTS recommended) and npm.

```bash
npm ci
npm run dev
```

Open http://localhost:3000 in your browser. For a production check:

```bash
npm run lint
npm run build
npm start
```

## Contents — single-page layout

All portfolio content lives on the homepage. The navigation scrolls directly to:

- Home: intro, highlight carousel and core technologies.
- About: introduction, portrait, resume, timeline and skills.
- Work: all five original projects and expandable QuickServe and DriveGo case studies.
- Services: expertise.
- Experience: internships and volunteer work.
- Education: academic history and certifications.
- Contact: contact details and the existing message form.

Old section URLs and case-study URLs redirect to their homepage anchors, so existing links continue to work. The sitemap contains only the canonical homepage.

`public/` contains your original portraits, CV and QuickServe screenshot, plus the locally hosted Onest font (OFL license).

The hero uses the existing photo `public/pic-4.jpeg` as both its grayscale base and the orange-tinted canvas layer. The cursor effect is disabled on touch-only devices and when reduced motion is requested.

The contact modal and contact page post to the original FormSubmit endpoint. The recipient may need to complete FormSubmit's email activation if it has not already been set up. The site does not simulate a successful submission. No additional backend or environment variable is required.

The menu contains the theme toggle, resume, and all page links. Light is the default reference-style theme; the preference is stored locally. Deploy using the existing Vercel Next.js project.
