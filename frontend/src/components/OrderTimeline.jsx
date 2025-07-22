// src/components/OrderTimeline.jsx
import styles from './OrderTimeline.module.css';

const OrderTimeline = ({ status }) => {
  const steps = ["Placed", "Processing", "Shipped", "Out for Delivery", "Delivered"];

  const currentIndex = steps.indexOf(status);

  return (
    <div className={styles.container}>
      {steps.map((step, index) => (
        <div key={index} className={styles.step}>
          <div
            className={`${styles.circle} ${
              index <= currentIndex ? styles.active : styles.inactive
            }`}
          >
            {index + 1}
          </div>
          <span className={styles.label}>{step}</span>
        </div>
      ))}
    </div>
  );
};

export default OrderTimeline;
