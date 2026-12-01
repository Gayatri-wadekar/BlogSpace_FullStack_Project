
const express = require("express");
const router = express.Router();
const db = require("../db");

console.log("Post Routes Loaded Successfully!");


// 1. CREATE BLOG API
router.post("/create", async (req, res) => {
    try {
        const {
            user_id,
            title,
            excerpt,
            category,
            content
        } = req.body;

        if (!user_id || !title || !content) {
            return res.status(400).json({
                message: "User ID, title and content are required"
            });
        }

        // Check whether user exists
        const [users] = await db.execute(
            "SELECT id FROM users WHERE id = ?",
            [user_id]
        );

        if (users.length === 0) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // Insert blog into database
        const sql = `
            INSERT INTO posts
            (user_id, title, excerpt, category, content)
            VALUES (?, ?, ?, ?, ?)
        `;

        await db.execute(sql, [
            user_id,
            title,
            excerpt || "",
            category || "",
            content
        ]);

        res.status(201).json({
            message: "Blog created successfully!"
        });

    } catch (error) {
        console.error("Create Blog Error:", error);

        res.status(500).json({
            message: "Blog creation failed"
        });
    }
});


// 2. GET ALL BLOGS API WITH AUTHOR NAME
router.get("/", async (req, res) => {
    try {
        const [posts] = await db.execute(
            `SELECT
                posts.*,
                users.name AS author
             FROM posts
             LEFT JOIN users
             ON posts.user_id = users.id
             ORDER BY posts.id DESC`
        );

        res.status(200).json({
            message: "Blogs fetched successfully!",
            posts: posts
        });

    } catch (error) {
        console.error("Get Blogs Error:", error);

        res.status(500).json({
            message: "Failed to fetch blogs"
        });
    }
});


// 3. UPDATE BLOG API
router.put("/update/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const {
            user_id,
            title,
            excerpt,
            category,
            content
        } = req.body;

        if (!user_id || !title || !content) {
            return res.status(400).json({
                message: "User ID, title and content are required"
            });
        }

        const [result] = await db.execute(
            `UPDATE posts
             SET title = ?, excerpt = ?, category = ?, content = ?
             WHERE id = ? AND user_id = ?`,
            [
                title,
                excerpt || "",
                category || "",
                content,
                id,
                user_id
            ]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Blog not found or you are not authorized to update it"
            });
        }

        res.status(200).json({
            message: "Blog updated successfully!"
        });

    } catch (error) {
        console.error("Update Blog Error:", error);

        res.status(500).json({
            message: "Blog update failed"
        });
    }
});


// 4. DELETE BLOG API
router.delete("/delete/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { user_id } = req.body;

        if (!user_id) {
            return res.status(400).json({
                message: "User ID is required"
            });
        }

        const [result] = await db.execute(
            "DELETE FROM posts WHERE id = ? AND user_id = ?",
            [id, user_id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Blog not found or you are not authorized to delete it"
            });
        }

        res.status(200).json({
            message: "Blog deleted successfully!"
        });

    } catch (error) {
        console.error("Delete Blog Error:", error);

        res.status(500).json({
            message: "Blog deletion failed"
        });
    }
});


// CHECK REGISTERED ROUTES
console.log(
    "Registered Post Routes:",
    router.stack
        .filter(layer => layer.route)
        .map(layer => ({
            path: layer.route.path,
            methods: layer.route.methods
        }))
);


module.exports = router;
