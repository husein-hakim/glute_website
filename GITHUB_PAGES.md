# Publish ButtMaxx with GitHub Pages

The deployable static website is in [`website/index.html`](website/index.html). A root [`index.html`](index.html) is also included so the entry point is obvious when browsing the repository.

## First-time setup

1. Create a new empty repository on GitHub. A name such as `buttmaxx-website` is appropriate.
2. Do not initialize it with another README, `.gitignore`, or license because this folder already contains a Git repository.
3. Copy the repository URL shown by GitHub.
4. In Terminal, from `/Users/husein/Documents/glute_website`, run:

   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/buttmaxx-website.git
   git push -u origin main
   ```

5. Open the repository on GitHub and go to **Settings → Pages**.
6. Under **Build and deployment → Source**, select **GitHub Actions**.
7. Open the **Actions** tab. The “Deploy ButtMaxx to GitHub Pages” workflow will publish the `website` folder.
8. When it finishes, GitHub shows the public URL in **Settings → Pages**. It will usually look like `https://YOUR_USERNAME.github.io/buttmaxx-website/`.

## Updating the site later

After changing the React/Vinext site, run:

```bash
npm run export:github
git add -A
git commit -m "Update ButtMaxx website"
git push
```

Every push to `main` that changes the `website` folder automatically republishes GitHub Pages.

## Custom domain

When a real domain is ready, add it under **Settings → Pages → Custom domain**. Also update the `metadataBase`, canonical links, sitemap URLs, and `robots.txt` from `https://buttmaxx.app` if the final domain is different.
