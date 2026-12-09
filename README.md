# Ayesha Web Studio — Website

A responsive, mobile-friendly static website for Ayesha Web Studio, with dedicated website service pages and practical planning guides.

## Main files
- `index.html` — homepage and main navigation
- `guides.html` — index of all website service pages and guides
- `styles.css` — design system, responsive layout and page styles
- `script.js` — mobile menu, scroll reveal and WhatsApp enquiry form
- `sitemap.xml` — homepage, services and guide URLs
- `robots.txt` — crawler access and sitemap location
- `privacy.html` / `terms.html` — policy pages

## Content structure
- `services/` — seven website solution pages for small businesses, admissions/service organisations, professional businesses, ecommerce, clinics, lead generation and professional services.
- `guides/` — twelve practical guides covering provider comparisons, website planning, responsive design, portfolio sites and sector-specific website checklists.
- `assets/ayesha-web-studio-logo.svg` — website logo.

## Publishing and maintenance
The site is a static GitHub Pages project and does not require a build command. Keep internal links relative so the site continues to work under its GitHub Pages project path.

When publishing new pages:
1. Add the page under the relevant `services/` or `guides/` folder.
2. Link it from `guides.html` and any relevant page.
3. Add its canonical URL to `sitemap.xml`.
4. Give it a unique title, meta description and useful original content.
5. Check the page on mobile and verify all contact links.

## Contact form
The contact form opens WhatsApp with the enquiry pre-filled. The visitor must press Send in WhatsApp. This static website does not store form submissions in a database.

## Before launch or major updates
- Verify the WhatsApp number, email and social profile links.
- Review privacy and terms against actual business practices.
- Confirm all service claims, portfolio examples and sector-specific details before publication.
- Keep domain, repository and platform account ownership under the business's control.
- Search visibility and enquiries are not guaranteed by adding pages or metadata.
