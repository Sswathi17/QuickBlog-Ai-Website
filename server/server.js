import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import connectDB from "./configs/db.js";
import adminRouter from "./routes/adminRoutes.js";
import blogRouter from "./routes/blogRoutes.js";
import geminiRouter from "./routes/geminiRoutes.js";

const app = express();

/* -------------------- Middleware -------------------- */
// Allow frontend to access backend (allow both 5173 and 5174, or use dynamic origin)
app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests from localhost on any port for development
      if (!origin || origin.includes('localhost') || origin.includes('127.0.0.1')) {
        callback(null, true);
      } else {
        callback(new Error('CORS not allowed'));
      }
    },
    credentials: true,
  })
);

// Parse JSON and URL-encoded bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* -------------------- Routes -------------------- */
app.get("/", (req, res) => {
  res.send("API is Working 🚀");
});

app.use("/api/admin", adminRouter);
app.use("/api/blog", blogRouter);        // Blog CRUD routes
app.use("/api/blog/generate", geminiRouter); // Gemini AI route

/* -------------------- Server & DB -------------------- */
const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`✅ Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ Failed to connect to database", error);
    process.exit(1);
  }
};

startServer();

export default app;
