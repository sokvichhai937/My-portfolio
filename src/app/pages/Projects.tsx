import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { Github, ExternalLink, Filter } from "lucide-react";
import { projects } from "../data/projects";

export default function Projects() {
  const [filter, setFilter] = useState<
    "all" | "web" | "fullstack" | "opensource"
  >("all");

  const filteredProjects =
    filter === "all" ? projects : projects.filter((p) => p.category === filter);

  const filterButtons = [
    { value: "all", label: "All Projects" },
    { value: "fullstack", label: "Full-Stack" },
    { value: "opensource", label: "Open Source" },
    { value: "web", label: "Web Apps" },
  ] as const;

  return (
    <div className="min-h-screen py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="text-5xl font-mono mb-4">
            My <span className="text-[#22d3ee]">Work</span>
          </h1>
          <p className="text-xl text-[#a1a1aa] max-w-3xl">
            A collection of production applications, open-source contributions,
            and technical experiments. Each project showcases different aspects
            of modern web development.
          </p>
        </motion.div>

        {/* Filter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8"
        >
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-2 text-[#a1a1aa]">
              <Filter className="w-4 h-4" />
              <span className="font-mono text-sm">Filter:</span>
            </div>
            {filterButtons.map((btn) => (
              <button
                key={btn.value}
                onClick={() => setFilter(btn.value)}
                className={`px-4 py-2 rounded-lg font-mono text-sm transition-all ${
                  filter === btn.value
                    ? "bg-[#22d3ee] text-[#0a0a0a]"
                    : "bg-[#18181b] text-[#a1a1aa] hover:text-[#e4e4e7] border border-[#27272a] hover:border-[#22d3ee]/30"
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16">
            <p className="text-[#a1a1aa] font-mono">
              No projects found in this category.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function ProjectCard({ project }: { project: any }) {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/projects/${project.id}`);
  };

  return (
    <div
      onClick={handleCardClick}
      className="bg-[#18181b] border border-[#27272a] rounded-lg p-6 h-full hover:border-[#22d3ee]/30 transition-all hover:shadow-lg hover:shadow-[#22d3ee]/5 cursor-pointer group"
    >
      {/* Category Badge */}
      <div className="mb-4">
        <span
          className={`px-2 py-1 rounded text-xs font-mono ${
            project.category === "fullstack"
              ? "bg-[#22d3ee]/10 text-[#22d3ee]"
              : project.category === "opensource"
                ? "bg-[#a78bfa]/10 text-[#a78bfa]"
                : "bg-[#6ee7b7]/10 text-[#6ee7b7]"
          }`}
        >
          {project.category === "fullstack"
            ? "Full-Stack"
            : project.category === "opensource"
              ? "Open Source"
              : "Web App"}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-xl font-mono mb-3 group-hover:text-[#22d3ee] transition-colors">
        {project.title}
      </h3>

      {/* Description */}
      <p className="text-[#a1a1aa] text-sm mb-4 line-clamp-3">
        {project.description}
      </p>

      {/* Tech Stack */}
      <div className="flex flex-wrap gap-2 mb-4">
        {project.techStack.slice(0, 4).map((tech) => (
          <span
            key={tech}
            className="px-2 py-1 bg-[#27272a] rounded text-xs font-mono text-[#a1a1aa]"
          >
            {tech}
          </span>
        ))}
        {project.techStack.length > 4 && (
          <span className="px-2 py-1 text-xs font-mono text-[#71717a]">
            +{project.techStack.length - 4} more
          </span>
        )}
      </div>

      {/* Links */}
      <div className="flex items-center gap-4 pt-4 border-t border-[#27272a]">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="flex items-center gap-2 text-sm font-mono text-[#a1a1aa] hover:text-[#22d3ee] transition-colors"
        >
          <Github className="w-4 h-4" />
          Code
        </a>
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="flex items-center gap-2 text-sm font-mono text-[#a1a1aa] hover:text-[#22d3ee] transition-colors"
        >
          <ExternalLink className="w-4 h-4" />
          Demo
        </a>
      </div>
    </div>
  );
}
