import React, { useState, useMemo } from "react";
import { blogCategories, blog_data } from "../assets/assets";
import { motion } from "motion/react";
import BlogCard from "./BlogCard";
import { useAppContext } from "../context/AppContext";

const BlogList = () => {
  const [menu, setMenu] = useState("All");
  const { blogs = [], input } = useAppContext();

  // ✅ Merge real blogs + dummy blogs
  const allBlogs = useMemo(() => {
    return [...blogs, ...blog_data];
  }, [blogs]);

  // ✅ Search Filter
  const filteredBlogs = useMemo(() => {
    return allBlogs.filter((blog) => {
      const matchesSearch =
        !input ||
        blog.title?.toLowerCase().includes(input.toLowerCase()) ||
        blog.category?.toLowerCase().includes(input.toLowerCase());

      const matchesCategory =
        menu === "All" || blog.category === menu;

      return matchesSearch && matchesCategory;
    });
  }, [allBlogs, input, menu]);

  return (
    <>
      {/* Category Menu */}
      <div className="flex justify-center gap-4 sm:gap-8 my-10 relative">
        {blogCategories.map((item) => (
          <div key={item} className="relative">
            <button
              onClick={() => setMenu(item)}
              className={`cursor-pointer text-gray-500 relative ${
                menu === item ? "text-white px-4 pt-0.5" : ""
              }`}
            >
              {item}

              {menu === item && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  className="absolute inset-0 h-7 -z-10 bg-primary rounded-full"
                />
              )}
            </button>
          </div>
        ))}
      </div>

      {/* Blog Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8 mb-24 mx-8 sm:mx-16 xl:mx-40">
        {filteredBlogs.length > 0 ? (
          filteredBlogs.map((blog, index) => (
            <BlogCard
              key={blog._id || blog.id || index}
              blog={blog}
            />
          ))
        ) : (
          <p className="text-center col-span-full text-gray-500">
            No blogs found
          </p>
        )}
      </div>
    </>
  );
};

export default BlogList;