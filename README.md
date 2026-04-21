<!-- README for the portfolio checkpoint task. This file explains the project structure, how to run the app, and the pages included in this Next.js portfolio. -->

# Next.js Portfolio Website

This repository contains a portfolio website built with Next.js and Tailwind CSS. It is a checkpoint-style portfolio that includes page-based routing, styled components, image display, and a deployable structure.

## What is included

- `app/page.tsx` — home page with a hero section and quick links
- `app/about/page.tsx` — about page describing skills and experience
- `app/projects/page.tsx` — projects page with sample project cards and images
- `app/contact/page.tsx` — contact page with email and social links
- `app/components/Nav.tsx` — reusable navigation bar for page-based routing
- `public/*.svg` — local SVG images used on the pages

## Getting started

To run the application locally:

```bash
cd my-portfolio
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

## Notes

- This app uses Next.js App Router, so pages are server-rendered by default.
- Styling is handled with Tailwind CSS utility classes and a small global stylesheet.
- Images use local SVG assets stored in the `public/` folder.

## Deployment

You can deploy this app to Vercel or any hosting platform that supports Next.js.

> The project is ready to deploy and includes multiple routes that demonstrate page-based navigation.

## Contact

If you want to update the portfolio content, edit the page files in `app/` and replace the SVG files in `public/` with your own project images.
