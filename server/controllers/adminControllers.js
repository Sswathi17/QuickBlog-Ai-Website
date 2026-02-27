import jwt from "jsonwebtoken";
import Blog from "../models/Blog.js";
import Comment from "../models/Comment.js";

/* ================= ADMIN LOGIN ================= */
export const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password required",
      });
    }

    if (
      email.trim() !== process.env.ADMIN_EMAIL.trim() ||
      password.trim() !== process.env.ADMIN_PASSWORD.trim()
    ) {
      return res.status(401).json({
        success: false,
        message: "Invalid Credentials",
      });
    }

    const token = jwt.sign(
      { email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.status(200).json({ success: true, token });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ================= GET ALL BLOGS ================= */
export const getAllBlogsAdmin = async (req, res) => {
  try {
    const blogs = await Blog.find({}).sort({ createdAt: -1 });

    res.json({
      success: true,
      blogs,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};

/* ================= GET ALL COMMENTS ================= */
export const getAllComments = async (req, res) => {
  try {
    const comments = await Comment.find({})
      .populate("blog")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      comments,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};

/* ================= DASHBOARD ================= */
export const getDashboard = async (req, res) => {
  try {
    const totalBlogs = await Blog.countDocuments();

    const totalDrafts = await Blog.countDocuments({
      isPublished: false,
    });

    const totalComments = await Comment.countDocuments();

    const recentBlogs = await Blog.find({})
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      success: true,
      dashboardData: {
        blogs: totalBlogs,
        drafts: totalDrafts,
        comments: totalComments,
        recentBlogs,
      },
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};

/* ================= COMMENT ACTIONS ================= */
export const deleteCommentById = async (req, res) => {
  try {
    const { id } = req.body;

    await Comment.findByIdAndDelete(id);

    res.json({
      success: true,
      message: "Comment deleted successfully",
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};

export const approveCommentById = async (req, res) => {
  try {
    const { id } = req.body;

    await Comment.findByIdAndUpdate(id, {
      isApproved: true,
    });

    res.json({
      success: true,
      message: "Comment approved successfully",
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};

export const disapproveCommentById = async (req, res) => {
  try {
    const { id } = req.body;

    await Comment.findByIdAndUpdate(id, {
      isApproved: false,
    });

    res.json({
      success: true,
      message: "Comment unapproved successfully",
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};