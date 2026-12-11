# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a static website for janfrei.com - a personal profile/landing page built with TailwindCSS and plain HTML (no JavaScript framework). The site is deployed to GitHub Pages.

## Build System

This project uses **npm scripts** with TailwindCSS CLI for building and watching files.

### Node.js Version:
- Node.js 24 (specified in [.nvmrc](.nvmrc); CI reads the same file)
- Use `nvm use` to switch to the correct version locally

### Key directories:
- `source/` - Source files (HTML, CSS, assets)
- `build/` - Compiled output (deployed to GitHub Pages, git-ignored)

### Commands:
- `npm run dev` - **Start development server** (builds, watches all files, serves on http://localhost:3000 with auto-reload)
- `npm run build` - Build the entire site (CSS + HTML + assets + WebP generation)
- `npm run serve` - Serve the build directory with BrowserSync
- `npm run watch:css` - Watch CSS files only
- `npm run watch:html` - Watch HTML files only
- `npm run watch:assets` - Watch asset files only
- `npm run build:css` - Build and minify CSS only
- `npm run build:html` - Copy HTML to build directory and replace version
- `npm run build:assets` - Copy assets to build directory and generate WebP images
- `npm run build:webp` - Generate WebP versions from JPG images

### Development workflow:
1. Run `npm run dev` to start the development server
2. Browser opens automatically at http://localhost:3000
3. Edit any files in `source/` - all changes (CSS, HTML, assets) auto-rebuild and reload the browser

### Build process:
The build script:
- Processes TailwindCSS via the Tailwind CLI
- Compiles and minifies `source/css/main.css` to `build/css/main.css`
- Copies `source/index.html` to `build/index.html` and replaces all `__VERSION__` occurrences with the current version from `package.json`
- Copies all files from `source/assets/` to `build/assets/`
- Automatically generates WebP versions from all JPG images in `source/assets/` (quality: 85%)

**Important**:
- The `build/` directory is git-ignored. GitHub Actions runs `npm run build` on every push to generate fresh build artifacts for deployment.
- The source HTML uses `__VERSION__` placeholder for cache busting (e.g., `css/main.css?v=__VERSION__`), which gets replaced with the actual version during build.
- Only store JPG source images in `source/assets/` - WebP versions are auto-generated during build.

## Styling Architecture

The project uses **TailwindCSS 3.x** with custom color extensions for social media branding.

### Custom colors (in [tailwind.config.js](tailwind.config.js)):
- Social brand colours: `claude`, `linkedin`, `github`, `instagram`, `telegram`, `nomadlist`, `x`, `codeable`
- Page palette: `page`, `card`, `ink`, `muted`, `soft`, `tile`, `icon`, `hair`, `handle`. These map to CSS variables in `main.css` that switch with the colour theme, so use them instead of fixed greys
- `accent`: the amber of the band and the "Save my contact" button, the same in both themes
- Shadows: `shadow-card` and `shadow-hair` (a 1px inset edge)
- `future.hoverOnlyWhenSupported` is on: `hover:` styles apply only on devices that can hover

### Colour theme:
- Light and dark, following the system setting by default. The page header's switch (light / system / dark) forces one by setting `data-theme="light"` or `"dark"` on `<html>`, saved in `localStorage` as `theme`. A one-line script in `<head>` restores it before first paint
- The variables in `main.css` use `light-dark()` with `color-scheme`. Browsers without `light-dark()` get the light theme and no switch (`@supports` fallback)

### CSS structure:
- [source/css/main.css](source/css/main.css) - Tailwind directives, the theme variables in `@layer base`, and components in `@layer components`: `.band` (angled amber band with grain), `.theme-switch` / `.theme-knob`, `.btn-primary`, `.contact-link`, `.emoji`, `.social-link` (icon tiles), and the `.card` entrance animation (off under reduced motion)
- Everything else is utility classes in the HTML. Social icons use `fill-current`, so their colour follows the link's `text-*` / `hover:text-*` classes

## Frontend Architecture

The page is static HTML; all content, including the social links, is in the markup so crawlers see it without running JavaScript.
- Social links live in the `<nav aria-label="Social profiles">` in [source/index.html](source/index.html). Each is an `<a class="social-link hover:bg-<brand> focus-visible:bg-<brand> active:bg-<brand>">` with an `aria-label` and an inline SVG marked `aria-hidden="true"`. The brand colours are defined in [tailwind.config.js](tailwind.config.js).
- When adding a profile link, also add its URL to the JSON-LD `sameAs` list in the `<head>`.
- A small inline script at the end of `<body>` handles the "Save my contact" vCard download, the theme switch, the live "It's … in Bangkok" time (static fallback "Based in Bangkok"), and the hidden QR overlay (triple tap or `Q`). Google Analytics (gtag) is the only external script.

## Deployment

The site deploys automatically to GitHub Pages via GitHub Actions ([.github/workflows/static.yml](.github/workflows/static.yml)):
- Trigger: Push to `main` branch
- CI installs Node.js (version from `.nvmrc`) and dependencies with `npm ci`
- CI runs `npm run build` to generate the `build/` directory (including CSS compilation, version replacement, and WebP generation)
- CI uploads and deploys the `build/` directory to GitHub Pages

**Performance optimizations**:
- No JavaScript framework; the inline script runs at the end of `<body>` and gtag loads `async`
- The avatar is preloaded with `imagesrcset` matching its `<picture>` sources
- CSS is the only render-blocking resource

**Workflow**: Edit `source/` → Commit to `main` branch → Push → GitHub Actions automatically builds and deploys

**Note**: The `build/` directory is git-ignored locally but generated fresh on every CI run, ensuring consistent deployments.

## Image Assets

Profile images use responsive formats:
- Source images: JPG files in `source/assets/` (e.g., `profile-2025.jpg`, `profile-2025@0.5x.jpg`)
- Build process automatically generates WebP versions using `sharp-cli` at 85% quality
- HTML uses `<picture>` tags with WebP as primary format and JPG as fallback
- 1x and 2x resolution variants for retina displays (70 px and 140 px)

All photos come from one 1000×1000 original, kept outside the repo. It is in Apple's wide-gamut colour profile, so it is converted to sRGB before resizing, and the outputs carry no metadata.

Other images in `source/assets/`, linked in the `<head>` with `?v=__VERSION__`:
- Website icons: `favicon-48.png` and `favicon-192.png` (round face crop with transparent corners; sizes are multiples of 48 px as Google Search asks), and `apple-touch-icon.png` (180 px square; iOS rounds the corners). They are PNG because iOS home-screen icons must be PNG and the round crop needs transparency
- Share image: `og-image.jpg`, 1200×630, used for `og:image` and the large X card
