// EditProfilePage.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ChangePasswordPage } from "../component/ChangePasswordPage";
import Heading from "../component/Heading";

const EditProfilePage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "user@email.com",
    phone: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-2xl shadow-2xl m-5 border border-gray-100">
      
      <Heading value="Edit Profile"/>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm mb-1">Full Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
            required
          />
        </div>

        <div>
          <label className="block text-sm mb-1">Email (read only)</label>
          <input
            type="email"
            value={formData.email}
            readOnly
            className="w-full border rounded-lg p-2 bg-gray-100"
          />
        </div>

        <div>
          <label className="block text-sm mb-1">Phone</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
          />
        </div>
        <Link  to="/change-password">
          <span className=" underline decoration-blue-500 text-sm text-blue-500">Chnage Password </span>
        </Link>

        <button className="w-full bg-orange-500 text-white py-2 rounded-lg">
          Update Profile
        </button>
      </form>
    </div>
  );
};

export default EditProfilePage;

