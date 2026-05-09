# Creator Analytics Dashboard

A lightweight React application that helps content creators and marketers inspect any public YouTube video's metadata at a glance — title, channel, view count, and the full tag list — by pasting in a video ID.

> **Why this project?** Tag and metadata research is one of the most repetitive parts of growing on YouTube. This dashboard turns a multi-click flow (open studio → look up competitor → expand description → scrape tags) into a single field-and-submit interaction backed by the official YouTube Data API.

---

## Live demo

Run locally with `npm start` (see [Getting started](#getting-started)). Sample video IDs to try:

- `dQw4w9WgXcQ`
- `9bZkp7q19f0`

---

## What it does

- **Single-input UX** — paste a YouTube video ID, see results instantly.
- **Channel + title + view count** rendered in a clean info card.
- **Full tag list** rendered alongside, so creators can benchmark how competitors structure metadata.
- **Responsive layout** built with utility-first CSS (Tailwind via CDN).

---

## Tech stack

| Layer            | Choice                                        |
| ---------------- | --------------------------------------------- |
| UI               | React 17 (Create React App)                   |
| State            | Class components with local component state  |
| HTTP             | Axios with a pre-configured client instance  |
| Styling          | Tailwind CSS (CDN)                            |
| External API     | YouTube Data API v3 (`/videos` endpoint)      |
| Tooling          | react-scripts, Jest, React Testing Library    |

---

## Skills demonstrated

- **API integration** — wrapping a third-party REST API in a reusable Axios instance ([src/supports/youtube.js](src/supports/youtube.js)) so query params like `part` and `key` are configured once and shared across the app.
- **Component composition** — clean separation between layout (`Header`, `Body`), input (`Form`), and presentation (`Results`, `Info`, `Tags`) so each piece is independently testable.
- **Async data flow** — `async/await` against the API, with state lifted to the `Body` container and passed down via props.
- **Responsive design** — flex-based two-column layout that collapses gracefully on smaller screens.
- **Pragmatic deployment** — preconfigured `gh-pages` build pipeline for static hosting on GitHub Pages.

---

## Architecture

```
src/
├── App.js                      # Top-level shell
├── components/
│   ├── Header.js               # Branded top bar
│   ├── Body.js                 # Stateful container — fetches + holds video data
│   ├── Form.js                 # Controlled input for the video ID
│   ├── Results.js              # Layout wrapper for the two metric cards
│   └── metrics/
│       ├── Info.js             # Channel / title / views card
│       └── Tags.js             # Tag list card
└── supports/
    └── youtube.js              # Pre-configured Axios client
```

Data flow:

```
User → Form → Body.handleSubmit → YouTube API
                    │
                    └─► setState → Results → { Info, Tags }
```

---

## Getting started

```bash
git clone <this-repo>
cd creator-analytics-dashboard
npm install
npm start
```

The app runs on [http://localhost:3000](http://localhost:3000).

### API key

The app calls the YouTube Data API v3 and needs a key. You can [get one from Google Cloud Console](https://console.cloud.google.com/apis/credentials) in a couple of minutes — enable the **YouTube Data API v3** for your project, then create an API key.

```bash
cp .env.example .env
# then edit .env and set REACT_APP_YOUTUBE_API_KEY=...
```

The Axios client at [src/supports/youtube.js](src/supports/youtube.js) reads `process.env.REACT_APP_YOUTUBE_API_KEY` at build time. `.env` is gitignored so the key never ends up in source control.

### Available scripts

| Command         | What it does                              |
| --------------- | ----------------------------------------- |
| `npm start`     | Dev server with hot reload                |
| `npm test`      | Run the Jest test suite in watch mode     |
| `npm run build` | Production bundle in `build/`             |
| `npm run deploy`| Build for GitHub Pages deployment         |

---

## Planned improvements

These are the things I'd tackle next if I were extending this for real production use:

- **Migrate class components to function components + hooks** (`useState`, `useEffect`) — the codebase predates the hooks-first ecosystem.
- **Add error and loading states** so an invalid video ID surfaces a friendly message instead of a console error.
- **Accept full URLs**, not just bare IDs, by parsing `?v=…` from the user's paste.
- **Cache results** per video ID to stay well inside the YouTube API's daily quota.
- **Add unit tests** around `Body`'s data flow with mocked Axios responses.
- **Bundle Tailwind via PostCSS** instead of the CDN script for proper purging in production.

---

## About the author

Built as a hands-on exercise in API integration and component design with React. Open to feedback — and to roles where I get to ship product-facing features end-to-end.
