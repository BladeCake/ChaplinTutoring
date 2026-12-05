# Chaplin Tutoring

Static one-page site for Megan Chaplin — IGCSE / AS Level English Language tutor (Cape Town · online · R300/hour).

Built with React + Vite. No UI libraries; all animation is CSS plus a few tiny hooks in `src/App.jsx`.

```bash
npm install
npm run dev      # local dev server
npm run build    # static site → dist/
npm run preview  # serve the built site
```

## Where things live

- `src/App.jsx`: all page content (contact details, help cards, qualifications and topics are arrays/constants at the top)
- `src/App.css`: section styles and animations
- `src/index.css`: colour palette (taken from the flyer), fonts and global styles
- `src/assets/megan.jpg`: photo cropped from the flyer

Animations respect the visitor's "reduce motion" setting.
