
const express = require("express");
const pool = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const urlRoutes = require("./routes/urlRoutes");
const { redirectUrl } = require("./controllers/urlController");
require("dotenv").config();
const app = express();


app.use(express.json());
app.use("/api/urls", urlRoutes);
app.get("/:code", redirectUrl);

app.get("/", (req, res) => {
    res.send("Welcome to LinkLite API!");
});


app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT,"0.0.0.0", () => {
    console.log(`Server is running on port ${PORT}`);
    
    pool.query("SELECT NOW()", (err, result) => {
    if (err) {
        console.log("Database connection failed:", err.message);
    } else {
        console.log("Database connected successfully!");
        console.log(result.rows[0]);
    }
});
});
