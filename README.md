Prototype responsive layout for the provided Figma screenshots.

Files:
- index.html — main prototype
- styles.css — styles and responsive rules (max width 1240px applied via `.container`)
- script.js — small interactions: carousel + FAQ accordion

Assets:
- Place your images in an `assets/` folder next to `index.html` with these names:
	- `logo-mangalam.png` — header logo (109×45)
	- `main-photo.jpg`, `main-photo-2.jpg`, `main-photo-3.jpg` — hero large images
	- `thumb-1.jpg` ... `thumb-5.jpg` — small thumbnails under the hero
	- `bis.png`, `iso.png`, `ce.png` — certification icons used near heading
	- `euroflex.png` — partner logo (will be shown 6x in footer)

If you want, upload the images here or place them in `assets/` and I will fine-tune spacing for a 1600px target viewport.

How to run:
1. Open `c:\Users\aswin\Desktop\ai projects\project\index.html` in a browser.
2. Replace placeholder images with your exported images as needed.

Notes:
- Page padding is 100px on large screens and reduces on smaller viewports via media queries.
- All content is centered inside a container with `max-width: 1240px` to avoid distortion on very large screens.

Next: tell me the next screen size you want (e.g., 1600px, 1366px, 1024px) and I'll refine spacing/typography per your exact target.