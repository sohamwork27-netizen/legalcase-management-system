# LexPortal – React frontend

React + Vite frontend for the Online Legal Case Management project. The UI uses Tailwind CSS utilities and a small shared `src/index.css` file for global and form styles. It is designed to run separately from the ASP.NET Core backend and call that backend through Axios.

## Pages mapped from the current ASP.NET Views/Home folder

| ASP.NET view | React page | URL |
|---|---|---|
| `Index.cshtml` | `src/pages/Index.jsx` | `/` |
| `home.cshtml` | `src/pages/Home.jsx` | `/home` |
| `dashboard.cshtml` | `src/pages/Dashboard.jsx` | `/dashboard` |
| `my-cases.cshtml` | `src/pages/MyCases.jsx` | `/my-cases` |
| `hearing-notes.cshtml` | `src/pages/HearingNotes.jsx` | `/hearing-notes` |
| `invoices.cshtml` | `src/pages/Invoices.jsx` | `/invoices` |
| `messages.cshtml` | `src/pages/Messages.jsx` | `/messages` |
| `Privacy.cshtml` | `src/pages/Privacy.jsx` | `/privacy` |

## Run locally

Use a terminal in the `legal-case-portal-react` directory:

```bash
npm install
cp .env.example .env
npm run dev
```

Open the Vite URL printed in the terminal (normally `http://localhost:5173`).

## Connect ASP.NET API

Edit `.env` and set `VITE_API_BASE_URL` to the API base URL from your ASP.NET application's `Properties/launchSettings.json` plus its API prefix, for example:

```env
VITE_API_BASE_URL=https://localhost:7001/api
```

The `7001` example is not guaranteed to be your backend's port. Check the actual HTTPS URL in Rider before changing it. If your ASP.NET backend uses cookie authentication, keep `withCredentials: true` in `src/services/api.js` and configure CORS to allow the exact Vite origin with credentials. Do not use `AllowAnyOrigin()` with credentialed requests.

API route assumptions currently used:

- `GET /cases`
- `GET /cases/{id}`
- `POST /cases`
- `PUT /cases/{id}`
- `DELETE /cases/{id}`
- `GET /hearings`
- `POST /hearings/notes`
- `GET /invoices`
- `GET /messages`

Change `src/services/caseService.js` and `src/services/portalService.js` to match your real controller routes and DTO property names. Pages use demo records when their GET request is unavailable so that the layout can be previewed before the backend is ready. Write operations are not treated as successful unless the API confirms them (except local preview-only updates where clearly indicated).

## Authentication pages

- `/sign-in` (also `/login`) – email and password sign-in form.
- `/sign-up` (also `/register`) – client/lawyer registration form.

The forms call the starter API routes `POST /auth/login` and `POST /auth/register` through `src/services/authService.js`. Confirm these route names and request DTO fields against your ASP.NET controllers before testing real authentication. The API client uses the configured `VITE_API_BASE_URL` and sends cookies (`withCredentials: true`) for cookie-based authentication. A token response named `token` or `accessToken` is stored as `lexportal_token`; adapt this to your backend's actual authentication design.


## Demo sign-out

- Use **Sign out** in the sidebar or visit `/logout`.
- The page clears the `lexportal_demo_user` key from local and session storage.
- Sign-in protected routes redirect to `/sign-in` after sign-out.
- This is frontend-only demo session handling, not production authentication.
