"use client";
import React from "react";
import { motion } from "framer-motion";
import { Code, TrendingUp, Users, CheckCircle } from "lucide-react";
import SEOHead from "../components/SEOHead";
import { SERVICES } from "../constants";

const Services: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "code":
        return <Code size={32} />;
      case "trending-up":
        return <TrendingUp size={32} />;
      case "users":
        return <Users size={32} />;
      default:
        return <Code size={32} />;
    }
  };

  return (
    <>
      <SEOHead
        title="Services"
        description="Professional services offered by Sadaf Shahab: Web Development, SEO Strategy, and Technical Training."
      />

      <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            How I Can Help You
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            I combine technical engineering with market awareness to deliver
            comprehensive digital solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {getIcon(service.icon)}
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {service.title}
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                {service.description}
              </p>

              <ul className="space-y-3">
                {service.features.map((feature: string) => (
                  <li
                    key={feature}
                    className="flex items-start text-sm text-gray-700"
                  >
                    <CheckCircle
                      size={18}
                      className="text-green-500 mr-2 mt-0.5 shrink-0"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Call to Action for Services */}
        <div className="mt-24 bg-gray-900 rounded-3xl p-12 text-center text-white relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-4">
              Ready to elevate your digital presence?
            </h2>
            <p className="text-gray-400 mb-8 max-w-xl mx-auto">
              {`        Whether you need a complex web app, a marketing overhaul, or team
              training, let's discuss your goals.`}
            </p>
            <a
              href="#/contact"
              className="inline-block bg-white text-gray-900 font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors"
            >
              Start a Conversation
            </a>
          </div>
          {/* Decorative bg elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600 opacity-10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-600 opacity-10 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>
        </div>
      </div>
    </>
  );
};

export default Services;
