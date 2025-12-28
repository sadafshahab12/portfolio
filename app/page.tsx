"use client";
import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Code,
  TrendingUp,
  Users,
  CheckCircle,
  ArrowUpRight,
} from "lucide-react";
import SEOHead from "./components/SEOHead";
import Link from "next/link";
import { STATS } from "./constants";
import Image from "next/image";

const Home: React.FC = () => {
  return (
    <>
      <SEOHead
        title="Home"
        description="Sadaf Shahab - Full Stack Developer, SEO Strategist, and Development Trainer. Bridging the gap between code, marketing, and education."
      />

      {/* --- HERO SECTION --- */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-16 overflow-hidden bg-linear-to-b from-gray-50 to-white">
        {/* Abstract Background Blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-[60vw] h-[60vw] bg-blue-100/40 rounded-full blur-[100px] opacity-60" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-indigo-50/60 rounded-full blur-[80px]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-sm mb-8">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
              </span>
              <span className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                Available for Projects
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight leading-[1.1] mb-6">
              I {`don't`} just write code. <br />I{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-indigo-600">
                design systems that scale revenue.
              </span>
            </h1>

            {/* Subheading */}
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-600 mb-10 leading-relaxed ">
              {`Full Stack Developer & Digital Marketing Executive building scalable web apps, driving SEO strategies, and providing developer training for business growth.`}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/projects"
                className="w-full sm:w-auto px-8 py-4 bg-gray-900 text-white rounded-lg font-bold hover:bg-black transition-all flex items-center justify-center gap-2 group shadow-lg shadow-gray-200"
              >
                View Selected Work
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
              <Link
                href="/contact"
                className="w-full sm:w-auto px-8 py-4 bg-white text-gray-900 border border-gray-200 rounded-lg font-bold hover:bg-gray-50 hover:border-gray-300 transition-all"
              >
                Start a Conversation
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- TRUST METRICS (New) --- */}
      <section className="py-10 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-gray-100">
            {STATS.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-2"
              >
                <div className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-1">
                  {stat.value}
                </div>
                <div className="text-xs md:text-sm font-medium text-gray-500 uppercase tracking-wider">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- THE 3 PILLARS (Refined) --- */}
      <section className="py-24 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-2">
              My Expertise
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900">
              The T-Shaped Professional
            </h3>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Most developers only focus on writing code. I focus on business
              outcomes and real growth. I bridge the gap between software
              development and market success by building scalable web
              applications, optimizing for SEO and performance, and aligning
              technical engineering with business goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
            >
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                <Code size={24} />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">
                Full Stack Architecture
              </h4>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                Building secure, scalable web apps using React, Node.js, and
                Modern Databases. Code that is clean, documented, and ready for
                growth.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center text-xs font-medium text-gray-500">
                  <CheckCircle size={14} className="text-blue-500 mr-2" /> MERN
                  / Next.js Stack
                </li>
                <li className="flex items-center text-xs font-medium text-gray-500">
                  <CheckCircle size={14} className="text-blue-500 mr-2" /> API
                  Development
                </li>
              </ul>
            </motion.div>

            {/* Card 2 */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
            >
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mb-6">
                <TrendingUp size={24} />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">
                Digital Strategy & SEO
              </h4>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                A great product is useless if no one finds it. I integrate
                technical SEO and analytics directly into the development
                lifecycle.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center text-xs font-medium text-gray-500">
                  <CheckCircle size={14} className="text-green-500 mr-2" /> Core
                  Web Vitals
                </li>
                <li className="flex items-center text-xs font-medium text-gray-500">
                  <CheckCircle size={14} className="text-green-500 mr-2" />{" "}
                  Conversion Optimization
                </li>
              </ul>
            </motion.div>

            {/* Card 3 */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
            >
              <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-6">
                <Users size={24} />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">
                Training & Mentorship
              </h4>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                I translate complex technical jargon into plain English. I train
                teams and individuals to become self-sufficient developers.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center text-xs font-medium text-gray-500">
                  <CheckCircle size={14} className="text-purple-500 mr-2" />{" "}
                  1-on-1 Mentoring
                </li>
                <li className="flex items-center text-xs font-medium text-gray-500">
                  <CheckCircle size={14} className="text-purple-500 mr-2" />{" "}
                  Hands-on, project-based learning
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- THE EDUCATOR'S EDGE (New) --- */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-gray-900 rounded-3xl p-8 md:p-16 text-white flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="md:w-1/2">
              <h3 className="text-3xl md:text-4xl font-bold mb-6">
                Why the {`"Trainer"`} Mindset Matters
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                Great developers write code. Great<i>consultants</i> teach,
                explain, and empower teams. explain it.
                <br />
                <br />
                {`My experience as a software development trainer and technical consultant means I don’t just deliver a black-box solution. I help teams understand the application architecture, the why behind technical decisions, and how to maintain, scale, and improve software long-term.`}
              </p>
              <Link
                href="/about"
                className="inline-flex items-center text-white font-bold hover:text-blue-300 transition-colors border-b border-transparent hover:border-blue-300 pb-1"
              >
                Learn with guided, hands-on training{" "}
                <ArrowRight size={16} className="ml-2" />
              </Link>
            </div>
            <div className="md:w-1/2 flex justify-center">
              {/* Visual representation of teaching/code */}
              <div className="relative w-full max-w-sm">
                <div className="absolute inset-0 bg-blue-600 blur-2xl opacity-20 rounded-full"></div>
                <div className="relative bg-gray-800 border border-gray-700 p-6 rounded-xl shadow-2xl">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                  <div className="space-y-2 font-mono text-sm">
                    <p className="text-purple-400">
                      const <span className="text-yellow-300">educator</span> ={" "}
                      <span className="text-blue-300">new</span> Engineer();
                    </p>
                    <p className="text-gray-300">
                      educator.<span className="text-blue-400">simplify</span>(
                      <span className="text-green-300">{`'Complexity'`}</span>);
                    </p>
                    <p className="text-gray-300">
                      educator.
                      <span className="text-blue-400">shareKnowledge</span>();
                    </p>
                    <p className="text-gray-500">
                      {`// Result: Empowered Clients`}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FEATURED WORK TEASER --- */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Recent Work</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-12">
            {`From high-traffic e-commerce platforms to internal data tools. Here
            is what I've been building lately.`}
          </p>

          <Link
            href="/projects"
            className="group relative inline-block overflow-hidden rounded-2xl md:w-3/4 mx-auto shadow-2xl transition-transform hover:-translate-y-1"
          >
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent z-10 transition-opacity opacity-80 group-hover:opacity-60"></div>
            <Image
              src="/web images/Recent Work.png"
              alt="Featured Project"
              className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
              width={500}
              height={500}
            />
            <div className="absolute bottom-0 left-0 p-8 md:p-12 text-left z-20">
              <span className="inline-block px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded mb-3">
                Featured
              </span>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                E-Commerce Scalability Overhaul
              </h3>
              <p className="text-gray-300 mb-6 max-w-md hidden md:block">
                Reduced website load times by 40% and improved Core Web Vitals
                through Next.js performance optimization for a high-traffic
                eCommerce retail client.
              </p>
              <span className="inline-flex items-center text-white font-bold">
                View Case Study <ArrowUpRight size={18} className="ml-2" />
              </span>
            </div>
          </Link>

          <div className="mt-12">
            <Link
              href="/projects"
              className="text-gray-900 font-bold hover:text-blue-600 transition-colors inline-flex items-center"
            >
              See all projects <ArrowRight size={18} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* --- FINAL CTA --- */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Ready to scale your digital presence?
          </h2>
          <p className="text-xl text-gray-600 mb-10">
            {`Whether you need a full-stack web application, a digital marketing audit, or hands-on developer training for you or your team, I’m ready to help you build scalable, high-performing, and business-driven solutions.`}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/contact"
              className="px-8 py-4 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
            >
              Hire Me Now
            </Link>
            <Link
              href="/services"
              className="px-8 py-4 bg-white text-gray-900 border border-gray-200 rounded-lg font-bold hover:bg-gray-50 transition-colors"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;


