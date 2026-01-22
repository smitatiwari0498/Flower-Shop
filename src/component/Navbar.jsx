import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { HiMagnifyingGlass } from "react-icons/hi2";
import {
  FaHeart,
  FaUser,
  FaShoppingCart,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { useCart } from "../Context/CartContext";
import { useWishlist } from "../Context/WishlistContext";
import DropDown from "./DropDown";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);

  const { cartItems = [] } = useCart();
  const { wishlistItems = [] } = useWishlist();

  const getNavLinkClass = ({ isActive }) =>
    isActive
      ? "text-orange-500 font-semibold"
      : "hover:text-orange-500 cursor-pointer";

  return (
    <nav className="flex justify-between items-center px-6 md:px-10 py-4 bg-white shadow-sm relative">
      <Link to="/" className="text-2xl font-bold">
        <span className="text-orange-500">Flower</span> Shop
      </Link>

      <ul className="hidden md:flex gap-6 text-sm text-gray-800 font-medium">
        <li>
          <NavLink to="/" className={getNavLinkClass}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/shop" className={getNavLinkClass}>
            Shop
          </NavLink>
        </li>
        <li>
          <NavLink to="/blog" className={getNavLinkClass}>
            Blog
          </NavLink>
        </li>
        <li>
          <NavLink to="/about" className={getNavLinkClass}>
            About
          </NavLink>
        </li>
      </ul>

      <div className="flex items-center gap-5">
        <div className="relative hidden lg:block">
          <input
            type="text"
            placeholder="Search flowers..."
            className="bg-gray-100 text-sm px-4 py-2 rounded-full pr-10 outline-none w-60"
          />
          <HiMagnifyingGlass className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-gray-500" />
        </div>

        <div className="flex items-center gap-4 text-orange-500 text-xl">
          <Link to="/wishlist" className="relative">
            <FaHeart />
            {wishlistItems.length > 0 && (
              <span className="absolute -top-1 -right-2 bg-red-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {wishlistItems.length}
              </span>
            )}
          </Link>

          <Link to="/addToCart" className="relative">
            <FaShoppingCart />
            {cartItems.length > 0 && (
              <span className="absolute -top-1 -right-2 bg-red-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {cartItems.length}
              </span>
            )}
          </Link>

          <div className="relative">
            <FaUser
              className="cursor-pointer"
              onClick={() =>
                setIsUserDropdownOpen((prev) => !prev)
              }
            />
            {isUserDropdownOpen && <DropDown />}
          </div>
        </div>

        <button
          className="md:hidden text-2xl text-orange-500"
          onClick={() =>
            setIsMobileMenuOpen((prev) => !prev)
          }
        >
          {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="absolute top-16 left-0 w-full bg-white shadow-md p-6 flex flex-col gap-4 text-center text-sm font-medium md:hidden">
          <NavLink
            to="/"
            onClick={() => setIsMobileMenuOpen(false)}
            className={getNavLinkClass}
          >
            Home
          </NavLink>
          <NavLink
            to="/shop"
            onClick={() => setIsMobileMenuOpen(false)}
            className={getNavLinkClass}
          >
            Shop
          </NavLink>
          <NavLink
            to="/blog"
            onClick={() => setIsMobileMenuOpen(false)}
            className={getNavLinkClass}
          >
            Blog
          </NavLink>
          <NavLink
            to="/about"
            onClick={() => setIsMobileMenuOpen(false)}
            className={getNavLinkClass}
          >
            About
          </NavLink>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
