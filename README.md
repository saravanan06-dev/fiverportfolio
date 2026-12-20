# Saravanan TechLab

React + Vite portfolio.

## Run locally
```
npm install
npm run dev        # http://localhost:5173
```

## Build and deploy
```
npm run build      # outputs dist/
npm run preview    # check the build locally
```
`dist/` is plain static files (base path is relative). Upload it to Netlify, Vercel, Cloudflare Pages, GitHub Pages or any static host.
`npm run build:single` makes one self-contained HTML file in `dist-single/`.

## Structure
```
src/
  config.js        contact links, Fiverr URL, resume path, optional form endpoint
  projects.js      all five case studies (text, status, features, gallery captions)
  services.js      the five freelance services
  content.js       about, journey, skills
  images.js        looks up project images by slug and file name
  Home.jsx  CaseStudy.jsx  Gallery.jsx  Services.jsx  Contact.jsx  Field.jsx  App.jsx
  assets/projects/<slug>/   cover.webp + gallery images
public/Saravanan_B_Resume.pdf   the file behind "Download resume"
```
To add a screenshot: put a WebP/PNG in `src/assets/projects/<slug>/`, then add an entry (file name without extension, title, caption, width, height) to that project's `gallery` in `projects.js`.

## Placeholders to fill
- `src/config.js` `links.fiverr`: your Fiverr profile URL. Until set, the site shows "Fiverr link coming soon".
- `public/Saravanan_B_Resume.pdf`: currently the resume you supplied. Replace it to update.
- Contact form: with no endpoint it opens the visitor's email app with the message ready to send. To send directly, create a form endpoint (for example Formspree) and set `VITE_FORM_ENDPOINT` in a `.env` file.
- PHYS-QOS: description, problem, solution, stack and any screenshots.
- Optional: add a social preview image (`og:image`) and the final site URL to `index.html` once deployed.
