import React from "react";
import { Link } from "react-router-dom";
import { FaRocket, FaUsers, FaShieldAlt } from "react-icons/fa";

const Home = () => {
    return (
        <div className="flex flex-col">
            {/* ===== Hero Banner ===== */}
            <section className="bg-gradient-to-r from-purple-200 via-pink-200 to-yellow-200 text-gray-900 py-32 px-6 relative overflow-hidden">
                <div className="container mx-auto flex flex-col md:flex-row items-center justify-between">
                    <div className="md:w-1/2 space-y-6">
                        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                            Build Modern Web Apps<br />With Ease
                        </h1>
                        <p className="text-lg text-gray-700">
                            Create responsive, sleek, and professional websites using React and Tailwind CSS.
                        </p>
                        <div className="flex gap-4">
                            <Link
                                to="/register"
                                className="bg-white text-purple-600 font-semibold px-6 py-3 rounded-lg shadow-lg hover:shadow-xl transition"
                            >
                                Get Started
                            </Link>
                            <Link
                                to="/about"
                                className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-purple-600 transition"
                            >
                                Learn More
                            </Link>
                        </div>
                    </div>
                    <div className="md:w-1/2 mt-10 md:mt-0">
                        <img
                            src="https://cdn.dribbble.com/users/492/screenshots/15826740/media/31e8b5ef314d9c1bc689943f87e8ce9e.png"
                            alt="Hero Banner"
                            className="rounded-xl shadow-2xl"
                        />
                    </div>
                </div>
            </section>
            {/* ===== Features Section ===== */}
            <section className="py-24 px-6 bg-gray-50">
                <div className="container mx-auto text-center space-y-12">
                    <h2 className="text-3xl font-bold text-gray-800">Why Choose Us?</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition">
                            <FaRocket className="text-blue-500 text-4xl mb-4 mx-auto" />
                            <h3 className="text-xl font-semibold mb-2">Fast & Responsive</h3>
                            <p className="text-gray-500">
                                Our templates are optimized for speed and fully responsive on all devices.
                            </p>
                        </div>
                        <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition">
                            <FaUsers className="text-blue-500 text-4xl mb-4 mx-auto" />
                            <h3 className="text-xl font-semibold mb-2">User Friendly</h3>
                            <p className="text-gray-500">
                                Intuitive design ensures users have the best experience navigating your site.
                            </p>
                        </div>
                        <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition">
                            <FaShieldAlt className="text-blue-500 text-4xl mb-4 mx-auto" />
                            <h3 className="text-xl font-semibold mb-2">Secure</h3>
                            <p className="text-gray-500">
                                Security is our top priority, so your data is safe and protected.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
            {/* ===== Call to Action Section ===== */}
            <section className="bg-blue-600 text-white py-24 px-6">
                <div className="container mx-auto text-center space-y-6">
                    <h2 className="text-3xl md:text-4xl font-bold">Ready to Start Your Project?</h2>
                    <p className="text-lg md:text-xl text-gray-100">
                        Join hundreds of developers building amazing web applications.
                    </p>
                    <Link
                        to="/register"
                        className="bg-white text-blue-600 font-semibold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition"
                    >
                        Get Started Now
                    </Link>
                </div>
            </section>
        </div>
    );
};
export default Home;
