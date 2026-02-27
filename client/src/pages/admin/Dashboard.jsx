import React, { useEffect, useState } from 'react';
import { assets } from '../../assets/assets';
import BlogTableItem from '../../components/admin/BlogTableItem';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';

const Dashboard = () => {

  const [dashboardData, setDashboardData] = useState({
    blogs: 0,
    comments: 0,
    drafts: 0,
    recentBlogs: []
  });

  const [loading, setLoading] = useState(false);
  const { axios, refreshDashboard } = useAppContext();

  const fetchDashboard = async () => {
    try {
      setLoading(true);

      const { data } = await axios.get('/api/admin/dashboard');

      if (data.success) {
        setDashboardData(data.dashboardData);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  useEffect(() => {
    if (refreshDashboard > 0) {
      fetchDashboard();
    }
  }, [refreshDashboard]);

  return (
    <div className='flex-1 p-6 bg-blue-50/50'>
      <h1 className='text-2xl font-semibold mb-6'>Dashboard</h1>

      <div className='flex gap-4 mb-6'>
        <div className='bg-white p-4 rounded shadow'>
          <p className='text-xl font-semibold'>{dashboardData.blogs}</p>
          <p>Blogs</p>
        </div>

        <div className='bg-white p-4 rounded shadow'>
          <p className='text-xl font-semibold'>{dashboardData.comments}</p>
          <p>Comments</p>
        </div>

        <div className='bg-white p-4 rounded shadow'>
          <p className='text-xl font-semibold'>{dashboardData.drafts}</p>
          <p>Drafts</p>
        </div>
      </div>

      <div className='bg-white rounded shadow'>
        {dashboardData.recentBlogs.length > 0 ? (
          <table className='w-full text-sm'>
            <thead>
              <tr>
                <th>#</th>
                <th>Title</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {dashboardData.recentBlogs.map((blog, index) => (
                <BlogTableItem
                  key={blog._id}
                  blog={blog}
                  fetchBlogs={fetchDashboard}
                  index={index + 1}
                />
              ))}
            </tbody>
          </table>
        ) : (
          <div className='p-6 text-center'>No blogs yet</div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;