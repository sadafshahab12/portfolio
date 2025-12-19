"use client";
import React from "react";
import { motion } from "framer-motion";
import SEOHead from "../components/SEOHead";
import SkillBar from "../components/SkillBar";
import { SKILLS } from "../constants";

const About: React.FC = () => {
  return (
    <>
      <SEOHead
        title="About Me"
        description="Learn about Sadaf Shahab's journey as a Full Stack Developer, Marketing Executive, and Technical Trainer."
      />

      <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
              Code, Strategy, and <br />
              <span className="text-blue-600">Education.</span>
            </h1>

            <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
              <p>
                I am <strong>Sadaf Shahab</strong>, a multifaceted tech
                professional bridging the gap between{" "}
                <strong>engineering and business growth</strong>. I specialize
                in building{" "}
                <strong>
                  robust, scalable, and high-performance web applications
                </strong>{" "}
                that solve real business problems.
              </p>
              <p>
                As a <strong>Full Stack Developer</strong>, I work with modern
                JavaScript ecosystems and frameworks including{" "}
                <strong>
                  Next.js, React.js, TypeScript, Node.js, Express.js, MongoDB,
                  Tailwind CSS, and Bootstrap
                </strong>
                . I also have experience with <strong>Python</strong>, allowing
                me to build versatile applications tailored to client needs. My
                focus isn’t just on writing code—I{" "}
                <strong>architect solutions</strong> that are efficient,
                scalable, and secure.
              </p>
              <p>
                In my role as a <strong>Digital Marketing Executive</strong>, I
                combine technical expertise with business insight. I understand{" "}
                <strong>
                  SEO, user behavior, conversion optimization, and content
                  strategies
                </strong>
                , ensuring that the applications I build are not only functional
                but also <strong>discoverable and market-ready</strong>.
              </p>
              <p>
                I am also a passionate{" "}
                <strong>Full Stack Development Trainer</strong>, mentoring
                students and corporate teams by breaking down complex technical
                concepts into{" "}
                <strong>practical, actionable learning experiences</strong>.
              </p>
              <p className="font-medium text-gray-900">
                Whether {`it’s`}{" "}
                <strong>
                  deploying a microservice, optimizing landing pages for Core
                  Web Vitals, building responsive full-stack apps, or teaching
                  aspiring developers
                </strong>
                , I bring{" "}
                <strong>
                  100% focus, expertise, and a results-driven approach
                </strong>
                .
              </p>
            </div>
          </motion.div>

          {/* Skills Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-8">
              Technical Proficiency
            </h2>

            <div className="space-y-2">
              {SKILLS.map((skill, index) => (
                <SkillBar key={skill.name} skill={skill} index={index} />
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-gray-100">
              <h3 className="text-lg font-bold mb-4">Core Competencies</h3>
              <ul className="grid grid-cols-2 gap-4">
                {[
                  "Web Architecture",
                  "SEO Strategy",
                  "Team Leadership",
                  "Public Speaking",
                  "UI/UX Principles",
                  "Agile Methodology",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center text-gray-600 text-sm"
                  >
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default About;
