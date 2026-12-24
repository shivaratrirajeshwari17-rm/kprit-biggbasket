import React from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";

// Match the submitted credentials against accounts saved during registration.
function Login() {
  let { register, handleSubmit } = useForm();

  let navigate = useNavigate();

  let loginLogics = (loginData) => {
    const registeredUsers = JSON.parse(localStorage.getItem("users")) || [];
    // Treat email casing and accidental surrounding spaces consistently.
    const enteredEmail = loginData.email.trim().toLowerCase();

    // Check the login data present in registered users or not
    const matchingUser = registeredUsers.find(
      (user) =>
        typeof user.email === "string" &&
        user.email.trim().toLowerCase() === enteredEmail,
    );

    if (matchingUser && matchingUser.password === loginData.password) {
      // Save the active session so the app can show the user's name after reload.
      localStorage.setItem("loggedInUser", JSON.stringify(matchingUser));
      navigate("/veg");

      // Refresh page
      window.location.reload();
    } else if (matchingUser) {
      alert("Incorrect password. Please try again.");
    } else {
      alert("No registered account found for this email. Please register first.");
    }
  };
  return (
    <>
      <form onSubmit={handleSubmit(loginLogics)}>
        <input
          type="email"
          placeholder="Email"
          {...register("email", { required: true })}
        />

        <input
          type="password"
          placeholder="Password"
          {...register("password", { required: true })}
        />

        <button type="submit">Login</button>
      </form>

      <p className="signup-text">
        New user? <Link to="/signup">Sign up here</Link>
      </p>
    </>
  );
}

export default Login;
