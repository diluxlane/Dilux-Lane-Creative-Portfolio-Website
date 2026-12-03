Personal portfolio of Dilux Lane, AI-Native Builder & Creative Technology Explorer. Inspired by Jishnu Mondal. Presented by Zyberlane.

**Live preview:** https://dilux-lane-creative-portfolio-website-zyberlane.vercel.app/

![Dilux Lane, portfolio hero](docs/screenshot.png)

---

# Dilux Lane — Creative Portfolio Website

Personal portfolio website for **Dilux Lane**, an AI-native builder and creative technology explorer, founder of Zyberlane. An authorized design recreation inspired by Jishnu Mondal's portfolio, independently implemented with Dilux Lane's own content, projects and identity.

**Preview URL:** https://dilux-lane-creative-portfolio-website-zyberlane.vercel.app

## Overview

This repository contains the personal portfolio website: a dark, ember-accented, motion-driven single-page experience presenting Dilux Lane's philosophy, six selected projects, journey and contact details.

The site is built with Vite and vanilla JavaScript, with GSAP + ScrollTrigger for scroll animation, Lenis for smooth scrolling and Three.js for the pointer-following ember smoke effect in the hero. The hero headline uses a variable-font pressure interaction driven by Roboto Flex axes.

## Highlights

- Variable-font pressure hero headline (Roboto Flex `wght` / `wdth` axes respond to the pointer).
- Pointer-following WebGL ember smoke trail (custom Three.js shader).
- Scroll-expand philosophy section with clip-path reveal.
- Six selected projects with verified live links and public showcase repositories.
- Full-screen staggered "Dive In" menu.
- Responsive from 360px to 1920px, with reduced-motion support and keyboard-navigable controls.

## Selected Projects

1. **Zyberlane** — founder-led technology and innovation brand. [Live](https://zyberlane.com) · [Showcase](https://github.com/diluxlane/Zyberlane-Website-Showcase)
2. **Divine Tattoo** — client website. [Live](https://divinetattoo.vercel.app) · [Showcase](https://github.com/diluxlane/Divine-Tattoo-Website-Showcase)
3. **Dilux Lane Freefall** — cinematic web experience, inspired by Gireesh Kumar Reddy. [Live](https://dilux-lane-freefall-zyberlane.vercel.app) · [Showcase](https://github.com/diluxlane/Dilux-Lane-Freefall-Showcase)
4. **Zyberlane XR** — experimental extended reality project. [Live](https://zyberlane-xr.vercel.app) · [Showcase](https://github.com/diluxlane/Zyberlane-XR-Showcase)
5. **Zyberlane Particle Lab** — interactive creative technology experiment. [Live](https://zyberlane-particle-lab.vercel.app) · [Showcase](https://github.com/diluxlane/Zyberlane-Particle-Lab-Showcase)
6. **Commons** — digital platform, in development. Source private.

## Tech Stack

- **Vite** — build tooling
- **Vanilla JavaScript / CSS** — core implementation
- **GSAP + ScrollTrigger** — scroll-driven animation
- **Lenis** — smooth scrolling
- **Three.js** — WebGL smoke effect
- **Roboto Flex Variable, Space Grotesk, Inter, Poppins, Josefin Sans** — typography via Fontsource
- **Vercel** — hosting and Git-based deployment

## Repository Structure

```text
index.html          Single-page markup
src/
  style.css         Design system and section styles
  main.js           App entry, animation wiring, menu, scroll expand
  projects.js       Selected project data and card rendering
  pressure.js       Variable-font pressure headline
  smoke.js          WebGL ember smoke trail
public/
  favicon.svg       Favicon
  og-image.jpg      Social preview image
  images/           Section imagery
  projects/         Project preview captures
docs/
  screenshot.png    README hero capture
```

## Local Development

```bash
npm install
npm run dev
```

Build for production with `npm run build`; preview the build with `npm run preview`.

## Deployment

The repository is connected to Vercel for Git-based deployment. Preview only; production promotion follows owner approval.

**Vercel preview URL:** https://dilux-lane-creative-portfolio-website-zyberlane.vercel.app

## Security and Data

No credentials, keys or private data are committed. The contact form is a front-end demo that opens the visitor's email app addressed to the public contact email; nothing is stored on the site.

## Credits

- Design inspired by **Jishnu Mondal** (https://jishnumondal.vercel.app/), recreated with permission as an independent implementation with original code.
- Presented by **Zyberlane**.
- Philosophy image: detail of Michelangelo's Creation of Adam (public domain), recoloured.
- Third-party libraries and fonts remain the property of their respective authors and are used under their own licenses.

## Copyright and License

No repository-wide open-source license is provided.

Public visibility of this repository does not by itself grant permission to reuse Dilux Lane or Zyberlane branding, site-specific design, original content or project assets. Third-party code, fonts, libraries, trademarks and media remain subject to their original licenses and ownership.
