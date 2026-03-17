# Node.js + MySQL Event Registration Lab

## Deliverables Included
- Registration page: `public/index.html`
- Admin search page: `public/admin.html`
- Backend server: `server.js`
- Database schema: `sql/schema.sql`

## Setup
1. Create MySQL schema using `sql/schema.sql`.
2. Update DB credentials in environment variables (or use defaults in `server.js`).
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start server:
   ```bash
   npm start
   ```
5. Open:
   - `http://localhost:3000/` for registration
   - `http://localhost:3000/admin.html` for admin search

## Lab Requirements Covered
- Event registration form with required fields.
- Event options: Coding Challenge, Debugging Contest, Web Design, Quiz Competition, Paper Presentation.
- Max 3 events validation on client and server.
- Data stored in MySQL table `registrations`.
- Confirmation shown after successful registration.
- Admin search by register number.
- Not-found message for invalid register number.
- Duplicate registration prevented via primary key (`regno`) with explicit error message.

## Screenshot Checklist (for submission)
- Successful registration output.
- Duplicate registration error.
- Admin search success output.
- Admin search not-found output.
