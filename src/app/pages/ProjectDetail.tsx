import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowLeft,
  Github,
  ExternalLink,
  Gauge,
  Clock,
  TrendingUp,
} from "lucide-react";
import { projects } from "../data/projects";
import CodeBlock from "../components/CodeBlock";

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  return (
    <div className="min-h-screen py-24">
      <div className="max-w-5xl mx-auto px-6">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-[#a1a1aa] hover:text-[#22d3ee] transition-colors font-mono text-sm mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Projects
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-12"
        >
          <div className="mb-4">
            <span
              className={`px-3 py-1 rounded text-sm font-mono ${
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

          <h1 className="text-4xl lg:text-5xl font-mono mb-4">
            {project.title}
          </h1>

          <p className="text-xl text-[#a1a1aa] mb-6">{project.description}</p>

          {/* Links */}
          <div className="flex gap-4">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-[#18181b] border border-[#27272a] rounded-lg font-mono text-sm hover:border-[#22d3ee] hover:text-[#22d3ee] transition-colors"
            >
              <Github className="w-4 h-4" />
              View Code
            </a>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-[#22d3ee] text-[#0a0a0a] rounded-lg font-mono text-sm hover:bg-[#06b6d4] transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Live Demo
            </a>
          </div>
        </motion.div>

        {/* Tech Stack */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-mono mb-4 text-[#22d3ee]">Tech Stack</h2>
          <div className="flex flex-wrap gap-3">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-[#18181b] border border-[#27272a] rounded-lg font-mono text-sm hover:border-[#22d3ee]/30 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.section>

        {/* The Challenge */}
        {project.challenge && (
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-mono mb-4 text-[#22d3ee]">
              The Challenge
            </h2>
            <div className="bg-[#18181b] border border-[#27272a] rounded-lg p-6">
              <p className="text-[#a1a1aa] leading-relaxed">
                {project.challenge}
              </p>
            </div>
          </motion.section>
        )}

        {/* System Architecture */}
        {project.architecture && (
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-mono mb-4 text-[#22d3ee]">
              System Architecture
            </h2>
            <div className="bg-[#18181b] border border-[#27272a] rounded-lg p-6">
              <p className="text-[#a1a1aa] leading-relaxed">
                {project.architecture}
              </p>
            </div>
          </motion.section>
        )}

        {/* Code Highlight */}
        {project.codeHighlight && (
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-mono mb-4 text-[#22d3ee]">
              Code Highlight
            </h2>
            <div className="mb-3">
              <span className="text-[#a1a1aa] font-mono text-sm">
                {project.codeHighlight.title}
              </span>
            </div>
            <CodeBlock
              language={project.codeHighlight.language}
              code={project.codeHighlight.code}
            />
          </motion.section>
        )}

        {/* Performance Metrics */}
        {project.performance && (
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-mono mb-6 text-[#22d3ee]">
              Performance Metrics
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {/* Lighthouse Score */}
              <div className="bg-[#18181b] border border-[#27272a] rounded-lg p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-[#22d3ee]/10 rounded-lg">
                    <Gauge className="w-5 h-5 text-[#22d3ee]" />
                  </div>
                  <span className="font-mono text-sm text-[#a1a1aa]">
                    Lighthouse Score
                  </span>
                </div>
                <div className="text-3xl font-mono text-[#22d3ee]">
                  {project.performance.lighthouse}/100
                </div>
              </div>

              {/* Load Time */}
              <div className="bg-[#18181b] border border-[#27272a] rounded-lg p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-[#a78bfa]/10 rounded-lg">
                    <Clock className="w-5 h-5 text-[#a78bfa]" />
                  </div>
                  <span className="font-mono text-sm text-[#a1a1aa]">
                    Load Time
                  </span>
                </div>
                <div className="text-3xl font-mono text-[#a78bfa]">
                  {project.performance.loadTime}
                </div>
              </div>

              {/* Scalability */}
              <div className="bg-[#18181b] border border-[#27272a] rounded-lg p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-[#6ee7b7]/10 rounded-lg">
                    <TrendingUp className="w-5 h-5 text-[#6ee7b7]" />
                  </div>
                  <span className="font-mono text-sm text-[#a1a1aa]">
                    Scalability
                  </span>
                </div>
                <div className="text-2xl font-mono text-[#6ee7b7]">
                  {project.performance.scalability}
                </div>
              </div>
            </div>
          </motion.section>
        )}

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="bg-gradient-to-br from-[#22d3ee]/5 to-[#a78bfa]/5 border border-[#22d3ee]/20 rounded-lg p-8 text-center"
        >
          <h3 className="text-2xl font-mono mb-3">
            Interested in working together?
          </h3>
          <p className="text-[#a1a1aa] mb-6">
            I'm available for freelance projects and full-time opportunities.
          </p>
          <Link
            to="/contact"
            className="inline-block px-6 py-3 bg-[#22d3ee] text-[#0a0a0a] rounded-lg font-mono hover:bg-[#06b6d4] transition-colors"
          >
            Get in Touch
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
