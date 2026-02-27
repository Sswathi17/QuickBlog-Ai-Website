import React from "react";
import { useNavigate } from "react-router-dom";

const BlogCard = ({ blog }) => {
  const navigate = useNavigate();

  const {
    _id,
    title = "Untitled Blog",
    description = "No description available",
    category = "General",
    image,
  } = blog;

  const imgSrc =
    image ||
    "https://dummyimage.com/400x225/ddd/555.png&text=No+Image";

  // ✅ Remove HTML tags from description before slicing
  const cleanDescription = description
    ?.replace(/<[^>]*>/g, "")
    .slice(0, 80);

  return (
    <div
      onClick={() => _id && navigate(`/blog/${_id}`, { state: { blog } })}
      className="w-full rounded-lg overflow-hidden shadow hover:scale-105 hover:shadow-primary/25 duration-300 cursor-pointer"
    >
      <img
        src={imgSrc}
        alt={title}
        className="aspect-video object-cover w-full"
      />

      <span className="ml-5 mt-4 px-3 py-1 inline-block bg-primary/20 rounded-full text-primary text-xs">
        {category}
      </span>

      <div className="p-5">
        <h5 className="mb-2 font-medium text-gray-900">
          {title}
        </h5>

        <p className="mb-3 text-xs text-gray-600">
          {cleanDescription}
          {cleanDescription?.length >= 80 && "..."}
        </p>
      </div>
    </div>
  );
};

export default BlogCard;