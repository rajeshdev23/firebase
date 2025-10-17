import React from "react";
import { FaEdit, FaEnvelope, FaUserCircle, FaLock, FaSignOutAlt } from "react-icons/fa";

const Profile = () => {
  // Example static user data for demonstration
  const user = {
    name: "John Doe",
    email: "john.doe@example.com",
    role: "Premium Member",
    joined: "January 2023",
  };

  return (
    <div className="min-h-screen bg-gray-100 py-16 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <h1 className="text-4xl font-bold text-gray-800 mb-6">My Profile</h1>

        <div className="bg-white shadow-lg rounded-2xl p-8 flex flex-col md:flex-row items-center md:items-start gap-8">
          {/* Avatar */}
          <div className="flex-shrink-0">
            <div className="w-32 h-32 rounded-full bg-gray-200 flex items-center justify-center text-gray-400 text-6xl">
              <FaUserCircle />
            </div>
          </div>

          {/* User Info */}
          <div className="flex-1">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-2xl font-semibold text-gray-800">{user.name}</h2>
                <p className="text-gray-500">{user.role}</p>
              </div>
              <button className="text-blue-600 hover:text-blue-800 flex items-center gap-2 font-medium">
                <FaEdit /> Edit
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="flex items-center gap-3">
                <FaEnvelope className="text-gray-400" />
                <span className="text-gray-700">{user.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <FaLock className="text-gray-400" />
                <span className="text-gray-700">Joined: {user.joined}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl flex items-center gap-2 transition">
                <FaEdit /> Edit Profile
              </button>
              <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl flex items-center gap-2 transition">
                <FaSignOutAlt /> Logout
              </button>
            </div>
          </div>
        </div>

        {/* Additional Stats or Sections */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl shadow p-6 text-center">
            <h3 className="text-xl font-semibold text-gray-800">Posts</h3>
            <p className="text-2xl font-bold text-blue-600 mt-2">24</p>
          </div>
          <div className="bg-white rounded-2xl shadow p-6 text-center">
            <h3 className="text-xl font-semibold text-gray-800">Followers</h3>
            <p className="text-2xl font-bold text-blue-600 mt-2">1.2k</p>
          </div>
          <div className="bg-white rounded-2xl shadow p-6 text-center">
            <h3 className="text-xl font-semibold text-gray-800">Following</h3>
            <p className="text-2xl font-bold text-blue-600 mt-2">345</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
