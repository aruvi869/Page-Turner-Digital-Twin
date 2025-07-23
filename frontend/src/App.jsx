import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

import AdminBookListPage from './pages/AdminBookListPage';
import AdminAddBookPage from './pages/AdminAddBookPage';
import AdminEditBookPage from './pages/AdminEditBookPage';
import AdminOrdersPage from './pages/AdminOrdersPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import AdminFeedbackPage from './pages/AdminFeedbackPage'; // ✅ NEW
import EditProfilePage from './pages/EditProfilePage'; 
import BookDetailPage from './pages/BookDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import PlaceOrderPage from './pages/PlaceOrderPage';
import MyOrdersPage from './pages/MyOrdersPage';
import OrderDetailsPage from './pages/OrderDetailsPage';
import ProfilePage from './pages/ProfilePage';

import ThankYouMessage from './components/ThankYouMessage';
import Header from './components/Header';
import ProtectedRoute from './components/ProtectedRoute';

import styles from './App.module.css';

const App = () => {
  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />
      <Router>
        <Header />
        <main className={styles.main}>
          <Routes>
            {/* ✅ Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/book/:id" element={<BookDetailPage />} />
            <Route path="/cart" element={<CartPage />} />

            {/* ✅ Protected User Routes */}
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              }
            />

            <Route
    path="/profile/edit"
    element={
      <ProtectedRoute>
        <EditProfilePage />
      </ProtectedRoute>
    }
  />

            
            <Route
              path="/checkout"
              element={
                <ProtectedRoute>
                  <CheckoutPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/placeorder"
              element={
                <ProtectedRoute>
                  <PlaceOrderPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/myorders"
              element={
                <ProtectedRoute>
                  <MyOrdersPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/orders/:id"
              element={
                <ProtectedRoute>
                  <OrderDetailsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/thankyou"
              element={
                <ProtectedRoute>
                  <ThankYouMessage />
                </ProtectedRoute>
              }
            />

            {/* ✅ Admin Routes */}
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute adminOnly={true}>
                  <AdminDashboardPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/books"
              element={
                <ProtectedRoute adminOnly={true}>
                  <AdminBookListPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/books/add"
              element={
                <ProtectedRoute adminOnly={true}>
                  <AdminAddBookPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/books/edit/:id"
              element={
                <ProtectedRoute adminOnly={true}>
                  <AdminEditBookPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/orders"
              element={
                <ProtectedRoute adminOnly={true}>
                  <AdminOrdersPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/feedback"
              element={
                <ProtectedRoute adminOnly={true}>
                  <AdminFeedbackPage />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>
      </Router>
    </>
  );
};

export default App;
