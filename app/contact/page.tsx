"use client";
import React from "react";
import { motion } from "framer-motion";
import { Mail, MapPin } from "lucide-react";
import SEOHead from "../components/SEOHead";
import ContactForm from "../components/ContactForm";
import { PERSONAL_INFO } from "../constants";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import Link from "next/link";

const Contact: React.FC = () => {
  return (
    <>
      <SEOHead
        title="Contact"
        description="Get in touch with Sadaf Shahab for development projects, marketing consulting, or training inquiries."
      />

      <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl font-bold text-gray-900 mb-6">{`Let's Work Together`}</h1>
            <p className="text-xl text-gray-600 mb-12">
              {`Have a project in mind or need a trainer for your team? I'm currently available for new opportunities.`}
            </p>

            <div className="space-y-8">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 shrink-0">
                  <Mail size={24} />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900">Email</h3>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="text-gray-600 hover:text-blue-600 transition-colors"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center text-purple-600 shrink-0">
                  <MapPin size={24} />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Location
                  </h3>
                  <p className="text-gray-600">Available Globally (Remote)</p>
                </div>
              </div>

              <div className="pt-8 border-t border-gray-100">
                <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
                  Connect on Social
                </h3>
                <div className="flex space-x-4">
                  <Link
                    href={PERSONAL_INFO.socials.linkedin}
                    className="p-3 bg-white border border-gray-200 rounded-lg text-gray-600 hover:text-blue-600 hover:border-blue-600 transition-all"
                  >
                    <BsLinkedin size={20} />
                  </Link>
                  <Link
                    href={PERSONAL_INFO.socials.github}
                    className="p-3 bg-white border border-gray-200 rounded-lg text-gray-600 hover:text-black hover:border-black transition-all"
                  >
                    <BsGithub size={20} />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100"
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default Contact;
