
import { BrowserRouter, NavLink, Route, Routes, Navigate, Link } from "react-router-dom";
import { useSelector } from "react-redux";

import {
  FaHome,
  FaLeaf,
  FaDrumstickBite,
  FaBirthdayCake,
  FaInfoCircle,
  FaShoppingCart,
  FaUserPlus
} from "react-icons/fa";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Home from "./Home";
import Veg from "./Veg";
import Nonveg from "./Nonveg";
import IceCream from "./IceCream";
import Deserts from "./deserts";
import AboutUs from "./AboutUs";
import Cart from "./Cart";
import Register from "./Register";
import Login from "./Login";

import "./App.css";

// Shared application shell: navigation, session controls, and page routes.
function App() {
  const cartItems = useSelector((state) => state.cart);
  // The saved session controls the welcome name and logout button.
  let user = JSON.parse(localStorage.getItem("loggedInUser") || "null");

  let logoutLogics = () => {
    // Remove logged in user
    localStorage.removeItem("loggedInUser");

    // Refresh page
    window.location.reload();
  };

  // Show total units in the cart, not just the number of distinct products.
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <>
      <BrowserRouter>
        <ToastContainer
          position="top-right"
          autoClose={2000}
          theme="colored"
        />

        <nav className="navbar">
          <h2 className="logo">
            bigg<span>basket</span>
          </h2>

          <div className="nav-links">

            <NavLink to="/home">
              <FaHome /> Home
            </NavLink>

            <NavLink to="/veg">
              <FaLeaf /> Veg
            </NavLink>

            <NavLink to="/nonveg">
              <FaDrumstickBite /> Non Veg
            </NavLink>

            <NavLink to="/icecream">
              🍦 Ice Cream
            </NavLink>

            <NavLink to="/register">
              <FaUserPlus /> Register
            </NavLink>

            <NavLink to="/deserts">
              <FaBirthdayCake /> Desserts
            </NavLink>

            <NavLink to="/aboutus">
              <FaInfoCircle /> About Us
            </NavLink>

            <NavLink to="/cart">
              <FaShoppingCart /> Cart ({cartCount})
            </NavLink>

            {user ? (
              <>
                <span>Welcome {user.name}</span>
                <button onClick={logoutLogics}>Logout</button>
              </>
            ) : (
              <Link to="/login" className="nav-link">
                <span>Login</span>
              </Link>
            )}

          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/home" element={<Home />} />
          <Route path="/veg" element={<Veg />} />
          <Route path="/nonveg" element={<Nonveg />} />
          <Route path="/icecream" element={<IceCream />} />
          <Route path="/deserts" element={<Deserts />} />
          <Route path="/aboutus" element={<AboutUs />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="*" element={<h2>404 - Page Not Found</h2>} />
        </Routes>

      </BrowserRouter>
    </>
  );
}

export default App;