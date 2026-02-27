import express from "express";
import { generateAI } from "../controllers/geminiController.js";
import auth from "../middleware/auth.js"; // optional

const router = express.Router();

// POST /api/blog/generate
router.post("/", auth, generateAI); // remove `auth` if public

export default router;
