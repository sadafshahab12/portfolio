import React from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { BsGithub } from "react-icons/bs";
import Image from "next/image";
import Link from "next/link";
import { Project } from "../projects/types";

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  // Determine image URL (use small format if available)
  const imgUrl = project.ProjectImage.url

  // Full URL for Next.js Image
  const src = `${process.env.NEXT_PUBLIC_STRAPI_BASED_URL}${imgUrl}`;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100 flex flex-col h-full"
    >
      {/* Project Image */}
      <div className="relative h-48 overflow-hidden group">
        <Image
          src={src}
          alt={project.ProjectImage. alternativeText ?? project.title}
          width={500}
          height={300}
          loading="eager"
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
          {/* Live Demo */}
          <Link href={project.LiveLink} target="_blank">
            <div className="p-2 bg-white rounded-full hover:bg-gray-100 transition-colors">
              <ExternalLink size={20} className="text-gray-900" />
            </div>
          </Link>

          {/* GitHub Repo */}
          <Link href={project.RepoUrl} target="_blank">
            <div className="p-2 bg-white rounded-full hover:bg-gray-100 transition-colors">
              <BsGithub size={20} className="text-gray-900" />
            </div>
          </Link>
        </div>
      </div>

      {/* Project Info */}
      <div className="p-6 flex flex-col grow">
        <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-2">
          {project.category}
        </span>
        <h3 className="text-xl font-bold text-gray-900 mb-2">
          {project.title}
        </h3>
        <p className="text-gray-600 text-sm mb-4 grow leading-relaxed">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.TechStack.map((tech) => (
            <span
              key={tech.TechName}
              className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md font-medium"
            >
              {tech.TechName}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
