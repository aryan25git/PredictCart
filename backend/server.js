
require("dotenv").config();

const express = require("express");
let dbConnected = false;

app.use(async (req, res, next) => {
    try {
        if (!dbConnected) {
            await connectDB();
            dbConnected = true;
        }
        next();
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Database connection failed"
        });
    }
});
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const connectDB = require("./database");
connectDB();
const searchHistory = require("./searchHistory");
const understandIntent = require("./ai");
const searchProducts = require("./searchEngine");
const validateQuery = require("./validation");

const app = express();

// Security middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    message: {
        success: false,
        message: "Too many requests. Please try again later."
    }
});

app.use(limiter);

// Search API
app.post("/api/search", validateQuery, async (req, res) => {
    try {
        const query = req.body.query;
        const previousIntent = req.body.previousIntent || null;

        if (typeof query !== "string" || query.trim().length === 0) {
            return res.status(400).json({
                success: false,
                message: "Query must be a valid non-empty string"
            });
        }

        const intent = await understandIntent(query, previousIntent);
        const results = searchProducts(intent);

        searchHistory.addSearch(query, intent, results.length);

        res.json({
            success: true,
            intent,
            products: results
        });

    } catch (error) {
        console.error("Search error:", error);

        res.status(500).json({
            success: false,
            message: "Search failed"
        });
    }
});

// Search history API
app.get("/api/history", (req, res) => {
    res.json(searchHistory.getHistory());
});

// Clear search history API
app.delete("/api/history", (req, res) => {
    res.json(searchHistory.clearHistory());
});

// Health check
app.get("/", (req, res) => {
    res.send("PredictCart AI Backend is running!");
});

// Global error handler
app.use((err, req, res, next) => {
    console.error("Global error:", err);

    res.status(500).json({
        success: false,
        message: "Internal server error"
    });
});

// Start server after database connection
module.exports = app;
