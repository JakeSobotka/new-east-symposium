# New East Film Symposium — static site prototype

This is the working HTML/CSS/JavaScript implementation for the INFSCI 1430 New East Film Symposium redesign. It is independent of the WordPress child theme in `../new-east-pro-child/`.

## Approved design reference

- [Figma Flow 6 — client-reviewed design](https://www.figma.com/design/BIwnqpM7kn9VMuX3LHVf5p/New-Symosium?node-id=360-1031)
- [Figma design file](https://www.figma.com/design/BIwnqpM7kn9VMuX3LHVf5p/New-Symosium)

Maria reviewed Flow 6 and liked the overall design. Her latest request was to display **New East Film Symposium** as one complete main title at the top, put **University of Pittsburgh** below, and omit the Russian translation from the masthead. The masthead in this implementation reflects that request.

## What is implemented

- A responsive centered masthead and navigation
- Flow 6-inspired hero, featured event, about/work/history information cards, and three photographic programme highlights
- Expandable information cards, which avoid hover-only interactions
- A selectable seven-day example calendar
- The existing local photo assets (no temporary Figma asset URLs)

**Editorial caution:** All 2027 dates, event details, titles and times are illustrative or tentative. They must be confirmed before any public production launch. This is a demonstration/prototype, not the official live WordPress site.

## Local preview

Open `index.html` directly in a browser or run a local static server (for example, `python -m http.server 8000` from this directory) and visit `http://localhost:8000`.

## GitHub Pages

The static site is inside `new-east-site/`. GitHub Pages does not publish an arbitrary subdirectory from the branch settings; publish a `/docs` copy from `main`, or configure a GitHub Actions Pages workflow to upload this directory. Review access rights and image permissions before public deployment.

## Review checklist

1. Compare the page to Flow 6 and confirm Maria's title request.
2. Verify navigation destinations, especially Photos, Cinema at Pitt and Past Symposia.
3. Replace illustrative programme entries with client-confirmed details.
4. Test desktop, mobile, keyboard use, all calendar buttons, and expandable cards.
5. Obtain client approval of the coded variant before changing the official WordPress site.

## Photos archive page

The redesigned [Photos page](photos.html) preserves the three collections on the [original symposium gallery](https://www.neweastcinema.pitt.edu/photos/): May Day Parade, The Blue Blouses, and Guests, Participants, and Visitors. It includes 16 source-linked archive images, accessible photo enlargement, archive-section navigation, and responsive layouts. The photographs remain hosted on the existing Pitt site for this prototype; obtain permission and copy approved assets into the repository before production publication. The home-page Photos link now opens this page.

## Four-page site / client review
[Home](index.html), [Photos](photos.html), [Resources](resources.html), and [Past Symposia](past-symposia.html) are now independent pages with shared navigation and a hover/click/keyboard accessible **Cinema at Pitt** dropdown.

Resources links to the Pitt film collection, bibliography, university staff/department pages, and the Center for Russian, East European & Eurasian Studies; the legacy center link is noted as potentially unavailable. Past Symposia contains 27 year cards (1999–2026, excluding 2020), search, decade filters, sort, and an Artifacts section. Historic cards lead to existing Pitt pages; some older destinations may be unavailable. Artistic placeholders in Artifacts are not original materials.

All pages are prototype designs, not a replacement for the official WordPress site. Verify archive destinations, imagery rights, and client approval before publication. The WordPress child theme remains unchanged.

## Shared footer and branding
All four pages now use the original client-provided `assets/NES-logo.jpg`, referenced by the common `site-footer.css`. The footer has direct Instagram and YouTube links:
- https://www.instagram.com/neweastsymposium/
- https://www.youtube.com/@neweastsymposium-f8e

The logo was provided directly by the project team. Confirm the social accounts are still active before sending the public link.
