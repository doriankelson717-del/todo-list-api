import { Router } from "express";
import db from "../db.js";

const router = Router();

router.post("/", (req, res) => {
    console.log("req.userId:", req.userId);
    const { title } = req.body ?? {};

    if (typeof title !== "string" || title.trim().length === 0) {
        return res.status(400).json({ error: "title is required" });
    }

    if (title.trim().length > 255) {
        return res.status(400).json({ error: "title must be at most 255 characters" });
    }

    const cleanTitle = title.trim();

    const result = db
        .prepare("INSERT INTO todos (user_id, title) VALUES (?, ?)")
        .run(req.userId, cleanTitle);

    const todo = db
        .prepare("SELECT * FROM todos WHERE id = ?")
        .get(result.lastInsertRowid);

    res.status(201).json({ todo });
});

export default router;