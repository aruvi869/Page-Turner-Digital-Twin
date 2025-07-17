import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import styles from "./CheckoutPage.module.css";

const CheckoutPage = () => {
  const { saveShippingAddress, savePaymentMethod } = useCart();
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [country, setCountry] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    saveShippingAddress({ address, city, postalCode, country });
    savePaymentMethod(paymentMethod);
    navigate("/placeorder");
  };

  return (
    <Layout>
      <div className={styles.container}>
        <h2 className={styles.title}>Checkout</h2>
        <form onSubmit={handleSubmit} className={styles.form}>

          <label className={styles.label} htmlFor="address">Address</label>
          <input
            id="address"
            type="text"
            className={styles.input}
            placeholder="Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />

          <label className={styles.label} htmlFor="city">City</label>
          <input
            id="city"
            type="text"
            className={styles.input}
            placeholder="City"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            required
          />

          <label className={styles.label} htmlFor="postalCode">Postal Code</label>
          <input
            id="postalCode"
            type="text"
            className={styles.input}
            placeholder="Postal Code"
            value={postalCode}
            onChange={(e) => setPostalCode(e.target.value)}
            required
          />

          <label className={styles.label} htmlFor="country">Country</label>
          <input
            id="country"
            type="text"
            className={styles.input}
            placeholder="Country"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            required
          />

          <label className={styles.label} htmlFor="paymentMethod">Payment Method</label>
          <select
            id="paymentMethod"
            className={styles.select}
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
          >
            <option value="Cash on Delivery">Cash on Delivery</option>
            <option value="UPI">UPI</option>
            <option value="Card">Card</option>
          </select>

          <button type="submit" className={styles.submitBtn}>Continue</button>
        </form>
      </div>
    </Layout>
  );
};

export default CheckoutPage;
