import React, { useEffect, useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Loader from "../components/Loader";
import { assets } from "../assets/assets";
import toast from "react-hot-toast";
import Moment from "moment";

const Blog = () => {
  const { id } = useParams();
  const location = useLocation();
  const { axios, triggerDashboardRefresh } = useAppContext();
  const [data, setData] = useState(null);
  const [comments, setComments] = useState([]);
  const [name, setName] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchBlog = async () => {
    try {
      const { data } = await axios.get(`/api/blog/${id}`);
      if (data.success) setData(data.blog);
      else toast.error(data.message);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchComments = async () => {
    try {
      const { data } = await axios.get(`/api/blog/comments/${id}`);
      if (data.success) {
        setComments(data.comments);
      } else {
        console.error("Failed to fetch comments:", data.message);
        setComments([]);
      }
    } catch (err) {
      console.error("Error fetching comments:", err);
      setComments([]);
    }
  };

  const addComment = async (e) => {
    e.preventDefault();
    if (!name.trim() || !content.trim()) {
      toast.error("Please fill in all fields");
      return;
    }
    
    try {
      const { data } = await axios.post("/api/blog/add-comment", { blog: id, name, content });
      if (data.success) {
        toast.success(data.message);
        setName("");
        setContent("");
        triggerDashboardRefresh(); // ✅ Notify dashboard to refresh comment count
        await fetchComments(); // ✅ Wait for comments to refresh
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      console.error("Error adding comment:", err);
      toast.error(err.message);
    }
  };

  useEffect(() => {
    // ✅ Check if blog data was passed through state (from dummy blogs)
    if (location.state?.blog) {
      setData(location.state.blog);
      setLoading(false);
    } else {
      // ✅ Fetch from database if no state data
      fetchBlog();
    }
  }, [id]);

  // ✅ Separate effect for fetching comments
  useEffect(() => {
    if (id) {
      fetchComments();
    }
  }, [id, axios]);

  if (loading) return <Loader />;
  if (!data) return <p className="text-center mt-10 text-red-500">Blog not found</p>;

  return (
    <div className="relative">
      <img src={assets.gradientBackground} className="absolute top-5 -z-10 opacity-50 w-full" />
      <Navbar />
      <div className="text-center mt-20">
        <p className="text-primary py-4 font-medium">
          Published on {Moment(data.createdAt).format("MMMM Do YYYY")}
        </p>
        <h1 className="text-2xl sm:text-5xl font-semibold">{data.title}</h1>
        <h2 className="my-5 truncate">{data.subTitle}</h2>
      </div>
      <div className="mx-5 max-w-5xl md:mx-auto my-10">
        <img src={data.image} className="rounded-3xl mb-5 w-full object-cover" />
        <div dangerouslySetInnerHTML={{ __html: data.description }} />
        {/* Comments */}
        <div className="mt-10 border-t pt-8">
          <h3 className="text-2xl font-semibold mb-4">Comments ({comments.length})</h3>
          
          {comments.length > 0 ? (
            <div className="mb-8">
              {comments.map((c, i) => (
                <div key={i} className="p-4 bg-gray-100 border border-gray-200 mb-3 rounded-lg">
                  <p className="font-semibold text-gray-900">{c.name}</p>
                  <p className="text-gray-700 mt-2">{c.content}</p>
                  <span className="text-xs text-gray-500">{Moment(c.createdAt).fromNow()}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 mb-8">No comments yet. Be the first to comment!</p>
          )}
        </div>
        
        {/* Add Comment Form */}
        <div className="border-t pt-8">
          <h4 className="text-xl font-semibold mb-4">Leave a Comment</h4>
          <form onSubmit={addComment} className="flex flex-col gap-4">
            <input 
              type="text"
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              placeholder="Your Name" 
              required 
              className="p-3 border border-gray-300 rounded-lg outline-none focus:border-primary"
            />
            <textarea 
              value={content} 
              onChange={(e) => setContent(e.target.value)} 
              placeholder="Your Comment" 
              required 
              rows="5"
              className="p-3 border border-gray-300 rounded-lg outline-none focus:border-primary resize-none"
            />
            <button 
              type="submit"
              className="w-32 bg-primary text-white py-2 rounded-lg font-medium cursor-pointer hover:opacity-90 transition"
            >
              Submit Comment
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Blog;
