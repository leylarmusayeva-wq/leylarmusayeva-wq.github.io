# Leyla Musayeva — Personal Portfolio

A static portfolio website built with HTML, CSS, and JavaScript. It is ready to publish with GitHub Pages.

Repository: https://github.com/leylarmusayeva-wq/leylarmusayeva-wq.github.io

## Project overview

[Add your project overview here]

## Folder structure

```text
index.html          Home page
about.html          About page
projects.html       Projects page
css/style.css       Shared styles for every page
js/main.js          Shared script: mobile menu and milestone cards
images/             Placeholder images (replace with your own files)
  profile.svg
  project1.svg
  project2.svg
  project3.svg
README.md           This file
```

Each HTML page uses the same header, navigation, footer, stylesheet, and script. Links and image paths are relative, so they work from the site root on GitHub Pages.

## Where to add your own text

- **Home:** The introduction in `index.html` is already written. Replace `images/profile.svg` when you have a profile photo.
- **About:** Replace each `[Add your text here]` marker in `about.html`. Milestone titles and details live in the `milestones` array at the top of the milestone section in `js/main.js`.
- **Projects:** Replace the description placeholders in `projects.html`, and swap the SVG files in `images/` for your screenshots. Keep the same file names, or update the `src` paths to match your new files.

## GitHub Pages setup

1. Keep these files in the root of the repository `leylarmusayeva-wq/leylarmusayeva-wq.github.io`.
2. On GitHub, open the repository **Settings**.
3. Open **Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose the branch you use (often `main`) and the folder **/ (root)**, then save.
6. After GitHub finishes the build, the site is published at `https://leylarmusayeva-wq.github.io/`.

The first publish can take a minute. Refresh the Pages settings page if the site address is not shown yet.

## Local preview

Open `index.html` in a browser, or start a simple local server from this folder and visit the address it prints. A local server is the closer match to GitHub Pages.

No build step, package install, or external library is required.
