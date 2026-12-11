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

router.get("/", (req, res) => {

    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.max(1, Math.min(100, Number(req.query.limit) || 10));
    const offset = (page - 1) * limit;

    let completedFilter = null;
    if (req.query.completed === "true") completedFilter = 1;
    else if (req.query.completed === "false") completedFilter = 0;

    let sql = "SELECT * FROM todos WHERE user_id = ?";
    const params = [req.userId];

    if (completedFilter !== null) {
        sql += " AND completed = ?";
        params.push(completedFilter);
    }

    sql += " ORDER BY created_at DESC, id DESC LIMIT ? OFFSET ?";
    params.push(limit, offset);

    console.log("SQL Query:", sql, "Params:", params);

    const rows = db.prepare(sql).all(...params);

    let countSql = "SELECT COUNT(*) AS total FROM todos WHERE user_id = ?";
    const countParams = [req.userId];

    if (completedFilter !== null) {
        countSql += " AND completed = ?";
        countParams.push(completedFilter);
    }

    
    const countRow = db.prepare(countSql).get(...countParams);

    const { total } = countRow;

    return res.status(200).json({
        data: rows,
        pagination: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit)
        }
    });
});

router.get("/:id", (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return res.status(400).json({ error: "Invalid todo id" });
  }

  const todo = db
    .prepare("SELECT * FROM todos WHERE id = ? AND user_id = ?")
    .get(id, req.userId);

  if (!todo) {
    return res.status(404).json({ error: "Todo not found" });
  }

  return res.status(200).json({ todo });
});

export default router;