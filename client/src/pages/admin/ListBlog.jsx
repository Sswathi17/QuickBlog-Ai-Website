import React, { useEffect, useState } from 'react'
import BlogTableItem from '../../components/admin/BlogTableItem'
import { useAppContext } from '../../context/AppContext'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const ListBlog = () => {
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true);
  const { axios } = useAppContext() // <-- make sure to call the hook

  // Fetch blogs from backend
  const fetchBlogs = async () => {
    try {
      setLoading(true);
      console.log('📝 Fetching blogs for admin list...');
      
      // Try admin endpoint first
      const { data } = await axios.get('/api/admin/blogs')
      console.log('📝 Admin endpoint response:', data);
      
      if (data.success) {
        setBlogs(data.blogs)
        console.log(`✅ Loaded ${data.blogs.length} blogs from admin endpoint`);
      } else {
        console.error('❌ Admin endpoint error:', data.message);
        toast.error(data.message || "Failed to fetch blogs")
      }
    } catch (error) {
      console.error('❌ Error from admin endpoint:', error);
      console.log('🔄 Trying public endpoint instead...');
      
      // Fallback to public endpoint if admin fails
      try {
        const { data } = await axios.get('/api/blog');
        if (data.success) {
          // Filter out dummy blogs, show only real ones from database
          const realBlogs = data.blogs.filter(blog => blog._id && blog._id.length === 24);
          setBlogs(realBlogs);
          console.log(`✅ Loaded ${realBlogs.length} real blogs from public endpoint`);
        }
      } catch (fallbackError) {
        console.error('❌ Both endpoints failed:', fallbackError);
        toast.error(error.response?.data?.message || error.message || "Server error")
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchBlogs()
  }, [])

  return (
    <div className='flex-1 pt-5 px-5 sm:pl-16 bg-blue-50/50'>
      {/* Toast container for notifications */}
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar />

      <h1 className='text-xl font-semibold mb-4'>All Blogs</h1>

      <div className='relative h-4/5 max-w-4xl mt-4 overflow-x-auto shadow rounded-lg scrollbar-hide bg-white'>
        <table className='w-full text-sm text-gray-500'>
          <thead className="text-xs text-gray-600 text-left uppercase bg-gray-100">
            <tr>
              <th scope="col" className='px-2 py-4 xl:px-6'>#</th>
              <th scope="col" className='px-2 py-4'>Blog Title</th>
              <th scope="col" className='px-2 py-4 max-sm:hidden'>Date</th>
              <th scope="col" className='px-2 py-4 max-sm:hidden'>Status</th>
              <th scope="col" className='px-2 py-4'>Actions</th>
            </tr>
          </thead>

          <tbody>
            {blogs.length > 0 ? (
              blogs.map((blog, index) => (
                <BlogTableItem
                  key={blog._id}
                  blog={blog}
                  fetchBlogs={fetchBlogs}
                  index={index + 1}
                />
              ))
            ) : (
              <tr>
                <td colSpan={5} className='text-center py-4 text-gray-400'>
                  No blogs found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ListBlog
