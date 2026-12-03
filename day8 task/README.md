# User Management Backend

Beginner-friendly Node.js + Express + MongoDB authentication project.

## Features

- User registration
- Password hashing with bcryptjs
- MongoDB storage using Mongoose
- Login with email and password
- JWT authentication
- JWT stored in an HttpOnly cookie
- Protected user routes
- Logged-in user identification
- Role-based access control (`user` and `admin`)
- Logout by clearing the cookie
- Helmet, CORS and dotenv configuration

## 1. Requirements

Install Node.js and MongoDB Community Server, or use a MongoDB Atlas connection string.

## 2. Install packages

Open a terminal in this folder:

```bash
npm install
```

## 3. Create your environment file

Copy `.env.example` and rename the copy to `.env`.

Keep the values suitable for your computer. For local MongoDB:

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/usermanagement
JWT_SECRET=replace_this_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Do not upload `.env` to GitHub.

## 4. Start the server

Make sure your local MongoDB server is running, then:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## 5. Test in Postman

Base URL: `http://localhost:3000`

| Method | URL | Body |
|---|---|---|
| POST | `/api/auth/register` | `{"name":"Libisha","age":19,"email":"libisha@example.com","password":"123456"}` |
| POST | `/api/auth/login` | `{"email":"libisha@example.com","password":"123456"}` |
| GET | `/api/users/profile` | No body |
| GET | `/api/users/dashboard` | No body |
| GET | `/api/admin/dashboard` | No body |
| POST | `/api/auth/logout` | No body |

For POST requests with JSON, select **Body > raw > JSON** in Postman.

Log in first. Postman should save and send the `token` cookie for localhost automatically. Use the same Postman cookie jar for protected routes and logout.

Expected access:
- A logged-in `user` can access `/api/users/profile` and `/api/users/dashboard`.
- A logged-in `user` cannot access `/api/admin/dashboard` (403 Forbidden).
- An `admin` can access the admin dashboard.

## 6. Make a user an admin for testing

New registrations always receive the `user` role. Do not allow users to choose their own role during registration.

Using MongoDB Compass, open the `usermanagement` database, then `users`, find your test user and change `role` from `user` to `admin`.

Or run in mongosh:

```javascript
use usermanagement

db.users.updateOne(
  { email: "libisha@example.com" },
  { $set: { role: "admin" } }
)
```

Log in again after changing the role, then test `/api/admin/dashboard`.

## Notes

- Passwords are hashed before being saved. The original password is never stored.
- The password is excluded from the user object returned by the protected profile route.
- `HttpOnly` prevents browser JavaScript from reading the cookie.
- For production, use HTTPS, a strong random JWT secret, carefully configured cookie settings, input validation and CSRF protection.
- If your frontend runs on a different origin, configure `CLIENT_URL` to match it. Cross-site cookie setups need compatible `SameSite=None; Secure` settings and CSRF protection.
