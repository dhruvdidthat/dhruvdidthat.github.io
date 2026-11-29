# Dhruv Kumar — Personal Portfolio

[![Live portfolio](https://img.shields.io/badge/Portfolio-Visit%20Website-245d43?style=for-the-badge)](https://dhruvdidthat.github.io/)
[![GitHub](https://img.shields.io/badge/GitHub-dhruvdidthat-181717?style=for-the-badge&logo=github)](https://github.com/dhruvdidthat)

A lightweight, responsive personal portfolio for **Dhruv Kumar**, Data Scientist II at S&P Global and AI researcher. It brings together professional experience, selected projects, research publications, writing, education, certifications, and ways to get in touch.

**Live website:** [dhruvdidthat.github.io](https://dhruvdidthat.github.io/)

---

## About the site

The portfolio is intentionally built as a small static website rather than a framework-based application.

- **Responsive layouts:** adapts to phone, tablet, and desktop viewports using CSS Grid, Flexbox, and media queries.
- **Lightweight homepage:** semantic HTML and CSS with a tiny first-party script for the persistent light/dark theme toggle; no framework or third-party runtime is loaded.
- **Optimized portrait images:** responsive WebP sources are selected with `srcset` and `sizes`, so browsers can choose an appropriately sized image.
- **Accessible foundations:** semantic page structure, a skip-to-content link, descriptive image text, labelled form fields, visible keyboard-focus styles, and an accessible theme toggle.
- **Dedicated contact page:** includes direct contact links and a message form with submission feedback.
- **GitHub Pages friendly:** no package installation, compilation, bundling, or build step is required.

## What you'll find

| Section | What's included |
| --- | --- |
| About | Current focus, background, and technical interests |
| Experience | Roles at S&P Global, IIT Kharagpur, Prodigal AI Technologies, and ISRO |
| Selected projects | SPECIOUS and the Hangman Transformer, with links to demos and source code |
| Research & publications | Work listed for ACM WSDM 2027 Findings, ACM FIRE 2025, and IJERT |
| Writing | Selected articles published on Medium |
| Education | B.Tech in AI & Machine Learning and a Diploma in Computer Engineering |
| Certifications | Selected credentials and verification links |
| Contact | Email, social profiles, and a contact form |

## Tech stack

- **HTML5** for content and semantic structure
- **CSS3** for responsive layout, typography, and visual design
- **Vanilla JavaScript** for the persistent light/dark theme toggle and asynchronous contact-form submission
- **WebP and PNG** for optimized portrait imagery and the site icon
- **GitHub Pages** for static hosting
- **Formspree** as the contact form endpoint

The homepage loads only the small first-party theme-toggle script; it does not load a framework bundle or third-party runtime. The selected theme is saved in local storage and restored on later visits. The contact page also loads `js/portfolio-contact.js`; the form contacts Formspree only when a visitor submits it. The browser-side script displays success or error feedback, but actual email delivery depends on the Formspree endpoint and its configuration.

## Repository structure

```text
.
├── index.html                  # Main portfolio homepage
├── contact-dhruv.html          # Contact page and message form
├── ai/
│   └── index.html              # Redirect for the legacy /ai/ URL
├── css/
│   └── portfolio.css           # Shared responsive styles
├── js/
│   ├── theme-toggle.js         # Persistent light/dark theme control
│   └── portfolio-contact.js    # Contact form submission behaviour
├── assets/
│   ├── img/
│   │   ├── dhruv-420.webp      # Smaller responsive portrait
│   │   ├── dhruv-760.webp      # Larger responsive portrait
│   │   └── favicon.png
│   └── certificates/           # Supporting certificate images
└── .nojekyll                   # Serve the repository as static files
```

## Run locally

No dependencies are required. From the repository root, start a local static server:

```bash
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

You can also use the Live Server extension in Visual Studio Code. The contact page can be previewed locally, but verify the Formspree endpoint separately before relying on live message delivery.

## Deploy with GitHub Pages

1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select `main` and the `/ (root)` folder, then save.
4. Push or merge updates to `main`. GitHub Pages will publish the static site at [https://dhruvdidthat.github.io/](https://dhruvdidthat.github.io/).

There is no build command or generated output directory to configure.

## Contact

- **Email:** [pvt.dhruvkumar@gmail.com](mailto:pvt.dhruvkumar@gmail.com)
- **LinkedIn:** [linkedin.com/in/dhruv-needs-raise](https://www.linkedin.com/in/dhruv-needs-raise/)
- **GitHub:** [github.com/dhruvdidthat](https://github.com/dhruvdidthat)
- **Medium:** [@pvt.dhruvkumar](https://medium.com/@pvt.dhruvkumar)
- **ORCID:** [0009-0006-3989-5624](https://orcid.org/0009-0006-3989-5624)

---

© 2026 Dhruv Kumar
