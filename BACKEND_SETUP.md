# Backend API, Lead Delivery & Admin Security Setup

To activate real server-backed form submissions, email/webhook notifications, `HttpOnly` cookie Admin sessions, and shared website content persistence across all visitors:

1. Create a `.env` file from `.env.example`:
   - `VITE_API_BASE_URL=http://localhost:4000` (or your production API domain, e.g. `https://api.eaglegroupsindia.com`)
   - `ADMIN_INITIAL_USER=eagleadmin`
   - `ADMIN_INITIAL_PASS=<your-strong-password-min-8-chars>`
   - `SESSION_SECRET=<random-32+-char-secret>`
   - `CORS_ORIGIN=http://localhost:5173` (or your production website URL)
   - `INQUIRY_WEBHOOK_URL=` (optional webhook URL such as Make/Zapier/SMTP relay to email `lingam@eaglegroupsindia.com`)

2. Start the zero-dependency Node.js backend (`server/index.mjs`):
   ```bash
   ADMIN_INITIAL_PASS="YourStrongPass!26" SESSION_SECRET="your-random-secret" node server/index.mjs
   ```

3. Security Architecture:
   - Passwords are hashed server-side using `crypto.scryptSync` with 16-byte random salts (`server/data/db.json`) and timing-safe comparison (`crypto.timingSafeEqual`).
   - Authentication issues HMAC-SHA256 signed `HttpOnly; SameSite=Lax` session cookies with 5-attempt rate-limiting/lockout.
   - Admin endpoints (`PUT /api/admin/content`, `GET/DELETE /api/admin/inquiries`, `POST /api/admin/credentials`) enforce valid session cookies and role-based access control (`owner` / `editor`).
   - Swap `readDb` / `writeDb` in `server/index.mjs` with PostgreSQL or SQLite when scaling horizontally.
