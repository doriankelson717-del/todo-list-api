import jwt from "jsonwebtoken";

export default function requireAuth(req, res, next) {
    console.log("requireAuth ran. auth header:", req.headers.authorization ? "present" : "missing");
    const header = req.headers.authorization;

    if (!header || !header.startsWith("Bearer ")) {
        return res.status(401).json({ error: "Missing or invalid Authorization header" });
    }

    const token = header.split(" ")[1]; // Extract token after "Bearer "

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        console.log("JWT verified. Payload:", payload);
        req.userId = payload.userId;
        next();
    } catch (err) {
        console.error("JWT verification failed:", err.message);
        return res.status(401).json({ error: "Invalid or expired token" });
    }
}