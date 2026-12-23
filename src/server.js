require("dotenv").config();

const express = require("express");
const pool = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const urlRoutes = require("./routes/urlRoutes");
const { redirectUrl } = require("./controllers/urlController");

const app = express();

app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS");

    if (req.method === "OPTIONS") {
        return res.sendStatus(204);
    }

    next();
});

app.use(express.json());
app.use("/api/urls", urlRoutes);
app.use("/api/auth", authRoutes);
app.get("/:code", redirectUrl);

app.get("/", (req, res) => {
    res.send("Welcome to LinkLite API!");
});

const PORT = process.env.PORT || 3000;

// Create the production schema if this is a fresh PostgreSQL database.
async function startServer() {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS users (
                id SERIAL PRIMARY KEY,
                name VARCHAR(100) NOT NULL,
                email VARCHAR(255) NOT NULL UNIQUE,
                password_hash TEXT NOT NULL,
                created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
            );

            CREATE TABLE IF NOT EXISTS urls (
                id SERIAL PRIMARY KEY,
                user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                original_url TEXT NOT NULL,
                short_code VARCHAR(32) NOT NULL UNIQUE,
                created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
            );

            CREATE TABLE IF NOT EXISTS clicks (
                id SERIAL PRIMARY KEY,
                url_id INTEGER NOT NULL REFERENCES urls(id) ON DELETE CASCADE,
                created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
            );

            CREATE INDEX IF NOT EXISTS idx_urls_user_id ON urls(user_id);
            CREATE INDEX IF NOT EXISTS idx_clicks_url_id ON clicks(url_id);
        `);

        const result = await pool.query("SELECT NOW()");
        console.log("Database connected and schema is ready.");
        console.log("Database time:", result.rows[0].now);

        app.listen(PORT, "0.0.0.0", () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Database initialization failed:", {
            name: error.name,
            message: error.message,
            code: error.code,
            detail: error.detail,
            hint: error.hint
        });
        process.exit(1);
    }
}

startServer();
