import React from "react";
import { assets } from "../../assets/assets";
import { useAppContext } from "../../context/AppContext";
import { toast } from "react-toastify";

const BlogTableItem = ({ blog, fetchBlogs, index }) => {
  const { axios } = useAppContext();

  const BlogDate = new Date(blog.createdAt);

  /* ---------------- DELETE BLOG ---------------- */
  const deleteBlog = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?"
    );
    if (!confirmDelete) return;

    try {
      const { data } = await axios.delete(
        `/api/blog/${blog._id}`
      );

      if (data.success) {
        toast.success("Blog deleted successfully");
        fetchBlogs(); // refresh list
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  /* ---------------- TOGGLE PUBLISH ---------------- */
  const togglePublish = async () => {
    try {
      const { data } = await axios.patch(
        `/api/blog/toggle/${blog._id}`
      );

      if (data.success) {
        toast.success("Status updated");
        fetchBlogs();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  return (
    <tr className="border-y border-gray-300 hover:bg-gray-50">
      <td className="px-2 py-4 text-center">{index}</td>

      <td className="px-2 py-4">
        <p className="font-medium text-gray-900">{blog.title}</p>
        <p className="text-xs text-gray-500">{blog.category}</p>
      </td>

      <td className="px-2 py-4 max-sm:hidden">
        {BlogDate.toDateString()}
      </td>

      <td className="px-2 py-4 max-sm:hidden">
        <span
          className={`px-2 py-1 rounded-full text-xs ${
            blog.isPublished
              ? "bg-green-100 text-green-700"
              : "bg-yellow-100 text-yellow-700"
          }`}
        >
          {blog.isPublished ? "✓ Published" : "Draft"}
        </span>
      </td>

      <td className="px-2 py-4 flex text-xs gap-3">
        <button
          onClick={togglePublish}
          className="px-3 py-1 rounded border border-primary text-primary hover:bg-primary hover:text-white transition cursor-pointer"
        >
          {blog.isPublished ? "Unpublish" : "Publish"}
        </button>

        <img
          src={assets.cross_icon}
          className="w-5 hover:scale-125 transition-all cursor-pointer"
          alt="delete"
          onClick={deleteBlog}
        />
      </td>
    </tr>
  );
};

export default BlogTableItem;