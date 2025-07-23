import { useState, useRef, useEffect } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import styles from "./CheckoutPage.module.css";

const countries = ["India", "United States", "Canada", "Australia", "Germany"];

const CheckoutPage = () => {
  const {
    saveShippingAddress,
    savePaymentMethod,
    shippingAddress,
    paymentMethod: savedPaymentMethod,
  } = useCart();
  const navigate = useNavigate();

  const [shipping, setShipping] = useState({
    address1: "",
    address2: "",
    city: "",
    postalCode: "",
    country: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");
  const [errors, setErrors] = useState({});

  const address2Ref = useRef();
  const cityRef = useRef();
  const postalCodeRef = useRef();
  const countryRef = useRef();

  // Load existing shipping and payment info
  useEffect(() => {
    if (shippingAddress) {
      const { address, city, postalCode, country } = shippingAddress;

      const [address1, address2 = ""] = address?.split(", ").length > 1
        ? address.split(", ")
        : [address, ""];

      setShipping({
        address1: address1 || "",
        address2: address2 || "",
        city: city || "",
        postalCode: postalCode || "",
        country: country || "",
      });
    }

    if (savedPaymentMethod) {
      setPaymentMethod(savedPaymentMethod);
    }
  }, [shippingAddress, savedPaymentMethod]);

  const isNumeric = (value) => /^\d+$/.test(value);

  const validateForm = () => {
    const newErrors = {};

    if (!shipping.address1.trim()) {
      newErrors.address1 = "Address Line 1 is required.";
    }

    if (!shipping.city.trim()) {
      newErrors.city = "City is required.";
    }

    if (!shipping.postalCode.trim()) {
      newErrors.postalCode = "Postal Code is required.";
    } else if (!isNumeric(shipping.postalCode)) {
      newErrors.postalCode = "Postal code must be numeric.";
    } else if (
      shipping.postalCode.length < 5 ||
      shipping.postalCode.length > 6
    ) {
      newErrors.postalCode = "Postal code must be 5 or 6 digits.";
    }

    if (!shipping.country.trim()) {
      newErrors.country = "Country selection is required.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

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
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleEnterKeyFocus = (e, nextRef) => {
    if (e.key === "Enter") {
      e.preventDefault();
      nextRef?.current?.focus();
    }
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
            onKeyDown={(e) => handleEnterKeyFocus(e, address2Ref)}
            className={styles.input}
            required
          />
          {errors.address1 && <p className={styles.error}>{errors.address1}</p>}

          <input
            ref={address2Ref}
            type="text"
            name="address2"
            placeholder="Address Line 2"
            value={shipping.address2}
            onChange={handleShippingChange}
            onKeyDown={(e) => handleEnterKeyFocus(e, cityRef)}
            className={styles.input}
          />

          <input
            ref={cityRef}
            type="text"
            name="city"
            placeholder="City"
            value={shipping.city}
            onChange={handleShippingChange}
            onKeyDown={(e) => handleEnterKeyFocus(e, postalCodeRef)}
            className={styles.input}
            required
          />
          {errors.city && <p className={styles.error}>{errors.city}</p>}

          <input
            ref={postalCodeRef}
            type="text"
            name="postalCode"
            placeholder="Postal Code"
            value={shipping.postalCode}
            onChange={handleShippingChange}
            className={styles.input}
            inputMode="numeric"
            onKeyDown={(e) => {
              const allowedKeys = [
                "Backspace",
                "ArrowLeft",
                "ArrowRight",
                "Tab",
                "Delete",
              ];
              if (e.key === "Enter") {
                handleEnterKeyFocus(e, countryRef);
              } else if (!/^\d$/.test(e.key) && !allowedKeys.includes(e.key)) {
                e.preventDefault();
              }
            }}
            required
          />
          {errors.postalCode && (
            <p className={styles.error}>{errors.postalCode}</p>
          )}

          <select
            ref={countryRef}
            name="country"
            value={shipping.country}
            onChange={handleShippingChange}
            className={styles.select}
            required
          >
            <option value="">Select Country</option>
            {countries.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          {errors.country && <p className={styles.error}>{errors.country}</p>}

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
