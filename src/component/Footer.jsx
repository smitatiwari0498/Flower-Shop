import React from "react";
import { RiMapPinLine } from "react-icons/ri";
import { MdMailOutline } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* Left Section */}
        <div>
          <h2 className="text-2xl font-semibold text-white">
            <span className="text-orange-500">Flower</span> Shop
          </h2>

          <p className="mt-4 text-sm leading-relaxed">
            Some random stuff about flower shop and some more info cuz this box had to get fill.
            Some random stuff about flower shop and some more info cuz this box had to get fill.
          </p>
        </div>

        {/* Links 1 */}
        <div className="ms-30">
          <h3 className="text-lg font-semibold text-white mb-3">Links</h3>
          <ul className="space-y-2 text-sm">
            <li>Home</li>
            <li>Shop</li>
            <li>About</li>
            <li>Login</li>
          </ul>
        </div>

       

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Contact</h3>

          <div className="flex items-start gap-3 mb-3">
            <RiMapPinLine  size={18} />
            <p className="text-sm">
              26985 Brighton Lane, Lake Forest, CA
            </p>
          </div>

          <div className="flex items-center gap-3 mb-3">
            <MdMailOutline size={18} />
            <p className="text-sm">support@Flowers.com</p>
          </div>

          <div className="flex items-center gap-3">
            <FaPhoneAlt size={18} />
            <p className="text-sm">+1 236 5489</p>
          </div>
        </div>

      </div>
    </footer>
  );
}


export default  Footer
