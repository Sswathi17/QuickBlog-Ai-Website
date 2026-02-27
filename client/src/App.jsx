import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAppContext } from "./context/AppContext";

import Home from "./pages/Home";
import Blog from "./pages/Blog";

// Admin
import Dashboard from "./pages/admin/Dashboard";
import Layout from "./pages/admin/Layout";
import AddBlog from "./pages/admin/AddBlog";
import ListBlog from "./pages/admin/ListBlog";
import Comments from "./pages/admin/Comments";
import GenerateBlog from "./pages/admin/GenerateBlog";

// Admin login
import Login from "./components/admin/Login";

import { Toaster } from "react-hot-toast";

// -------------------
// Backend URL
// -------------------
export const API_URL = "http://localhost:3000";
const App = () => {
  const { token } = useAppContext();

  return (
    <div>
      <Toaster />
      <Routes>
        {/* PUBLIC ROUTES */}
        <Route path="/" element={<Home />} />
        <Route path="/blog/:id" element={<Blog />} />

        {/* ADMIN LOGIN */}
        <Route path="/login" element={<Login />} />

        {/* ADMIN PROTECTED ROUTES */}
        <Route
          path="/admin"
          element={token ? <Layout /> : <Navigate to="/login" />}
        >
          <Route index element={<Dashboard />} />
          <Route path="addBlog" element={<AddBlog />} />
          <Route path="listBlog" element={<ListBlog />} />
          <Route path="comments" element={<Comments />} />
          <Route path="generate" element={<GenerateBlog />} />
        </Route>

        {/* FALLBACK ROUTE */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  );
};

export default App;
