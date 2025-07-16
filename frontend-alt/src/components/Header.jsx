import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Header = () => {
  const { userInfo, logout } = useAuth();

  return (
    <header className="bg-purple-700 text-white py-4 px-6 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold tracking-wide">📖 PageTurner</Link>

        <nav className="space-x-4">
          {userInfo && (
            <>
              <Link to="/myorders" className="hover:underline">My Orders</Link>
              <Link to="/profile" className="hover:underline">Profile</Link>
              {userInfo.isAdmin && (
                <>
                  <Link to="/admin/books" className="hover:underline">Admin</Link>
                  <Link to="/admin/orders" className="hover:underline">Admin Orders</Link>
                </>
              )}
              <button onClick={logout} className="ml-2 px-2 py-1 bg-red-500 hover:bg-red-600 rounded">
                Logout
              </button>
            </>
          )}
          {!userInfo && (
            <Link to="/login" className="hover:underline">Login</Link>
          )}
          <Link to="/cart" className="hover:underline">Cart</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
