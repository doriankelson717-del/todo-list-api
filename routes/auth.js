import { Router } from "express";
import bcrypt from "bcryptjs";
import db from "../db.js";
import jwt from "jsonwebtoken";

const router = Router();

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

router.post("/register", async (req, res) => {
  const { email, password } = req.body ?? {};

  // 1. Validate
  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({ error: "email and password are required" });
  }

  const normalizedEmail = email.trim().toLowerCase();

  if (!EMAIL_REGEX.test(normalizedEmail)) {
    return res.status(400).json({ error: "Invalid email address" });
  }

  if (password.length < 8) {
    return res.status(400).json({ error: "Password must be at least 8 characters" });
  }

  // 2. Check for existing user
  const existing = db
    .prepare("SELECT id FROM users WHERE email = ?")
    .get(normalizedEmail);

  if (existing) {
    return res.status(409).json({ error: "Email already registered" });
  }

  const passwordHash = await bcrypt.hash(password, 10);

  // 4. Insert
  try {
    const result = db
      .prepare("INSERT INTO users (email, password_hash) VALUES (?, ?)")
      .run(normalizedEmail, passwordHash);

    return res.status(201).json({
      id: result.lastInsertRowid,
      email: normalizedEmail,
    });
  } catch (err) {
    if (err.code === "SQLITE_CONSTRAINT_UNIQUE") {
      return res.status(409).json({ error: "Email already registered" });
    }
    throw err;
  }
});

router.post("/login", async (req, res) => {
    const {email, password } = req.body ?? {};

    if (typeof email !== "string" || typeof password !== "string") {
        return res.status(400).json({
            error: "email and password are required"
        });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const user = db
    .prepare("SELECT id, email, password_hash FROM users WHERE email = ?")
    .get(normalizedEmail);

    if(!user) {
        return res.status(401).json({
            error: "Invalid credentials"
        });
    }

    const passwordMatches = await bcrypt.compare(password, user.password_hash);
    if(!passwordMatches) {
        return res.status(401).json({
            error: "Invalid credentails"
        });
    }

    const token = jwt.sign(
        {userid: user.id},
        process.env.JWT_SECRET,
        {expiresIn: "7d"}
    );

    return res.status(200).json({
        token
    })
})


export default router;