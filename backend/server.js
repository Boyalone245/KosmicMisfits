const express = require("express");
const cors = require("cors");

const app = express();

const allowedOrigins = [
    "http://127.0.0.1:5500",
    "https://kosmicmisfits.com",
    "https://www.kosmicmisfits.com"
];

app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    }
}));

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Backend is running!");
});

app.get("/api/test", (req, res) => {
    res.json({
        message: "API connection successful",
        status: "working"
    });
});

app.get("/api/leaderboard", async (req, res) => {
    try {
        const response = await fetch(
            "https://centered-fjord-t3k7.here.now/.herenow/data/scores?limit=100"
        );

        if (!response.ok) {
            return res.status(response.status).json({
                error: "First leaderboard request failed"
            });
        }

        const leaderboard = await response.json();

        res.json(leaderboard);

    } catch (error) {
        console.error("First Leaderboard Error:", error);

        res.status(500).json({
            error: "Failed to retrieve first leaderboard"
        });
    }
});

app.get("/api/leaderboard-2", async (req, res) => {
    try {
        const response = await fetch(
            "https://patient-finch-bza4.here.now/.herenow/data/scores?limit=100"
        );

        if (!response.ok) {
            return res.status(response.status).json({
                error: "Second leaderboard request failed"
            });
        }

        const leaderboard = await response.json();

        res.json(leaderboard);

    } catch (error) {
        console.error("Second Leaderboard Error:", error);

        res.status(500).json({
            error: "Failed to retrieve second leaderboard"
        });
    }
});

app.get("/api/leaderboard-3", async (req, res) => {
    try {
        const response = await fetch(
            "https://pastel-fjord-k9k4.here.now/.herenow/data/scores?limit=100"
        );

        console.log("Cosmic Stack Status:", response.status);

        if (!response.ok) {
            return res.status(response.status).json({
                error: "Cosmic Stack leaderboard request failed"
            });
        }

        const leaderboard = await response.json();

        console.log("Cosmic Stack Data Retrieved");

        res.json(leaderboard);

    } catch (error) {
        console.error("Cosmic Stack Leaderboard Error:", error);

        res.status(500).json({
            error: "Failed to retrieve Cosmic Stack leaderboard",
            details: error.message
        });
    }
});

app.get("/api/leaderboard-4", async (req, res) => {
    try {
        const response = await fetch(
            "https://fern-slate-j5hq.here.now/.herenow/data/scores?limit=100"
        );

        if (!response.ok) {
            return res.status(response.status).json({
                error: "Avalanche leaderboard request failed"
            });
        }

        const leaderboard = await response.json();

        console.log("Avalanche Leaderboard Data Retrieved");

        res.json(leaderboard);

    } catch (error) {
        console.error("Avalanche Leaderboard Error:", error);

        res.status(500).json({
            error: "Failed to retrieve Avalanche leaderboard",
            details: error.message
        });
    }
});
app.get("/api/leaderboard-5", async (req, res) => {
    try {
        const response = await fetch(
            "https://zingy-koan-628z.here.now/.herenow/data/scores?limit=100"
        );
        if (!response.ok){
            return res.status(response.status).json({
                error:"failed to fetch leaderboard "
            });
        }
        const leaderboard = await response.json();
        console.log("Leaderboard 5 Data Retrieved");
        res.json(leaderboard);
    } catch (error){
        console.log("fifth Leaderboard Error:", error);
        res.status(500).json({
            error: "Failed to retrieve fifth leaderboard",
            details: error.message
        });
    }
})
module.exports = app;


if (!process.env.VERCEL) {
    app.listen(3000, () => {
        console.log("Server running on port 3000");
    });
}