
const cors = require("cors");
const express = require("express");
const db = require("./db");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// User Routes
const userRoutes = require("./routes/userRoutes");
app.use("/api/users", userRoutes);

// Temporary Debug Route
app.get("/debug-test", (req, res) => {
    console.log("DEBUG TEST ROUTE WORKING!");

    res.send("Server debug test is working!");
});

// Post Routes
const postRoutes = require("./routes/postRoutes");
app.use("/api/posts", postRoutes);

// Home Route
app.get("/", (req, res) => {
    res.send("BlogSpace Backend Server is Running!");
});

// Start Server
app.listen(PORT, async () => {
    console.log(`Server running on port ${PORT}`);

    try {
        const connection = await db.getConnection();
        console.log("MySQL Database Connected Successfully!");
        connection.release();
    } catch (error) {
        console.log("MySQL Connection Failed:", error.message);
    }
});
