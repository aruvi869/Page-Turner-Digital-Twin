import React, { useEffect, useState, useContext } from 'react';
import API from '../utils/axios';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import styles from './AdminFeedbackPage.module.css';
import BackButton from '../components/BackButton';

const AdminFeedbackPage = () => {
  const { userInfo } = useContext(AuthContext);
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!userInfo || !userInfo.isAdmin) {
      navigate('/');
      return;
    }

    const fetchFeedbacks = async () => {
      try {
        const { data } = await API.get('/feedbacks');
        setFeedbacks(data);
      } catch (err) {
        console.error('Error fetching feedbacks:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchFeedbacks();
  }, [userInfo, navigate]);

  return (
    <div className={styles.container}>
       <BackButton />
      <h2>User Feedback</h2>
      {loading ? (
        <p>Loading feedbacks...</p>
      ) : (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>#</th>
              <th>User Name</th>
              <th>Feedback</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {feedbacks.map((f, index) => (
              <tr key={f._id}>
                <td>{index + 1}</td>
                <td>{f.name}</td>
                <td>{f.feedback}</td>
                <td>{new Date(f.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminFeedbackPage;
