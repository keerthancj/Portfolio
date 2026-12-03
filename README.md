# Keerthan CJ — Portfolio

Personal Full Stack Developer portfolio for Keerthan CJ with an interactive Three.js particle portrait, projects, skills, education, achievements, and contact form. Built with plain HTML, CSS, and JavaScript — no build step required.

## Tech Stack
- **Markup & Styling:** HTML5, CSS3 (`css/style.css`)
- **Interactivity & Graphics:** Vanilla JavaScript (`js/main.js`, `js/particles.js`), bundled Three.js WebGL particle portrait (`js/particle-portrait.js`)
- **Fonts & Media:** Local `Archivo` and `Inter Tight` fonts (`assets/fonts/`), hero portrait (`assets/images/hero.jpg`)

## Run Locally
Start any static file server from the project root:

```sh
python3 -m http.server 3000
```

Or with Node.js:

```sh
npm start
```

Then open `http://localhost:3000`.

## Customise (`js/config.js`)
- **Hero image:** Points to `assets/images/hero.jpg` via `heroPhoto`.
- **About particle portrait:** Mounted into `#aboutPortrait` from the self-contained bundle `js/particle-portrait.js`.
- **Project screenshots:** Add files to `assets/images/` and set each project's `image` path in `js/config.js`.
- **GitHub / demo links:** Set `github` and `demo` per project in `js/config.js` (modal buttons appear only when set).
- **Contact form:** By default submits via `mailto:` to `cjkeerthan@gmail.com`. To send directly without opening an email client, create a form at Formspree and paste its URL into `formEndpoint` in `js/config.js`.
- **Featured thumbnail (`featuredPhoto`):** Currently loads from the remote URL in `js/config.js`; replace with a local file in `assets/images/` if needed.

## Deploy
- **Firebase Hosting (Google):** `firebase init hosting` (public directory `.`) → `firebase deploy`, then connect your custom domain in the Firebase console and add the provided DNS records in GoDaddy.
- **GitHub Pages:** Enable Pages in repository **Settings → Pages** (`main` branch, `/ (root)`), then add your custom domain and configure GoDaddy DNS.
- **Netlify / Vercel:** Connect the GitHub repository (no build command, publish directory `.`) and bind your GoDaddy domain in Domain Settings.
