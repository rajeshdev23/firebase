import React from "react";
import { FaBullseye, FaUsers, FaLightbulb } from "react-icons/fa";

const About = () => {
  return (
    <section className="bg-gray-50 min-h-screen py-20">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            About <span className="text-blue-600">Us</span>
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            We are a team of passionate professionals dedicated to delivering
            high-quality digital solutions that drive real results for our clients.
          </p>
        </div>

        {/* Mission, Vision, Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-20">
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition transform hover:-translate-y-2">
            <FaBullseye className="text-blue-600 mx-auto mb-4" size={40} />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Our Mission</h3>
            <p className="text-gray-600 text-base">
              To create innovative, scalable, and reliable digital solutions that
              empower businesses to achieve their goals.
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition transform hover:-translate-y-2">
            <FaLightbulb className="text-yellow-500 mx-auto mb-4" size={40} />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Our Vision</h3>
            <p className="text-gray-600 text-base">
              To be a global leader in digital innovation, delivering exceptional
              products and experiences that make a difference.
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition transform hover:-translate-y-2">
            <FaUsers className="text-green-500 mx-auto mb-4" size={40} />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Our Values</h3>
            <p className="text-gray-600 text-base">
              Integrity, creativity, collaboration, and customer-centricity drive
              everything we do.
            </p>
          </div>
        </div>

        {/* Team Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Meet Our Team</h2>
          <p className="text-gray-600 max-w-xl mx-auto mb-10">
            Our team is made up of talented individuals who bring expertise, passion, and creativity.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {["Alice", "Bob", "Charlie", "Diana"].map((member, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition text-center">
                <div className="w-24 h-24 rounded-full bg-gray-200 mx-auto mb-4 flex items-center justify-center text-gray-400 text-4xl">
                  {member[0]}
                </div>
                <h4 className="text-lg font-semibold text-gray-800">{member}</h4>
                <p className="text-gray-500 text-sm">Team Member</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">
            Want to work with us?
          </h3>
          <p className="text-gray-600 mb-6">
            Let’s build something amazing together. Reach out and start your journey with us today.
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white text-lg font-medium px-8 py-3 rounded-xl transition">
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;
