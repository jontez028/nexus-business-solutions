# Nexus Business Solutions

A plain HTML, CSS, and JavaScript website for a small-business technology provider. The site has no framework, build step, or third-party UI dependencies.

## Files

- `index.html` — home page
- `about.html` — business introduction and technical capabilities
- `services.html` — flagship and additional services
- `contact.html` — enquiry form and contact details
- `privacy.html` — privacy policy
- `styles.css`, `script.js` — shared styles and behavior
- `icons.svg`, `favicon.svg` — shared outline icons and browser icon
- `robots.txt`, `sitemap.xml` — search engine files

## Before launch

- [ ] Replace `[Your Name]` on the About page with the founder's name.
- [ ] Replace `[Add your town/city]` with the business location.
- [ ] Replace `[Add business hours]` with the actual opening hours.
- [ ] Create a free form at [Formspree](https://formspree.io/) and replace `YOUR_FORM_ID` in `contact.html` with its form ID. Until configured, the form opens a pre-filled email in the visitor's mail app; the visitor must send it there.
- [ ] Replace `https://www.example.com/` in `sitemap.xml`, `robots.txt`, and the Open Graph URL tags in each HTML page with the real domain.
- [ ] Check the contact details and Formspree account destination before launch.

## Run locally

Open `index.html` in a browser, or start a local server from this folder:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`. If Python is installed as `py`, use `py -m http.server 8000`.

## Publish with GitHub Pages

1. Push the site files to a GitHub repository.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then save.
4. Wait for the Pages deployment to finish. GitHub will show the public site URL in the Pages settings.
5. Test all pages and links on the deployed site.
6. To use a custom domain, add the domain in **Settings → Pages → Custom domain**. At your DNS provider, add the records GitHub documents for your domain (for example, a `www` CNAME pointing to `jontez028.github.io`), wait for DNS verification, and enable HTTPS when available.

## Publish with Netlify

1. Sign in to Netlify and choose **Add new site → Import an existing project**.
2. Connect the GitHub repository containing these files.
3. Leave the build command empty and set the publish directory to the repository root (`.`).
4. Deploy. To use a custom domain, open the site's **Domain management** settings, add the domain, and configure the DNS records Netlify provides at your DNS provider.
5. Wait for DNS verification and HTTPS provisioning, then test the custom domain.
6. Replace the placeholder domain in the sitemap, robots file, and Open Graph tags, then redeploy.
