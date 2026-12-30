# Shuvam Gautam — Cinematic 3D Portfolio

Static Three.js portfolio. No npm/build step required.

## Preview locally
Because browsers restrict loading local 3D files with `file://`, serve this folder with any static HTTP server. For example, Python (if installed):
`python -m http.server 8000`
Then open `http://localhost:8000`.

## Deploy to GitHub Pages
1. Create a GitHub repository and upload the contents of this folder (keep `assets/`).
2. In Settings → Pages, deploy from the `main` branch and `/ (root)`.
3. Keep the `CNAME` file and configure DNS for `shuvam-gautam.com.np` at your domain provider:
   - For an apex domain, use GitHub Pages' current A/AAAA records.
   - For a subdomain, use a CNAME pointing to `<your-github-username>.github.io`.
4. In GitHub Pages, enter the custom domain and enable HTTPS when available.

## Notes
- Three.js is loaded from jsDelivr CDN; internet is required.
- Character GLB is included as supplied. It has no skeleton/skin or animation clips, so the current version uses subtle whole-character idle motion, not a true bow or articulated hand gesture.
- The house and rooms are procedurally built in Three.js in `app.js`; no external house model is needed.
- Browser speech synthesis voices vary by device. Nepali voice availability is not guaranteed.
- The project GLB is 18 MB and is not Draco/Meshopt-compressed yet. The runtime limits pixel ratio for performance.
- Verify final DNS, HTTPS, audio voices, and performance on your own phone and desktop after deployment.
