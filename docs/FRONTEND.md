# NoteMind web frontend

**Status — Local prototype.** The dashboard includes recent notes, folders, search (Ctrl K), starred notes and a plain text editor. Notes and folders use browser storage under `notemind.demo.v1`. The profile, flashcard count and quiz count are sample data. No requests go to Spring Boot.

**Next step —** Check the desktop sidebar and narrow-screen drawer, create a folder and note, then reload and search for the note. Check that starring it adds it to Starred. Continue with the full editor and study panel.

## Run locally

From the repository root with Node.js and npm installed, run

```sh
cd frontend
npm install
npm run dev
```

Open the URL printed by Vite. Run `npm run build` to type-check and build the app. Open `dist/NoteMind.html` directly for a standalone preview. Browser storage may differ between a file preview and the development server. Build output and dependencies are ignored by Git.

## Design and scope

- Start with grayscale, readable typography, thin borders and clear keyboard focus. Use text or icons alongside visual state changes.
- On desktop, place navigation on the left, the note editor in the center and a collapsible study panel on the right. On mobile, give the editor the full width and open study tools on demand.
- Keep web dependencies and configuration in `frontend/`. Leave the backend source, Gradle build and application configuration unchanged.
- The prototype uses React, TypeScript, Vite, Lucide React and plain CSS. Tailwind and shadcn/ui are deferred.

## Implementation checklist

Mark an item complete after verifying the behavior. Record whether verification used mock data or the live backend.

- [ ] Build the workspace shell and dashboard. Verify navigation on desktop and mobile.
- [ ] Add notes and folders. Verify search, selection, editing and empty states.
- [ ] Add summary, flashcard and quiz tabs. Verify loading, results and recovery from failed requests.
- [ ] Connect sign-up, login, token refresh and logout. Verify that expired sessions return the user to login.
- [ ] Connect the workspace to the API. Verify note creation and editing with and without an image, then test each study tool against a saved note.
- [ ] Check keyboard navigation, responsive layouts and the production build.

## API integration

Use the [frontend API guide](NoteMind-Frontend-API.md) for endpoint paths, authentication, request formats and response examples. Check the current controllers and DTOs if the guide and live behavior differ.

Keep mock data and live requests behind the same service functions so components can use either source. The local backend base URL is `http://localhost:8080/api/v1`. Plan to proxy `/api/v1` through Vite during development. Keep AI provider keys on the server.

## Development log

Update this file in the same change as each frontend milestone. Keep the status, next step and setup instructions current. Add the newest entry first, with the change, checks performed and any outstanding issues. Follow the [contribution guide](CONTRIBUTING.md) when preparing a pull request.

### 2026-12-27

Built the workspace shell, responsive navigation, dashboard, local search, editor and folder creation. TypeScript, the Vite production build, standalone script syntax and static React rendering with populated and empty data passed. Live browser testing remains open because the local preview timed out and the automated browser blocked file URLs. The npm registry was unreachable, so verification used locally available packages. A clean install and lockfile are still pending.
