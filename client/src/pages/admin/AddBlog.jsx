import React, { useEffect, useRef, useState } from "react";
import { assets, blogCategories } from "../../assets/assets";
import Quill from "quill";
import "quill/dist/quill.snow.css";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const AddBlog = () => {
  const { axios, setBlogs, triggerDashboardRefresh } = useAppContext();

  const editorRef = useRef(null);
  const quillRef = useRef(null);

  const [image, setImage] = useState(null);
  const [title, setTitle] = useState("");
  const [subTitle, setSubTitle] = useState("");
  const [category, setCategory] = useState("Startup");
  const [isPublished, setIsPublished] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  /* ---------------- AI GENERATE ---------------- */
  const generateContent = async () => {
    if (!title) return toast.error("Please enter a title");

    try {
      setLoading(true);
      const { data } = await axios.post("/api/blog/generate", { prompt: title });

      if (data.success) {
        quillRef.current.root.innerHTML = data.content || "";
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- ADD BLOG ---------------- */
  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (!image) return toast.error("Please upload a thumbnail image");
    if (!title.trim()) return toast.error("Please enter a blog title");

    const description = quillRef.current.root.innerHTML.trim();
    if (!description || description === "<p><br></p>" || !description.replace(/<[^>]*>/g, "").trim()) {
      return toast.error("Please enter blog description");
    }

    try {
      setIsAdding(true);

      const blog = {
        title: title.trim(),
        subTitle: subTitle.trim(),
        description,
        category,
        isPublished,
      };

      const formData = new FormData();
      formData.append("blog", JSON.stringify(blog));
      formData.append("image", image);

      const { data } = await axios.post("/api/blog/add", formData);

      if (data.success) {
        toast.success("Blog added successfully");

        // ✅ Add newest blog on top
        setBlogs(prev => [data.blog, ...prev]);

        // ✅ Refresh dashboard counts
        triggerDashboardRefresh();

        // Reset form
        setImage(null);
        setTitle("");
        setSubTitle("");
        quillRef.current.root.innerHTML = "";
        setCategory("Startup");
        setIsPublished(false);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setIsAdding(false);
    }
  };

  useEffect(() => {
    if (!quillRef.current && editorRef.current) {
      quillRef.current = new Quill(editorRef.current, {
        theme: "snow",
        modules: {
          toolbar: [
            [{ header: [1, 2, 3, false] }],
            ["bold", "italic", "underline"],
            ["link", "image"],
            [{ list: "ordered" }, { list: "bullet" }],
            ["clean"],
          ],
        },
      });
    }
  }, []);

  return (
    <form onSubmit={onSubmitHandler} className="flex-1 bg-blue-50/50 h-full p-6">
      <div className="bg-white w-full max-w-3xl p-6 md:p-10 shadow rounded mx-auto">

        <p>Upload Thumbnail</p>
        <label htmlFor="image">
          <img
            src={!image ? assets.upload_area : URL.createObjectURL(image)}
            alt="thumbnail"
            className="mt-2 h-16 rounded cursor-pointer border"
          />
          <input
            type="file"
            id="image"
            hidden
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0] || null)}
          />
        </label>

        <p className="mt-4">Blog title</p>
        <input
          type="text"
          className="w-full mt-2 p-2 border rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <p className="mt-4">Sub title</p>
        <input
          type="text"
          className="w-full mt-2 p-2 border rounded"
          value={subTitle}
          onChange={(e) => setSubTitle(e.target.value)}
        />

        <p className="mt-4">Blog Description</p>
        <div ref={editorRef} className="mt-2 w-full h-64 border rounded"></div>

        <button
          type="button"
          disabled={loading}
          onClick={generateContent}
          className="mt-2 text-sm bg-black text-white px-3 py-1 rounded"
        >
          {loading ? "Generating..." : "Generate with AI"}
        </button>

        <p className="mt-4">Blog category</p>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="mt-2 px-3 py-2 border rounded"
        >
          {blogCategories.filter(cat => cat !== "All").map((item, index) => (
            <option key={index} value={item}>
              {item}
            </option>
          ))}
        </select>

        <div className="flex gap-2 mt-4 items-center">
          <input
            type="checkbox"
            checked={isPublished}
            onChange={(e) => setIsPublished(e.target.checked)}
          />
          <p>Publish Now</p>
        </div>

        <button
          type="submit"
          disabled={isAdding}
          className="mt-6 w-40 h-10 bg-primary text-white rounded"
        >
          {isAdding ? "Adding..." : "Add Blog"}
        </button>

      </div>
    </form>
  );
};

export default AddBlog;