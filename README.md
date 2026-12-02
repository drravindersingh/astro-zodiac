# Celestial Zodiac Website

A responsive, static three-page zodiac-themed website built with **HTML5, CSS3, and vanilla JavaScript**.

## Pages

- `index.html` — Home page with celestial hero, overview of the twelve Western tropical sun signs, navigation, and entertainment disclaimer.
- `zodiac.html` — Local Western sun-sign calculator using year-independent month/day boundaries (including February 29 leap-day input) with accessible validation and live-region announcements.
- `contact.html` — Front-end-only demo contact form with client-side validation and a local confirmation message that clears fields without sending or storing data.

## Structure

```text
celestial-zodiac/
├── index.html
├── zodiac.html
├── contact.html
├── assets/
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   └── main.js
│   └── images/
│       └── celestial-emblem.svg
└── README.md
```

## Privacy & Entertainment Notice

- All calculations and validations run locally in the browser.
- No analytics, trackers, cookies, `localStorage`, `sessionStorage`, or network requests are used.
- Zodiac signs and descriptions are provided for entertainment and personal reflection only.

## Local Preview & GitHub Pages

1. Open `index.html` directly in a browser or serve the `celestial-zodiac/` folder with a static HTTP server.
2. All links and assets use relative paths so the site works cleanly from a GitHub Pages project subdirectory.
