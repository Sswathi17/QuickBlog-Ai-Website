import { createContext, useContext, useEffect, useState } from 'react';
import axios from "axios";
import { useNavigate } from 'react-router-dom';

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL || 'http://localhost:3000';
axios.defaults.withCredentials = true;

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const navigate = useNavigate();
  const [token, setToken] = useState(null);
  const [blogs, setBlogs] = useState([]);
  const [input, setInput] = useState("");
  const [refreshDashboard, setRefreshDashboard] = useState(0);

  /* ---------------- FETCH BLOGS ---------------- */
  const fetchBlogs = async () => {
    try {
      const { data } = await axios.get('/api/blog');

      if (data.success) {
        setBlogs(data.blogs); // ✅ Only real blogs
      } else {
        setBlogs([]);
      }
    } catch (error) {
      console.error("Error fetching blogs:", error);
      setBlogs([]);
    }
  };

  /* ---------------- DASHBOARD TRIGGER ---------------- */
  const triggerDashboardRefresh = () => {
    setRefreshDashboard(prev => prev + 1);
  };

  /* ---------------- INITIAL LOAD ---------------- */
  useEffect(() => {
    fetchBlogs();

    const savedToken = localStorage.getItem('token');
    if (savedToken) {
      setToken(savedToken);
      axios.defaults.headers.common['Authorization'] = `Bearer ${savedToken}`;
    }
  }, []);

  const value = {
    axios,
    navigate,
    token,
    setToken,
    blogs,
    setBlogs,
    input,
    setInput,
    triggerDashboardRefresh,
    refreshDashboard
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => useContext(AppContext);