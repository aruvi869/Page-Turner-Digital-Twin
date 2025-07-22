import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import styles from "./CheckoutPage.module.css";

const countries = ["India", "United States", "Canada", "Australia", "Germany"];

const CheckoutPage = () => {
  const { saveShippingAddress, savePaymentMethod } = useCart();
  const navigate = useNavigate();

  const [shipping, setShipping] = useState({
    address1: "",
    address2: "",
    city: "",
    postalCode: "",
    country: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");

  const isNumeric = (value) => /^\d+$/.test(value);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!isNumeric(shipping.postalCode)) {
      alert("Postal code must be numeric.");
      return;
    }

    const fullShippingAddress = {
      address: shipping.address2
        ? `${shipping.address1}, ${shipping.address2}`
        : shipping.address1,
      city: shipping.city,
      postalCode: shipping.postalCode,
      country: shipping.country,
    };

    saveShippingAddress(fullShippingAddress);
    savePaymentMethod(paymentMethod);
    navigate("/placeorder");
  };

  const handleShippingChange = (e) => {
    const { name, value } = e.target;
    setShipping((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <Layout>
      <div className={styles.container}>
        <h2 className={styles.title}>Checkout</h2>

        <form onSubmit={handleSubmit} className={styles.form}>
          <h3 className={styles.sectionTitle}>Shipping Address</h3>
          <input
            type="text"
            name="address1"
            placeholder="Address Line 1"
            value={shipping.address1}
            onChange={handleShippingChange}
            required
            className={styles.input}
          />
          <input
            type="text"
            name="address2"
            placeholder="Address Line 2"
            value={shipping.address2}
            onChange={handleShippingChange}
            className={styles.input}
          />
          <input
            type="text"
            name="city"
            placeholder="City"
            value={shipping.city}
            onChange={handleShippingChange}
            required
            className={styles.input}
          />
          <input
            type="number"
            name="postalCode"
            placeholder="Postal Code"
            value={shipping.postalCode}
            onChange={handleShippingChange}
            inputMode="numeric"
            pattern="\d*"
            required
            className={styles.input}
          />
          <select
            name="country"
            value={shipping.country}
            onChange={handleShippingChange}
            required
            className={styles.select}
          >
            <option value="">Select Country</option>
            {countries.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <h3 className={styles.sectionTitle}>Payment Method</h3>
          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className={styles.select}
            required
          >
            <option value="Cash on Delivery">Cash on Delivery</option>
            <option value="UPI">UPI</option>
            <option value="Card">Card</option>
          </select>

          <button type="submit" className={styles.submitBtn}>
            Continue
          </button>
        </form>
      </div>
    </Layout>
  );
};

export default CheckoutPage;
