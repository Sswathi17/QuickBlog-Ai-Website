import React, { useState } from "react";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const GenerateBlog = () => {
  const { axios } = useAppContext();
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!prompt) return toast.error("Enter a prompt");

    setLoading(true);
    try {
      const { data } = await axios.post("/api/blog/generate", { prompt });

      if (data.success) {
        setResult(data.content);
        toast.success(`Generated using model: ${data.modelUsed}`);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
    setLoading(false);
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Generate AI Blog</h2>

      <textarea
        className="w-full p-3 border rounded mb-4"
        rows={5}
        placeholder="Enter your blog prompt..."
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />

      <button
        onClick={handleGenerate}
        disabled={loading}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        {loading ? "Generating..." : "Generate"}
      </button>

      {result && (
        <div className="mt-6 p-4 border rounded bg-gray-50">
          <h3 className="font-semibold mb-2">Generated Content:</h3>
          <p>{result}</p>
        </div>
      )}
    </div>
  );
};

export default GenerateBlog;
