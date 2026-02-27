import express from "express";
import multer from "multer";
import {
  addBlog,
  getAllBlogs,
  getBlogById,
  deleteBlogById,
  togglePublish,
  addComment,
  getBlogComments,
  generateContent,
} from "../controllers/blogController.js";

const router = express.Router();

/* ======================================
   MULTER CONFIG (Image Upload)
====================================== */
const upload = multer({
  dest: "uploads/",
});

/* ======================================
   COMMENT ROUTES (MUST BE FIRST)
   ⚠️ Important: keep before /:id route
====================================== */

// Add comment
router.post("/add-comment", addComment);

// Get comments for a blog
router.get("/comments/:id", getBlogComments);

/* ======================================
   BLOG ROUTES
====================================== */

// Add blog
router.post("/add", upload.single("image"), addBlog);

// Generate AI blog content
router.post("/generate-content", generateContent);

// Get all blogs (Published + Draft)
router.get("/", getAllBlogs);

// Toggle publish
router.patch("/toggle/:id", togglePublish);

// Delete blog
router.delete("/:id", deleteBlogById);

// Get single blog (⚠️ ALWAYS LAST)
router.get("/:id", getBlogById);

export default router;