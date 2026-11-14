<<<<<<< HEAD
# LinkLite – URL Shortener & Analytics API

LinkLite is a URL shortener backend built using Node.js, Express.js, and PostgreSQL. It allows users to create short links, redirect to original URLs, and track link visits through basic analytics.

## Features

- User registration and login
- Secure password hashing using bcrypt
- JWT-based authentication
- Create unique short URLs
- Redirect short URLs to original URLs
- View personal shortened URLs
- Track link clicks
- View individual URL analytics
- URL validation and error handling

## Tech Stack

- Node.js
- Express.js
- PostgreSQL
- JSON Web Tokens (JWT)
- bcrypt
- Postman

## Project Structure

```text
linklite/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   └── server.js
├── .env
├── .gitignore
├── package.json
└── README.md
```

## Installation

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Navigate into the project:

```bash
cd linklite
```

3. Install dependencies:

```bash
npm install
```

4. Create a PostgreSQL database named `linklite`.

5. Create a `.env` file:

```env
PORT=3000
DB_USER=your_postgres_user
DB_HOST=localhost
DB_NAME=linklite
DB_PASSWORD=your_postgres_password
DB_PORT=5432
JWT_SECRET=your_long_random_secret
```

6. Create the database tables (`users`, `urls`, and `clicks`) using the SQL schema.

7. Start the server:

```bash
npm start
```

The API runs at `http://localhost:3000`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login |
| POST | `/api/urls` | Create a short URL |
| GET | `/api/urls/my-urls` | View personal URLs |
| GET | `/api/urls/:id/analytics` | View URL analytics |
| GET | `/:code` | Redirect to original URL |

Protected endpoints require a JWT Bearer token.

## Testing

All API endpoints were tested using Postman.

## Future Improvements

- Frontend dashboard
- Advanced click analytics
- Custom short URL aliases
- Link expiration
- Deployment to a cloud platform

## Author

Developed as a backend development project to practice REST APIs, authentication, database management, and server-side development.
# linklite
=======
# LinkLite
>>>>>>> origin/main
