import React from "react";
import { useForm } from "react-hook-form";

// Collect a new user profile and persist it in this browser's local storage.
function Register() {
  const { register, handleSubmit, reset } = useForm();

  let registerLogics = (userdata) => {
    // Keep existing accounts and append the new registration.
    let users = JSON.parse(localStorage.getItem("users")) || [];

    users.push(userdata);

    // Login reads this same key to validate the submitted email and password.
    localStorage.setItem("users", JSON.stringify(users));
    alert("Registration successful!");
    reset();
  };

  return (
    <>
      <form onSubmit={handleSubmit(registerLogics)}>
        <input
          type="text"
          placeholder="Enter User name"
          {...register("name", { required: true })}
        />
        <br></br>

        <input
          type="password"
          placeholder="Enter Password"
          {...register("password", { required: true })}
        />
        <br></br>

        <input
          type="email"
          placeholder="Enter Email Address"
          {...register("email", { required: true })}
        />
        <br></br>

        <input
          type="number"
          placeholder="Phone Number"
          {...register("phone", { required: true })}
        />
        <br></br>

        <button type="submit"> Register </button>
      </form>
    </>
  );
}

export default Register;
