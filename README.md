# CyberLab Nexus

CyberLab Nexus is a small React + TypeScript web app for exploring a few web-security ideas in a local demo. It has a dashboard, a student-record search, a feedback form, a selectable security mode, and a local activity log.

This is a learning demo, not a real security testing platform. There is no backend, real database, real login system, or network scanner.

## What currently works

| Area | What it does |
| --- | --- |
| Dashboard | Shows the available demo modules and example activity. |
| Authentication | Shows a login form UI. It does not check credentials or create a session. |
| Data management | Searches a small in-memory list of fictional students. The LOW mode recognises a couple of SQLi-like strings to demonstrate an unsafe outcome. |
| Content / XSS | Lets you add feedback comments. LOW mode inserts text as HTML; HIGH and MEDIUM modes render it as text. |
| Admin / logs | Displays events recorded in the browser's local storage. |

The sidebar contains a number of example links. At the moment, some of them share the same module screen; they are navigation examples, not separate finished features.

## Requirements

- Node.js 18 or newer
- npm

No Gemini API key is needed for the current source code.

## Run it on your computer

1. Download or clone this repository.
2. Open the project folder in a terminal.
3. Install packages:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed by Vite. This project is configured to use port `3000` by default.

To create a production build:

```bash
npm run build
```

To preview the build locally:

```bash
npm run preview
```

## Try the demo

### 1. Student search

- Open **Data Management → Student Records**.
- Leave the security selector at LOW.
- Search for `' OR 1=1` to trigger the demo's SQLi-like branch and show all sample records.
- Change the security selector to HIGH and repeat. The input is handled differently.

This is a front-end simulation: it does not send SQL to a database. The code checks for specific strings in JavaScript.

### 2. Feedback / XSS demonstration

- Open **Content & XSS → Feedback Portal**.
- Use a harmless HTML example such as `<b>Hello</b>` to see the rendering difference.
- LOW mode interprets supplied HTML. MEDIUM and HIGH display it as text.

**Safety note:** LOW mode uses `dangerouslySetInnerHTML`. Do not paste untrusted or copied payloads into it. Because this demo runs in your browser, active HTML/JavaScript can affect the page. Use only harmless examples and keep the app local.

### 3. Activity logs

- Open **Administrative Control → System Logs**.
- Trigger a demo event in the data or feedback page.
- Return to the logs page and press **Refresh Logs**.

Logs are stored in your browser's local storage. They are not sent to a server.

## Project structure

```text
.
├── components/
│   └── Layout.tsx          # Sidebar and shared page layout
├── pages/
│   ├── Dashboard.tsx       # Home screen
│   ├── DataModule.tsx      # Sample student search demo
│   ├── ContentModule.tsx   # Feedback and HTML rendering demo
│   └── AdminModule.tsx     # Local activity log
├── services/
│   └── loggerService.ts    # Browser local-storage logger
├── App.tsx                 # Routes and security mode state
├── constants.tsx           # Demo data and navigation labels
├── types.ts                # TypeScript types
├── index.tsx               # React entry point
├── index.html
├── package.json
└── vite.config.ts
```

## How the security selector works

The selector is held in React state in `App.tsx` and passed to the data and content modules.

- **LOW:** enables the deliberately unsafe demo behavior.
- **MEDIUM:** currently uses the same safe text-rendering path as HIGH in the feedback demo; the data search also uses the filtered matching path.
- **HIGH:** uses the safe text-rendering path and strips a few special characters from the demo search input.

These modes are teaching switches only. They are not real security boundaries.

## Current limitations

- Authentication is only a UI mock. The form does not log in.
- There is no API server or persistent database.
- The SQL injection example is simulated with string checks, not a SQL query.
- The XSS demonstration is intentionally unsafe in LOW mode. Keep it local and use harmless test strings.
- Activity logs are local to the browser and can be cleared with browser storage.
- Some sidebar destinations are placeholders or open a shared module view.
- Tailwind CSS and Font Awesome are loaded from CDNs, so an internet connection is needed for those styles/icons.

## Ideas for later

- Add a backend with a small local database.
- Make each module link open its own page.
- Add tests for the search and rendering behavior.
- Add a safe, clearly isolated training mode for security demonstrations.
- Add a proper login flow only if a backend is introduced.

## License

No license file is included yet. Do not assume the project is open for reuse until a license is added.


---

## Screenshots

Screenshots are not included in this repository yet. Add a few screenshots here after running the project locally.
