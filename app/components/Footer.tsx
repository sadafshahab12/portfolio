"use client";
import React from "react";
import Link from "next/link";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { NAVIGATION, PERSONAL_INFO } from "../constants";

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Section */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold text-gray-900 tracking-tighter">
              Sadaf<span className="text-blue-600">.</span>
            </h3>
            <p className="mt-4 text-gray-600 max-w-md">
              Full Stack Developer & Digital Marketing Executive building
              scalable web apps, driving SEO strategies, and providing
              developer training for business growth.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">
              Navigation
            </h4>
            <ul className="mt-4 space-y-2">
              {NAVIGATION.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.path}
                    className="text-gray-600 hover:text-black transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Section */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">
              Connect
            </h4>
            <ul className="mt-4 space-y-2">
              <li>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="text-gray-600 hover:text-black transition-colors"
                >
                  Email
                </a>
              </li>
              <li>
                <a
                  href={PERSONAL_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-black transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={PERSONAL_INFO.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-black transition-colors"
                >
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Sadaf Shahab. All rights
            reserved.
          </p>
          <div className="flex space-x-4 mt-4 sm:mt-0">
            <Link
              href={PERSONAL_INFO.socials.linkedin}
              className="text-gray-500 hover:text-blue-600 transition-colors"
            >
              <BsLinkedin size={20} />
            </Link>
            <Link
              href={PERSONAL_INFO.socials.github}
              className="text-gray-500 hover:text-black transition-colors"
            >
              <BsGithub size={20} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;