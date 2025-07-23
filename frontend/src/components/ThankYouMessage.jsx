import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './ThankYouMessage.module.css';
import { AuthContext } from '../context/AuthContext';
import API from '../utils/axios';
import toast from 'react-hot-toast';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const ThankYouMessage = () => {
  const navigate = useNavigate();
  const { userInfo } = useContext(AuthContext);
  const [feedback, setFeedback] = useState('');
  const [latestOrder, setLatestOrder] = useState(null);

  // Back button handler
  const handleBack = () => {
    navigate(-1);
  };

  useEffect(() => {
    const fetchLatestOrder = async () => {
      try {
        const token = userInfo?.token;
        const { data } = await API.get('/orders/myorders', {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (Array.isArray(data) && data.length > 0) {
          const sorted = data.sort(
            (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
          );
          setLatestOrder(sorted[0]);
        }
      } catch (err) {
        console.error(err);
        toast.error('Could not fetch latest order.');
      }
    };

    if (userInfo) {
      fetchLatestOrder();
    }
  }, [userInfo]);

  const submitFeedback = async () => {
    if (!feedback.trim()) return toast.error('Please write something!');
    try {
      await API.post('/feedbacks', {
        name: userInfo?.name || 'Anonymous',
        feedback,
      });
      toast.success('Feedback submitted!');
      setFeedback('');
    } catch (err) {
      console.error(err);
      toast.error('Something went wrong.');
    }
  };

  const downloadReceipt = () => {
    if (!latestOrder) return toast.error('No order found!');

    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text('Page-Turner - Order Receipt', 14, 20);

    doc.setFontSize(12);
    doc.text(`Order ID: ${latestOrder._id}`, 14, 30);
    doc.text(`Date: ${new Date(latestOrder.createdAt).toLocaleString()}`, 14, 36);
    doc.text(`Customer: ${latestOrder.user?.name || 'N/A'}`, 14, 42);
    doc.text(`Email: ${latestOrder.user?.email || 'N/A'}`, 14, 48);

    autoTable(doc, {
      startY: 60,
      head: [['Item', 'Qty', 'Price', 'Total']],
      body: latestOrder.orderItems.map((item) => [
        item.name,
        item.qty,
        `₹${item.price.toFixed(2)}`,
        `₹${(item.qty * item.price).toFixed(2)}`,
      ]),
    });

    doc.text(
      `Total Price: ₹${latestOrder.totalPrice.toFixed(2)}`,
      14,
      doc.lastAutoTable.finalY + 10
    );

    doc.save(`receipt_${latestOrder._id}.pdf`);
  };

  return (
    <div className={styles.container}>
      <div className={styles.backButtonContainer}>
        <button onClick={handleBack} className={styles.backButton}>
          ← Back
        </button>
      </div>

      <img
        src="/images/Eyes-Meme.jpeg"
        alt="Funny Meme"
        className={styles.meme}
      />

      {/* Feedback Section */}
      <div className={styles.feedbackBox}>
        <p className={styles.feedbackText}>
          <strong></strong> Drop your Feedback!
          <br />
          Because the coolest customers always do
        </p>
        <textarea
          className={styles.textarea}
          placeholder="Type your feedback here..."
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
        />
        <button className={styles.feedbackBtn} onClick={submitFeedback}>
          Submit Feedback
        </button>
      </div>

      {latestOrder && (
        <button className={styles.feedbackBtn} onClick={downloadReceipt}>
          📄 Click here for receipt
        </button>
      )}

      {/* Fun thank-you messages */}
      <h1>Thank You for Your Purchase! (Kind of…)</h1>
      <p className={styles.animate}>Congratulations! You did it. You clicked all the right buttons.</p>
      <p className={styles.animate}>You added books to your cart.</p>
      <p className={styles.animate}>
        Your order has been launched into the void of the internet and will arrive exactly <strong>never</strong>.
      </p>
      <p className={styles.animate}>Because...surprise! This is a <strong>mock website</strong>.</p>
      <p className={styles.animate}>Was it satisfying? Emotionally fulfilling? Spiritually enlightening?</p>

      <p className={`${styles.animate} ${styles.emphasis}`}>
        At <strong>Page-Turner</strong>, we believe in <strong>0% logistics and 100% vibes</strong>.
      </p>

      <h3 className={styles.animate}>What now?</h3>
      <p className={styles.animate}>Sit back, relax, and pretend you’re flipping through that imaginary bestseller.</p>
      <p className={styles.animate}>Or maybe read something that's been sitting in your cupboard for years.</p>

      <h3 className={styles.animate}>Need help with your order?</h3>
      <p className={styles.animate}>So do we. It doesn’t exist.</p>

      <h3 className={styles.animate}>💌 But Seriously...</h3>
      <p className={styles.animate}>Thanks for being part of my project.</p>
      <p className={styles.animate}>Whether you're here to test, support, or just bored with life; it truly means a lot.</p>
      <p className={styles.animate}>I wish you laughter, good energy, and maybe one day… a real book.</p>

      <p className={styles.animate}>With appreciation (and zero inventory)</p>
      <p className={styles.animate}>
        <strong>The Totally Real and Not-Fake Team at Page-Turner and Aravindhan</strong>
      </p>

      <p className={styles.animate}>P.S. Feel free to shop again.</p>
    </div>
  );
};

export default ThankYouMessage;
