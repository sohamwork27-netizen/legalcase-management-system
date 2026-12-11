LEXPORTAL REACT FRONTEND - FIXED PACKAGE

This is a complete Vite + React project, not just an authentication patch.
It includes the existing LexPortal pages, sign-in/sign-up pages, Tailwind setup,
and a hardcoded DEMO sign-in.

DEMO SIGN-IN
Email: admin@lexportal.com
Password: LexPortal@123

RUN ON macOS
1. Extract this ZIP. It creates a folder named lexportal-react-fixed.
2. Open Terminal and run:
   cd ~/Downloads/lexportal-react-fixed
   npm install
   npm run dev
3. Open the local URL Vite prints (normally http://localhost:5173).
4. Open http://localhost:5173/sign-in to test the demo login.

IMPORTANT
Run npm commands from the folder that contains package.json.
The smaller lexportal-hardcoded-login-update.zip is only a replacement
SignIn.jsx patch; it is not a standalone React project and does not contain
package.json. Do not run npm run dev from the extracted patch folder.

DEMO AUTHENTICATION ONLY
The sign-in checks credentials in the frontend and redirects to /dashboard.
It does not authenticate against ASP.NET and is not suitable for production.
