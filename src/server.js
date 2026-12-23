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

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running on port ${PORT}`);

    pool.query("SELECT NOW()")
        .then((result) => {
            console.log("Database connected successfully!");
            console.log("Database time:", result.rows[0].now);
        })
        .catch((error) => {
            console.error("Database connection failed:", {
                name: error.name,
                message: error.message,
                code: error.code,
                detail: error.detail,
                hint: error.hint
            });
        });
});
