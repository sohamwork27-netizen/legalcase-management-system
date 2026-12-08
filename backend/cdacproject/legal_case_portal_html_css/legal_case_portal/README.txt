LEGAL CASE PORTAL - STATIC HTML/CSS STARTER

Files:
- shared.html / shared.css / shared.js: reusable sidebar and common design.
- home.html / home.css / home.js: Find a lawyer page (matches the supplied screenshot).
- dashboard.html / dashboard.css / dashboard.js
- my-cases.html / my-cases.css / my-cases.js
- hearing-notes.html / hearing-notes.css / hearing-notes.js
- invoices.html / invoices.css / invoices.js
- messages.html / messages.css / messages.js

HOW TO RUN:
1. Keep all files in the same folder.
2. Open the folder in VS Code.
3. Run with the VS Code Live Server extension (recommended), or any local static HTTP server.
4. Open home.html or dashboard.html.

The shared sidebar is loaded from shared.html using fetch(), so opening pages directly with file:// may block it.
The cards and records are sample frontend data. Search, compare, select, and message interactions are demo-only.
Connect these pages to your ASP.NET Core APIs to use real data.
