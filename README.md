# Atrayee Banik · Engineering portfolio

A static editorial portfolio with six project case studies and system flows. The production Vercel site is the design baseline. Public app walkthroughs are labeled; project illustrations are not screenshots. The upstream work credited beside each case study retains its own license.

Serve the root with `python -m http.server 8080`. GitHub Pages: deploy `main` from `/(root)`. Vercel: framework Other, no build step.

## Project Atlas

The landing page includes a Three.js project atlas with six accessible markers and normal HTML case-study links. Drag to orbit, or use the navigation buttons; WebGL is optional.

Atlas camera navigation adapts the spherical offset and eased focus pattern from [Bruno Simon's folio-2025](https://github.com/brunosimon/folio-2025/blob/main/sources/Game/View.js) under the MIT license (see BRUNO-LICENSE.txt). The atlas geometry, original page content and case studies are specific to this portfolio; no upstream models, audio or personal content are shipped. Three.js is vendored with its own license (THREE-LICENSE.txt).
