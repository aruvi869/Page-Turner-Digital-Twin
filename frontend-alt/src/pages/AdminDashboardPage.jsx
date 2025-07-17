import { useEffect, useState } from "react";
import API from "../utils/axios";
import Layout from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import styles from "./AdminDashboardPage.module.css";

const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff6f61", "#6a5acd"];

const AdminDashboardPage = () => {
  const { userInfo } = useAuth();
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await API.get("/admin/dashboard", {
          headers: { Authorization: `Bearer ${userInfo.token}` },
        });
        setStats(data);
      } catch (err) {
        setError(
          err.response?.data?.message || err.message || "Failed to load stats"
        );
      }
    };
    fetchStats();
  }, [userInfo]);

  if (error)
    return (
      <Layout>
        <div className={styles.errorMsg}>{error}</div>
      </Layout>
    );

  if (!stats)
    return (
      <Layout>
        <div className={styles.loading}>Loading dashboard...</div>
      </Layout>
    );

  return (
    <Layout>
      <div className={styles.container}>
        <h1 className={styles.heading}>📊 Admin Dashboard</h1>

        <div className={styles.statsGrid}>
          <div className={`${styles.card} ${styles.blue}`}>
            <p className={styles.cardTitle}>Total Orders</p>
            <p className={styles.cardValue}>{stats.totalOrders}</p>
          </div>
          <div className={`${styles.card} ${styles.green}`}>
            <p className={styles.cardTitle}>Total Users</p>
            <p className={styles.cardValue}>{stats.totalUsers}</p>
          </div>
          <div className={`${styles.card} ${styles.yellow}`}>
            <p className={styles.cardTitle}>Total Books</p>
            <p className={styles.cardValue}>{stats.totalBooks}</p>
          </div>
        </div>

        <div className={styles.chartsGrid}>
          <section className={styles.chartSection}>
            <h2 className={styles.chartTitle}>📈 Sales Trend</h2>
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={stats.salesTrend}>
                <XAxis dataKey="date" stroke="#4b5563" />
                <YAxis stroke="#4b5563" />
                <Tooltip
                  contentStyle={{ backgroundColor: "#f9fafb", borderRadius: 8 }}
                />
                <Line
                  type="monotone"
                  dataKey="total"
                  stroke="#6366f1"
                  strokeWidth={3}
                  dot={{ r: 5 }}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </section>

          <section className={styles.chartSection}>
            <h2 className={styles.chartTitle}>📚 Book Categories</h2>
            <ResponsiveContainer width="100%" height={320}>
              <PieChart>
                <Pie
                  data={stats.categoryDistribution}
                  dataKey="count"
                  nameKey="_id"
                  cx="50%"
                  cy="50%"
                  outerRadius={110}
                  fill="#8884d8"
                  label={({ name, percent }) =>
                    `${name || ''} ${(percent * 100).toFixed(0)}%`
                  }
                >
                  {stats.categoryDistribution.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Legend
                  verticalAlign="bottom"
                  height={36}
                  wrapperStyle={{ fontSize: 14 }}
                />
              </PieChart>
            </ResponsiveContainer>
          </section>
        </div>
      </div>
    </Layout>
  );
};

export default AdminDashboardPage;
