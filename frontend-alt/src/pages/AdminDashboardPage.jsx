import { useEffect, useState } from "react";
import API from "../utils/axios";
import Layout from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from "recharts";

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff6f61', '#6a5acd'];

const AdminDashboardPage = () => {
  const { userInfo } = useAuth();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      const { data } = await API.get("/admin/dashboard", {
        headers: { Authorization: `Bearer ${userInfo.token}` }
      });
      setStats(data);
    };
    fetchStats();
  }, [userInfo]);

  if (!stats) return <Layout>Loading dashboard...</Layout>;

  return (
    <Layout>
      <div className="max-w-6xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-6">📊 Admin Dashboard</h1>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="p-4 bg-blue-100 rounded shadow">
            <p className="text-lg font-semibold">Total Orders</p>
            <p className="text-2xl">{stats.totalOrders}</p>
          </div>
          <div className="p-4 bg-green-100 rounded shadow">
            <p className="text-lg font-semibold">Total Users</p>
            <p className="text-2xl">{stats.totalUsers}</p>
          </div>
          <div className="p-4 bg-yellow-100 rounded shadow">
            <p className="text-lg font-semibold">Total Books</p>
            <p className="text-2xl">{stats.totalBooks}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-lg font-semibold mb-2">📈 Sales Trend</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={stats.salesTrend}>
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="total" stroke="#8884d8" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-2">📚 Book Categories</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={stats.categoryDistribution}
                  dataKey="count"
                  nameKey="_id"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  fill="#8884d8"
                  label
                >
                  {stats.categoryDistribution.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AdminDashboardPage;
