# Bryner David Zuñiga Valencia — Online CV

Personal Curriculum Vitae designed for GitHub Pages (`https://david206614.github.io/`) with clean responsive layout, dark/light theme toggle, and print-to-PDF support.

## Structure

- `cv-data.js` — Single source of truth for all CV content (profile, summary, experience, projects, skills, education, certifications, languages).
- `index.html` — Semantic HTML shell.
- `styles.css` — Responsive design tokens and `@media print` stylesheet.
- `app.js` — Vanilla JS renderer (no build step required).

## Local Preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.
