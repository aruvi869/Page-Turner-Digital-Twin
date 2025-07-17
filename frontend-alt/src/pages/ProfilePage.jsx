import { useEffect, useState } from "react";
import API from "../utils/axios";
import { useAuth } from "../context/AuthContext";
import Layout from "../components/Layout";

const ProfilePage = () => {
  const { userInfo } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await API.get("/users/profile", {
          headers: { Authorization: `Bearer ${userInfo.token}` },
        });
        setProfile(data);
      } catch (error) {
        console.error("❌ Failed to fetch profile:", error);
      } finally {
        setLoading(false);
      }
    };

    if (userInfo) fetchProfile();
  }, [userInfo]);

  if (loading)
    return (
      <Layout>
        <div className="p-6 text-center text-gray-600">Loading profile...</div>
      </Layout>
    );

  if (!profile)
    return (
      <Layout>
        <div className="p-6 text-center text-red-500 font-semibold">Failed to load profile.</div>
      </Layout>
    );

  return (
    <Layout>
      <div className="max-w-2xl mx-auto p-6 bg-white rounded shadow border border-gray-200">
        <h2 className="text-2xl font-bold text-center text-blue-700 mb-6">User Profile</h2>

        <div className="space-y-5">
          <div className="flex justify-between items-center">
            <span className="font-semibold text-gray-700">Name:</span>
            <span className="text-gray-900">{profile.name}</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="font-semibold text-gray-700">Email:</span>
            <span className="text-gray-900">{profile.email}</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="font-semibold text-gray-700">Role:</span>
            <span
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                profile.isAdmin ? "bg-green-100 text-green-800" : "bg-blue-100 text-blue-800"
              }`}
            >
              {profile.isAdmin ? "Admin" : "User"}
            </span>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ProfilePage;
