import React, { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { FaBars, FaTimes, FaRegUser } from "react-icons/fa";
import { IoIosLogOut } from "react-icons/io";
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import { firebaseApp } from "../context/Firebase";

const auth = getAuth(firebaseApp);

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  // Track authentication state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    setShowDetails(false);
  };

  const linkClass = ({ isActive }) =>
    `transition-colors duration-300 hover:text-blue-600 ${
      isActive ? "text-blue-600 font-semibold" : "text-gray-800"
    }`;

  return (
    <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md shadow-sm z-50">
      <div className="container mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-blue-600 tracking-tight select-none"
        >
          BrandName
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8 text-lg">
          <NavLink to="/" className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            About
          </NavLink>
          <NavLink to="/profile" className={linkClass}>
            Profile
          </NavLink>
          <NavLink to="/services" className={linkClass}>
            Services
          </NavLink>
          <NavLink to="/chat" className={linkClass}>
            Chat
          </NavLink>
           <NavLink to="/database" className={linkClass}>
            Databse
          </NavLink>
        </div>

        {/* Desktop Buttons or Profile */}
        {!user ? (
          <div className="hidden md:flex items-center gap-4">
            <Link to="/login">
              <button className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-xl transition">
                Sign In
              </button>
            </Link>
            <Link to="/register">
              <button className="bg-gray-900 hover:bg-gray-800 text-white px-5 py-2 rounded-xl transition">
                Register
              </button>
            </Link>
          </div>
        ) : (
          <div className="relative hidden md:flex items-center">
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="flex items-center gap-2 text-gray-800 hover:text-blue-600"
            >
              <FaRegUser size={22} />
            </button>

            {showDetails && (
              <div className="absolute right-0 top-5 mt-3 w-48 bg-white shadow-lg rounded-xl p-4 border">
                <p className="font-semibold text-gray-800 mb-2">
                  {user.displayName || "User"}
                </p>
                <p className="text-sm text-gray-500 truncate mb-3">
                  {user.email}
                </p>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 cursor-pointer bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg w-full justify-center"
                >
                  <IoIosLogOut />
                  Logout
                </button>
              </div>
            )}
          </div>
        )}

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-gray-800 focus:outline-none"
        >
          {open ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {open && (
        <div className="md:hidden bg-white border-t shadow-lg flex flex-col items-center space-y-5 py-6 text-lg">
          <NavLink to="/" className={linkClass} onClick={() => setOpen(false)}>
            Home
          </NavLink>
          <NavLink
            to="/about"
            className={linkClass}
            onClick={() => setOpen(false)}
          >
            About
          </NavLink>
          <NavLink
            to="/profile"
            className={linkClass}
            onClick={() => setOpen(false)}
          >
            Profile
          </NavLink>
          <NavLink to="/new" className={linkClass} onClick={() => setOpen(false)}>
            New
          </NavLink>

          {!user ? (
            <>
              <Link to="/login" onClick={() => setOpen(false)}>
                <button className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-xl transition">
                  Sign In
                </button>
              </Link>
              <Link to="/register" onClick={() => setOpen(false)}>
                <button className="bg-gray-900 hover:bg-gray-800 text-white px-5 py-2 rounded-xl transition">
                  Register
                </button>
              </Link>
            </>
          ) : (
            <div className="flex flex-col items-center space-y-2">
              <p className="font-semibold text-gray-800">
                {user.displayName || "User"}
              </p>
              <p className="text-sm text-gray-500">{user.email}</p>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
              >
                <IoIosLogOut />
                Logout
              </button>
            </div>
          )}
        </div>

      )}
    </nav>
  );
};
export default Navbar;
