"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SEOHead from "../components/SEOHead";
import ProjectCard from "../components/ProjectCard";
import { PROJECTS } from "../constants";

const filterCategories = ["All", "Web App", "Marketing", "Training"] as const;
type FilterCategory = (typeof filterCategories)[number];

const Projects: React.FC = () => {
  const [filter, setFilter] = useState<FilterCategory>("All");

  const filteredProjects =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  return (
    <>
      <SEOHead
        title="Projects"
        description="Explore the portfolio of web applications, marketing campaigns, and training modules created by Sadaf Shahab."
      />

      <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Featured Projects
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            A selection of work across full stack development, digital strategy,
            and educational content.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex justify-center flex-wrap gap-4 mb-12">
          {filterCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === cat
                  ? "bg-gray-900 text-white shadow-lg scale-105"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-gray-400 hover:text-gray-900"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            No projects found in this category.
          </div>
        )}
      </div>
    </>
  );
};

export default Projects;
