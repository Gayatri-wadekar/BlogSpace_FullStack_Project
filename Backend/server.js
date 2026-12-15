
require("dotenv").config();

const cors = require("cors");
const express = require("express");
const db = require("./db");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// User Routes
const userRoutes = require("./routes/userRoutes");
app.use("/api/users", userRoutes);

// Post Routes
const postRoutes = require("./routes/postRoutes");

app.use("/api/posts", (req, res, next) => {
    console.log("POSTS REQUEST RECEIVED:", req.method, req.url);
    next();
});

app.use("/api/posts", postRoutes);

app.get("/test", (req, res) => {
    res.json({ message: "New server code is working!" });
});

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
    console.log("MySQL Connection Failed:");
    console.error(error);
    console.log("Error Code:", error.code);
    console.log("Error Message:", error.message);
}
});
