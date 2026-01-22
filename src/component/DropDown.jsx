import React from "react";
import { Link } from "react-router-dom";
import { FaRegUserCircle, FaRegStar } from "react-icons/fa";
import { FiShoppingBag } from "react-icons/fi";
import { IoCloseCircleOutline, IoLogOutOutline } from "react-icons/io5";

const DropDown = () => {

    let link = "flex items-center text-white gap-2 hover:text-orange-500 text-sm"
    let iconDiv = "flex items-center text-white text-sm gap-2 cursor-pointer hover:text-orange-500"

  return (
    <div className="absolute z-10 top-14 right-10 bg-black/50  rounded-md p-3 w-52 space-y-3">
      
      <Link
        to="/EditProfilePage"
        className={link}
      >
        <FaRegUserCircle />
        <span>Manage My Account</span>
      </Link>

      <Link
        to="/MyOrders"
        className={link}
      >
        <FiShoppingBag />
        <span>My Orders</span>
      </Link>

      <Link
        to="/Cancellation"
        className={link}
      >
        <IoCloseCircleOutline />
        <span>My Cancellations</span>
      </Link>

      <div className={iconDiv}>
        <FaRegStar />
        <span>My Reviews</span>
      </div>

      <div className={iconDiv}>
        <IoLogOutOutline />
        <span>Logout</span>
      </div>

    </div>
  );
};

export default DropDown;
