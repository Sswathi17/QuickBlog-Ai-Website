import fs from "fs";
import Blog from "../models/Blog.js";
import Comment from "../models/Comment.js";
import imagekit from "../configs/imageKit.js";
import main from "../configs/gemini.js";

/* =========================================================
   ADD BLOG
========================================================= */
export const addBlog = async (req, res) => {
  try {
    if (!req.body.blog) {
      return res.status(400).json({
        success: false,
        message: "Blog data missing",
      });
    }

    const { title, subTitle, description, category, isPublished } =
      JSON.parse(req.body.blog);

    if (!title || !description || !category) {
      return res.status(400).json({
        success: false,
        message: "Title, Description and Category are required",
      });
    }

    let imageUrl = "";

    /* ---------- IMAGE UPLOAD (Optional Safe) ---------- */
    if (req.file) {
      const fileBuffer = fs.readFileSync(req.file.path);

      const response = await imagekit.upload({
        file: fileBuffer,
        fileName: req.file.originalname,
        folder: "/blogs",
      });

      imageUrl = imagekit.url({
        path: response.filePath,
        transformation: [
          { quality: "auto" },
          { format: "webp" },
          { width: "1280" },
        ],
      });

      // delete temp file
      fs.unlinkSync(req.file.path);
    }

    /* ---------- CREATE BLOG ---------- */
    const blog = await Blog.create({
      title,
      subTitle,
      description,
      category,
      image: imageUrl,
      isPublished: isPublished ?? false,
    });

    res.status(201).json({
      success: true,
      message: "Blog added successfully",
      blog,
    });
  } catch (error) {
    console.error("Add Blog Error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* =========================================================
   GET ALL BLOGS
========================================================= */
export const getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find({})
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      total: blogs.length,
      blogs,
    });
  } catch (error) {
    console.error("Get All Blogs Error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* =========================================================
   GET BLOG BY ID
========================================================= */
export const getBlogById = async (req, res) => {
  try {
    const { id } = req.params;

    const blog = await Blog.findById(id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    res.json({
      success: true,
      blog,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* =========================================================
   DELETE BLOG
========================================================= */
export const deleteBlogById = async (req, res) => {
  try {
    const { id } = req.params;

    const blog = await Blog.findById(id);
    if (!blog) {
      return res.json({ success: false, message: "Blog not found" });
    }

    await Blog.findByIdAndDelete(id);
    await Comment.deleteMany({ blog: id });

    res.json({
      success: true,
      message: "Blog deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* =========================================================
   TOGGLE PUBLISH
========================================================= */
export const togglePublish = async (req, res) => {
  try {
    const { id } = req.params;

    const blog = await Blog.findById(id);
    if (!blog) {
      return res.json({ success: false, message: "Blog not found" });
    }

    blog.isPublished = !blog.isPublished;
    await blog.save();

    res.json({
      success: true,
      message: "Publish status updated",
      isPublished: blog.isPublished,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* =========================================================
   ADD COMMENT
========================================================= */
export const addComment = async (req, res) => {
  try {
    const { blog, name, content } = req.body;

    if (!blog || !name || !content) {
      return res.status(400).json({
        success: false,
        message: "All fields required",
      });
    }

    const comment = await Comment.create({
      blog,
      name: name.trim(),
      content: content.trim(),
      isApproved: true, // auto approve
    });

    res.status(201).json({
      success: true,
      message: "Comment added successfully",
      comment,
    });
  } catch (error) {
    console.error("Add Comment Error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* =========================================================
   GET BLOG COMMENTS
========================================================= */
export const getBlogComments = async (req, res) => {
  try {
    const { id } = req.params;

    const comments = await Comment.find({
      blog: id,
      isApproved: true,
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      total: comments.length,
      comments,
    });
  } catch (error) {
    console.error("Get Comments Error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* =========================================================
   GENERATE AI CONTENT
========================================================= */
export const generateContent = async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.json({
        success: false,
        message: "Prompt required",
      });
    }

    const content = await main(
      prompt +
        " Generate a blog content for this topic in simple HTML format"
    );

    res.json({
      success: true,
      content,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};