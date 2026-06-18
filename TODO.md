# TODO

## CORS fix for login/signup
- [x] Update `server/server.js` to use dynamic CORS origin function (reflects request origin if allowed).
- [x] Add global `app.options('*', cors(...))` handler to ensure preflight responses include CORS headers.
- [x] Add/verify `allowedHeaders` and `methods` in CORS config include Authorization + Content-Type.
- [x] Restart backend server and test `/api/auth/login` and `/api/auth/register` from `http://localhost:5173`.



