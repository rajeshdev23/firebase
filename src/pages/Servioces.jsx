import React from "react";
import { FaLaptopCode, FaPaintBrush, FaChartLine, FaCloud } from "react-icons/fa";

const Services = () => {
  const services = [
    {
      title: "Web Development",
      description:
        "We craft responsive, high-performing web applications tailored to your business goals using modern technologies.",
      icon: <FaLaptopCode size={40} />,
    },
    {
      title: "UI/UX Design",
      description:
        "Delivering seamless and visually stunning digital experiences that engage users and elevate brands.",
      icon: <FaPaintBrush size={40} />,
    },
    {
      title: "Digital Marketing",
      description:
        "Grow your online presence with targeted campaigns, SEO, and data-driven strategies for measurable success.",
      icon: <FaChartLine size={40} />,
    },
    {
      title: "Cloud Solutions",
      description:
        "We provide scalable, secure cloud infrastructure and deployment solutions that ensure reliability and speed.",
      icon: <FaCloud size={40} />,
    },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-20">
      <div className="container mx-auto px-6 text-center">
        {/* Header */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
          Our <span className="text-blue-600">Services</span>
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-16 text-lg">
          We combine creativity, technology, and strategy to deliver impactful digital experiences.
        </p>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="flex justify-center mb-6 text-blue-600">{service.icon}</div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 text-base leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-20">
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">
            Ready to get started?
          </h3>
          <p className="text-gray-600 mb-6">
            Let’s turn your ideas into reality with our expert team.
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white text-lg font-medium px-8 py-3 rounded-xl shadow transition">
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;
