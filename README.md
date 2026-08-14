# Harvest Union Engagement Centre

A responsive farmer-union engagement workspace for member communications, dues follow-up, AGM coordination, and crop recommendations.

## Run without Node.js

Open [browser-preview.html](browser-preview.html) directly in a modern browser. This dependency-free preview needs no installation, local server, or administrator access. It includes interactive navigation, member creation, campaign composition, reminders, settings, and local browser persistence. Sending actions are simulated.

## Deploy to GitHub Pages

The repository includes an automated GitHub Pages workflow that publishes the dependency-free preview without Node.js.

1. Push the repository to a GitHub repository using the `main` branch.
2. Open the repository's **Settings → Pages**.
3. Under **Build and deployment**, select **GitHub Actions** as the source.
4. Open **Actions** and run **Deploy Farmer Engagement Centre to GitHub Pages**, or push another change to `main`.
5. The deployment job displays the published Pages URL when complete.

For a private source repository, GitHub Pages availability and site visibility depend on the organisation or account plan. Never commit GitHub tokens, messaging credentials, member production data, or other secrets.

## Included workflows

- Executive dashboard with dues, membership, delivery, and engagement trends
- Searchable member directory with regional, crop, consent, and dues information
- Multi-channel campaign composer for SMS, WhatsApp, and email
- Dues payment monitoring and targeted reminder actions
- AGM and event RSVP tracking
- Crop- and region-specific recommendation library
- Member satisfaction surveys, anonymous responses, AGM resolution voting, and regional response analysis
- Union profile and channel settings
- Browser localStorage persistence for demo changes

## Run locally

Prerequisites: Node.js 20 or later with npm.

1. Install dependencies: `npm install`
2. Start development mode: `npm run dev`
3. Open the local address printed by Vite.

Use the pre-filled demo sign-in form; no account or external credentials are required.

## Quality checks

- Production build: `npm run build`
- Type checking: `npm run typecheck`
- Linting: `npm run lint`

## Architecture

This MVP is a React and TypeScript single-page application built with Vite. Typed mock data and localStorage provide a replaceable service boundary for a future API. Production messaging should connect the campaign workflow to approved SMS, WhatsApp Business, and email providers through a secure backend; credentials must never be placed in the browser.
