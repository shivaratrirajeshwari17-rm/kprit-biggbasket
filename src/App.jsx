
import { BrowserRouter, NavLink, Route, Routes, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

import {
  FaHome,
  FaLeaf,
  FaDrumstickBite,
  FaBirthdayCake,
  FaInfoCircle,
  FaShoppingCart
} from "react-icons/fa";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Home from "./Home";
import Veg from "./Veg";
import Nonveg from "./Nonveg";
import Deserts from "./deserts";
import AboutUs from "./AboutUs";
import Cart from "./Cart";

import "./App.css";

function App() {
  const cartItems = useSelector((state) => state.cart);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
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

          <NavLink to="/deserts">
            <FaBirthdayCake /> Desserts
          </NavLink>

          <NavLink to="/aboutus">
            <FaInfoCircle /> About Us
          </NavLink>

          <NavLink to="/cart">
            <FaShoppingCart /> Cart ({cartCount})
          </NavLink>

        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<Home />} />
        <Route path="/veg" element={<Veg />} />
        <Route path="/nonveg" element={<Nonveg />} />
        <Route path="/deserts" element={<Deserts />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="*" element={<h2>404 - Page Not Found</h2>} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;
