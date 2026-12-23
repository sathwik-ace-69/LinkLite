
const pool = require("../config/db");
const crypto = require("crypto");

// Create short URL
const createShortUrl = async (req, res) => {
    try {
        const { original_url } = req.body;

        if (!original_url) {
            return res.status(400).json({
                message: "URL is required"
            });
        }

        let parsedUrl;

        try {
            parsedUrl = new URL(original_url);
        } catch {
            return res.status(400).json({
                message: "Invalid URL"
            });
        }

        if (!["http:", "https:"].includes(parsedUrl.protocol)) {
            return res.status(400).json({
                message: "Only HTTP and HTTPS URLs are allowed"
            });
        }

        const shortCode = crypto.randomBytes(4).toString("hex");

        const result = await pool.query(
            `INSERT INTO urls (user_id, original_url, short_code)
             VALUES ($1, $2, $3)
             RETURNING *`,
            [req.user.id, original_url, shortCode]
        );

        res.status(201).json({
            message: "Short URL created successfully",
            short_url: `${(process.env.PUBLIC_BASE_URL || "http://localhost:3000").replace(/\\/$/, "")}/${shortCode}`,
            data: result.rows[0]
        });

    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};

// Get user's URLs
const getMyUrls = async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT urls.*,
             (SELECT COUNT(*) FROM clicks
              WHERE clicks.url_id = urls.id) AS click_count
             FROM urls
             WHERE user_id = $1
             ORDER BY created_at DESC`,
            [req.user.id]
        );

        res.json(result.rows);

    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};

// Redirect short URL and track click
const redirectUrl = async (req, res) => {
    try {
        const { code } = req.params;

        const result = await pool.query(
            "SELECT * FROM urls WHERE short_code = $1",
            [code]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Short URL not found"
            });
        }

        const url = result.rows[0];

        await pool.query(
            "INSERT INTO clicks (url_id) VALUES ($1)",
            [url.id]
        );

        res.redirect(url.original_url);

    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};

const getUrlAnalytics = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            `SELECT urls.id, urls.original_url, urls.short_code,
             urls.created_at,
             COUNT(clicks.id) AS total_clicks
             FROM urls
             LEFT JOIN clicks ON urls.id = clicks.url_id
             WHERE urls.id = $1 AND urls.user_id = $2
             GROUP BY urls.id`,
            [id, req.user.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "URL not found"
            });
        }

        res.json({
            message: "Analytics fetched successfully",
            analytics: result.rows[0]
        });

    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};

module.exports = {
    createShortUrl,
    getMyUrls,
    redirectUrl,
    getUrlAnalytics
};