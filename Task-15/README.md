# Task 15 - Rajveer Singh's React Router Portfolio

A personal portfolio website for Rajveer Singh, a B.Tech CSE student at GLA University, Mathura. It demonstrates client-side routing between Home, About, and Blog pages.

## Run in VS Code

1. Extract the ZIP.
2. Open the `Task-15` folder in VS Code.
3. Open a terminal in this folder and run:

```bash
npm install
npm run dev
```

4. Open the local URL shown by Vite (usually http://localhost:5173).

## Routes

- `/` - Home page with a personal introduction.
- `/about` - About page with education, current skills and interests.
- `/blog` - Learning notes about Java/DSA, frontend development and projects.

## React Router concepts used

- `BrowserRouter` enables routing for the app.
- `Routes` groups the route definitions.
- `Route` maps each URL path to a page component.
- `NavLink` navigates between pages and applies an active style.
- `Link` navigates between pages from inside a component.
- The `*` route displays a 404 page for unknown paths.
