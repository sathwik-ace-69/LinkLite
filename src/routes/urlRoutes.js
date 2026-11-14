
const express = require("express");
const router = express.Router();

const {
    createShortUrl,
    getMyUrls,
    getUrlAnalytics
} = require("../controllers/urlController");


const authenticateToken = require("../middleware/authMiddleware");

router.post("/", authenticateToken, createShortUrl);
router.get("/my-urls", authenticateToken, getMyUrls);
router.get("/:id/analytics", authenticateToken, getUrlAnalytics);

module.exports = router;
