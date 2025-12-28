"use client"

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle,
  FileText,
  Layout,
  Code,
  HelpCircle,
  MessageCircle,
  Mail,
  ShieldCheck,
  Star,
  Download,
  ArrowRight,
} from "lucide-react";
import SEOHead from "../components/SEOHead";
import { DIGITAL_PRODUCT, PERSONAL_INFO } from "../constants";

const Resources: React.FC = () => {
  const [showSticky, setShowSticky] = useState(false);
  const [activeTab, setActiveTab] = useState<"preview" | "code">("preview");

  // Handle Sticky CTA visibility on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 600) {
        setShowSticky(true);
      } else {
        setShowSticky(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToPurchase = () => {
    document
      .getElementById("purchase-section")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <SEOHead
        title={DIGITAL_PRODUCT.title}
        description={DIGITAL_PRODUCT.description}
      />

      {/* --- 1. HERO SECTION --- */}
      <section className="relative pt-32 pb-20 bg-linear-to-b from-gray-50 to-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:w-1/2"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold uppercase tracking-wide mb-6">
                <Star size={14} className="fill-blue-700" /> Best Seller
              </div>
              <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
                {DIGITAL_PRODUCT.title}
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                {DIGITAL_PRODUCT.subtitle}
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-4">
                <button
                  onClick={scrollToPurchase}
                  className="w-full sm:w-auto px-8 py-4 bg-gray-900 text-white rounded-xl font-bold hover:bg-black transition-all shadow-xl shadow-gray-200 flex items-center justify-center gap-2"
                >
                  Get Instant Access <ArrowRight size={18} />
                </button>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <ShieldCheck size={18} className="text-green-500" />
                  <span>Verified by 500+ Freelancers</span>
                </div>
              </div>
            </motion.div>

            {/* Product Visual */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:w-1/2 relative"
            >
              <div className="absolute inset-0 bg-blue-600 rounded-2xl rotate-3 opacity-10 scale-95 blur-2xl"></div>
              <div className="relative bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden group">
                {/* Mockup Header */}
                <div className="bg-gray-100 border-b border-gray-200 px-4 py-3 flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                {/* Mockup Body */}
                <div className="aspect-4/3 bg-gray-50 flex items-center justify-center relative">
                  <img
                    src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                    alt="Dashboard Preview"
                    className="object-cover w-full h-full opacity-90 group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-gray-900/50 to-transparent flex items-end p-8">
                    <div className="text-white">
                      <p className="font-mono text-sm opacity-80">
                        v2.4.0 Release
                      </p>
                      <p className="font-bold text-2xl">
                        Freelance OS Dashboard
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- 2. WHAT'S INCLUDED (Grid) --- */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">
              What You'll Get
            </h2>
            <p className="text-gray-600 mt-2">
              Everything you need to streamline your workflow.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {DIGITAL_PRODUCT.includedItems.map((item, idx) => (
              <div
                key={idx}
                className="p-6 bg-gray-50 rounded-xl border border-gray-100 hover:border-blue-200 transition-colors"
              >
                <div className="w-10 h-10 bg-white rounded-lg shadow-sm flex items-center justify-center mb-4 text-blue-600">
                  {item.format.includes("Source") ? (
                    <Code size={20} />
                  ) : item.format.includes("fig") ? (
                    <Layout size={20} />
                  ) : (
                    <FileText size={20} />
                  )}
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{item.name}</h3>
                <span className="text-xs font-mono text-gray-500 bg-gray-200 px-2 py-1 rounded">
                  {item.format}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 3. PREVIEW & BENEFITS --- */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Features List */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Stop Trading Time for Money
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                This system isn't just a template; it's the exact framework I
                used to scale from $50/hr to $15k projects. It removes the
                administrative burden so you can focus on coding.
              </p>

              <ul className="space-y-4">
                {DIGITAL_PRODUCT.features.map((feature, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-center text-gray-800"
                  >
                    <CheckCircle
                      size={20}
                      className="text-green-500 mr-3 shrink-0"
                    />
                    <span className="font-medium">{feature}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Interactive Preview Tabs */}
            <div className="bg-white p-2 rounded-2xl shadow-xl border border-gray-200">
              <div className="flex space-x-2 mb-4 p-2 bg-gray-100 rounded-xl">
                <button
                  onClick={() => setActiveTab("preview")}
                  className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors ${
                    activeTab === "preview"
                      ? "bg-white shadow-sm text-gray-900"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  Visual Preview
                </button>
                <button
                  onClick={() => setActiveTab("code")}
                  className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors ${
                    activeTab === "code"
                      ? "bg-white shadow-sm text-gray-900"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  Code Structure
                </button>
              </div>

              <div className="bg-gray-900 rounded-xl overflow-hidden aspect-video relative">
                <AnimatePresence mode="wait">
                  {activeTab === "preview" ? (
                    <motion.img
                      key="img"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                      className="w-full h-full object-cover opacity-80"
                      alt="Preview"
                    />
                  ) : (
                    <motion.div
                      key="code"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="p-6 text-xs font-mono text-gray-300 leading-relaxed overflow-hidden"
                    >
                      <span className="text-purple-400">const</span>{" "}
                      <span className="text-blue-400">ProjectWorkflow</span> =
                      () ={">"} {"{"}
                      <br />
                      &nbsp;&nbsp;<span className="text-purple-400">
                        const
                      </span>{" "}
                      [status, setStatus] ={" "}
                      <span className="text-yellow-300">useState</span>(
                      <span className="text-green-300">'onboarding'</span>);
                      <br />
                      <br />
                      &nbsp;&nbsp;
                      <span className="text-gray-500">
                        // Automates client intro emails
                      </span>
                      <br />
                      &nbsp;&nbsp;
                      <span className="text-purple-400">useEffect</span>(() =
                      {">"} {"{"}
                      <br />
                      &nbsp;&nbsp;&nbsp;&nbsp;
                      <span className="text-blue-400">sendWelcomePack</span>
                      (client);
                      <br />
                      &nbsp;&nbsp;{"}"}, []);
                      <br />
                      <br />
                      &nbsp;&nbsp;
                      <span className="text-purple-400">return</span> (
                      <br />
                      &nbsp;&nbsp;&nbsp;&nbsp;{"<"}
                      <span className="text-red-400">Dashboard</span> data={"{"}
                      analytics{"}"} /{"<"}
                      <br />
                      &nbsp;&nbsp;);
                      <br />
                      {"}"}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- 4. PRICING & TRUST --- */}
      <section className="py-20 bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-900 rounded-3xl p-1 text-center shadow-2xl relative overflow-hidden">
            <div className="bg-linear-to-br from-gray-800 to-gray-900 rounded-[22px] px-8 py-16 relative z-10">
              <h2 className="text-3xl font-bold text-white mb-4">
                Invest in Your Process
              </h2>
              <p className="text-gray-400 mb-8">
                One-time payment. Lifetime updates. Unlimited commercial use.
              </p>

              <div className="text-6xl font-extrabold text-white mb-2">
                {DIGITAL_PRODUCT.price}
              </div>
              <div className="text-sm text-gray-500 mb-8 uppercase tracking-widest line-through decoration-red-500 decoration-2">
                Standard Price $199
              </div>

              <button
                onClick={scrollToPurchase}
                className="px-10 py-4 bg-white text-gray-900 text-lg rounded-full font-bold hover:bg-gray-100 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-white/20"
              >
                Buy Now & Download
              </button>

              <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-gray-400">
                <span className="flex items-center gap-2">
                  <CheckCircle size={14} /> Instant Delivery
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle size={14} /> Secure Payment
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle size={14} /> Invoice Included
                </span>
              </div>
            </div>

            {/* Decorative BG */}
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          </div>

          {/* Creator Note */}
          <div className="mt-16 text-center max-w-2xl mx-auto">
            <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto mb-4 overflow-hidden">
              <img
                src={`https://ui-avatars.com/api/?name=${PERSONAL_INFO.name}&background=0D8ABC&color=fff`}
                alt="Creator"
              />
            </div>
            <p className="text-gray-600 italic">
              "I built this because I was tired of reinventing the wheel for
              every freelance client. This system saved me 20+ hours per
              project. I hope it does the same for you."
            </p>
            <p className="text-gray-900 font-bold mt-2">
              - {PERSONAL_INFO.name}
            </p>
          </div>
        </div>
      </section>

      {/* --- 5. FAQ --- */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {DIGITAL_PRODUCT.faqs.map((faq, idx) => (
              <details
                key={idx}
                className="group bg-white p-6 rounded-xl border border-gray-200 cursor-pointer"
              >
                <summary className="flex justify-between items-center font-bold text-gray-900 list-none">
                  {faq.question}
                  <span className="transition group-open:rotate-180">
                    <HelpCircle size={20} className="text-gray-400" />
                  </span>
                </summary>
                <p className="text-gray-600 mt-4 leading-relaxed pl-1">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* --- 6. PURCHASE / CONTACT SECTION --- */}
      <section id="purchase-section" className="py-24 bg-white relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block p-3 bg-green-50 text-green-700 rounded-full mb-6">
            <Download size={24} />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            To purchase <strong>{DIGITAL_PRODUCT.title}</strong>, simply contact
            me via WhatsApp or Email. I will send you the payment link and file
            delivery instantly.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <a
              href={`https://wa.me/?text=Hi%20${
                PERSONAL_INFO.name
              },%20I'm%20interested%20in%20buying%20the%20${encodeURIComponent(
                DIGITAL_PRODUCT.title
              )}`}
              target="_blank"
              rel="noreferrer"
              className="flex flex-col items-center justify-center p-8 bg-[#25D366]/10 border border-[#25D366]/20 rounded-2xl hover:bg-[#25D366]/20 transition-colors group"
            >
              <MessageCircle
                size={40}
                className="text-[#25D366] mb-4 group-hover:scale-110 transition-transform"
              />
              <h3 className="text-xl font-bold text-gray-900">WhatsApp</h3>
              <p className="text-sm text-gray-600 mt-2">
                Fastest response. Instant chat.
              </p>
              <span className="mt-6 px-6 py-2 bg-[#25D366] text-white rounded-full font-bold text-sm">
                Chat Now
              </span>
            </a>

            <a
              href={`mailto:${PERSONAL_INFO.email}?subject=Purchase Request: ${DIGITAL_PRODUCT.title}&body=Hi ${PERSONAL_INFO.name}, I would like to purchase the ${DIGITAL_PRODUCT.title}. Please send me the payment details.`}
              className="flex flex-col items-center justify-center p-8 bg-blue-50 border border-blue-100 rounded-2xl hover:bg-blue-100 transition-colors group"
            >
              <Mail
                size={40}
                className="text-blue-600 mb-4 group-hover:scale-110 transition-transform"
              />
              <h3 className="text-xl font-bold text-gray-900">Email</h3>
              <p className="text-sm text-gray-600 mt-2">
                Receive invoice & download link.
              </p>
              <span className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-full font-bold text-sm">
                Send Email
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* --- STICKY CTA BOTTOM BAR --- */}
      <AnimatePresence>
        {showSticky && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-4 left-0 right-0 z-40 px-4"
          >
            <div className="max-w-4xl mx-auto bg-gray-900 text-white p-4 rounded-xl shadow-2xl flex items-center justify-between border border-gray-700">
              <div className="hidden sm:block">
                <div className="font-bold text-sm text-gray-300">
                  {DIGITAL_PRODUCT.title}
                </div>
                <div className="font-bold text-xl">{DIGITAL_PRODUCT.price}</div>
              </div>
              <div className="sm:hidden font-bold text-lg">
                {DIGITAL_PRODUCT.price}
              </div>

              <button
                onClick={scrollToPurchase}
                className="px-6 py-2 bg-white text-gray-900 rounded-lg font-bold text-sm hover:bg-gray-100 transition-colors"
              >
                Buy Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Resources;
