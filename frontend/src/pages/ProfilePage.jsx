import { useEffect, useState } from "react";
import API from "../utils/axios";
import { useAuth } from "../context/AuthContext";
import Layout from "../components/Layout";
import styles from "./ProfilePage.module.css";

const ProfilePage = () => {
  const { userInfo } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        if (!userInfo || !userInfo.token) {
          console.warn("⚠️ No token found, user not authenticated");
          setLoading(false);
          return;
        }

        const { data } = await API.get("/users/profile", {
          headers: { Authorization: `Bearer ${userInfo.token}` },
        });

        setProfile(data);
      } catch (error) {
        console.error("❌ Failed to fetch profile:", error.response?.data || error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [userInfo]);

  if (loading)
    return (
      <Layout>
        <div className={styles.backgroundWrapper}>
          <p className={styles.statusMessage}>Loading profile...</p>
        </div>
      </Layout>
    );

  if (!profile)
    return (
      <Layout>
        <div className={styles.backgroundWrapper}>
          <p className={`${styles.statusMessage} ${styles.error}`}>
            Failed to load profile.
          </p>
        </div>
      </Layout>
    );

  return (
    <Layout>
      <div className={styles.backgroundWrapper}>
        <div className={styles.profileCard}>
          {/* ✅ Avatar Added Here */}
          <div className={styles.avatarWrapper}>
            <img
              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                profile.name
              )}&background=random&size=128`}
              alt="User Avatar"
              className={styles.avatar}
            />
          </div>

          <h2 className={styles.title}>User Profile</h2>

          <div className={styles.row}>
            <span className={styles.label}>Name:</span>
            <span className={styles.value}>{profile.name}</span>
          </div>

          <div className={styles.row}>
            <span className={styles.label}>Email:</span>
            <span className={styles.value}>{profile.email}</span>
          </div>

          <div className={styles.row}>
            <span className={styles.label}>Role:</span>
            <span
              className={`${styles.roleBadge} ${
                profile.isAdmin ? styles.admin : styles.user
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
