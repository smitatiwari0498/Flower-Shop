import React, { useState } from "react";
import Heading from "./Heading";

export const ChangePasswordPage = () => {
  const [data, setData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (data.newPassword.length < 6) {
      return setError("Password must be at least 6 characters");
    }

    if (data.newPassword !== data.confirmPassword) {
      return setError("Passwords do not match");
    }

    setError("");
    console.log(data);
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-2xl shadow-2xl m-5 border border-gray-100">

      <Heading value="Change Password"/>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="password"
          name="currentPassword"
          placeholder="Current Password"
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
          required
        />

        <input
          type="password"
          name="newPassword"
          placeholder="New Password"
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
          required
        />

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm New Password"
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
          required
        />

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button className="w-full bg-orange-500 text-white py-2 rounded-lg">
          Update Password
        </button>
      </form>
    </div>
  );
};
