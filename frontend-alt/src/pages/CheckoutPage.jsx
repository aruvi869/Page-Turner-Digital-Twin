// CheckoutPage.jsx
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";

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
      <div className="max-w-2xl mx-auto p-6 border rounded">
        <h2 className="text-2xl font-bold mb-4">Checkout</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input className="w-full border p-2" placeholder="Address" value={address} onChange={(e) => setAddress(e.target.value)} required />
          <input className="w-full border p-2" placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} required />
          <input className="w-full border p-2" placeholder="Postal Code" value={postalCode} onChange={(e) => setPostalCode(e.target.value)} required />
          <input className="w-full border p-2" placeholder="Country" value={country} onChange={(e) => setCountry(e.target.value)} required />
          <select className="w-full border p-2" value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
            <option>Cash on Delivery</option>
            <option>UPI</option>
            <option>Card</option>
          </select>
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Continue</button>
        </form>
      </div>
    </Layout>
  );
};

export default CheckoutPage;
