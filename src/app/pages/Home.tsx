import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Code2, Rocket, Zap } from "lucide-react";
import TerminalHero from "../components/TerminalHero";

export default function Home() {
  const stats = [
    { icon: Code2, label: "Projects Shipped", value: "50+" },
    { icon: Zap, label: "Performance Score", value: "98/100" },
    { icon: Rocket, label: "Years Experience", value: "5+" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block mb-4">
              <span className="px-3 py-1 bg-[#22d3ee]/10 border border-[#22d3ee]/20 rounded-full text-[#22d3ee] text-sm font-mono">
                Available for freelance
              </span>
            </div>

            <h1 className="text-5xl lg:text-6xl font-mono mb-6">
              Building <span className="text-[#22d3ee]">high-performance</span>{" "}
              web applications
            </h1>

            <p className="text-xl text-[#a1a1aa] mb-8 leading-relaxed">
              Full-stack developer specializing in React, Node.js, and cloud
              architecture. I create scalable solutions that prioritize
              performance, maintainability, and user experience.
            </p>

            {/* CTAs */}
            <div className="flex gap-4">
              <Link
                to="/projects"
                className="group px-6 py-3 bg-[#22d3ee] text-[#0a0a0a] rounded-lg font-mono hover:bg-[#06b6d4] transition-colors flex items-center gap-2"
              >
                View Projects
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                to="/contact"
                className="px-6 py-3 border border-[#27272a] rounded-lg font-mono hover:border-[#22d3ee] hover:text-[#22d3ee] transition-colors"
              >
                Hire Me
              </Link>
            </div>
          </motion.div>

          {/* Right: Terminal Component */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <TerminalHero />
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              className="bg-[#18181b] border border-[#27272a] rounded-lg p-6 hover:border-[#22d3ee]/30 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-[#22d3ee]/10 rounded-lg">
                  <stat.icon className="w-6 h-6 text-[#22d3ee]" />
                </div>
                <div>
                  <div className="text-3xl font-mono mb-1">{stat.value}</div>
                  <div className="text-sm text-[#a1a1aa] font-mono">
                    {stat.label}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Work Preview */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-mono">
              Featured <span className="text-[#22d3ee]">Projects</span>
            </h2>
            <Link
              to="/projects"
              className="font-mono text-sm text-[#a1a1aa] hover:text-[#22d3ee] transition-colors flex items-center gap-2"
            >
              View all
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Featured Project 1 */}
            <div className="group bg-[#18181b] border border-[#27272a] rounded-lg p-6 hover:border-[#22d3ee]/30 transition-all">
              <div className="mb-4">
                <span className="px-2 py-1 bg-[#22d3ee]/10 rounded text-xs font-mono text-[#22d3ee]">
                  Full-Stack
                </span>
              </div>
              <h3 className="text-xl font-mono mb-2 group-hover:text-[#22d3ee] transition-colors">
                Real-Time Collaboration Platform
              </h3>
              <p className="text-[#a1a1aa] mb-4 text-sm">
                WebSocket-based collaborative workspace with live editing and
                presence indicators.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {["TypeScript", "WebSocket", "Redis"].map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 bg-[#27272a] rounded text-xs font-mono text-[#a1a1aa]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <Link
                to="/projects/realtime-collab-platform"
                className="inline-flex items-center gap-2 text-sm font-mono text-[#22d3ee] hover:gap-3 transition-all"
              >
                View Details
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Featured Project 2 */}
            <div className="group bg-[#18181b] border border-[#27272a] rounded-lg p-6 hover:border-[#22d3ee]/30 transition-all">
              <div className="mb-4">
                <span className="px-2 py-1 bg-[#a78bfa]/10 rounded text-xs font-mono text-[#a78bfa]">
                  Open Source
                </span>
              </div>
              <h3 className="text-xl font-mono mb-2 group-hover:text-[#22d3ee] transition-colors">
                GraphQL API Gateway
              </h3>
              <p className="text-[#a1a1aa] mb-4 text-sm">
                High-performance gateway with schema stitching and intelligent
                caching.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {["GraphQL", "Apollo", "TypeScript"].map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 bg-[#27272a] rounded text-xs font-mono text-[#a1a1aa]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <Link
                to="/projects/graphql-api-gateway"
                className="inline-flex items-center gap-2 text-sm font-mono text-[#22d3ee] hover:gap-3 transition-all"
              >
                View Details
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Tech Philosophy Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="bg-gradient-to-br from-[#22d3ee]/5 to-[#a78bfa]/5 border border-[#22d3ee]/20 rounded-lg p-8"
        >
          <h2 className="text-2xl font-mono mb-6">
            My <span className="text-[#22d3ee]">Approach</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-mono text-[#22d3ee] mb-2">
                Performance First
              </h3>
              <p className="text-sm text-[#a1a1aa]">
                Every millisecond matters. I optimize bundle sizes, implement
                code splitting, and ensure {"<"}98 Lighthouse scores.
              </p>
            </div>
            <div>
              <h3 className="font-mono text-[#22d3ee] mb-2">Type Safety</h3>
              <p className="text-sm text-[#a1a1aa]">
                TypeScript everywhere. Strong typing catches bugs before they
                reach production and improves developer experience.
              </p>
            </div>
            <div>
              <h3 className="font-mono text-[#22d3ee] mb-2">
                Scalable Architecture
              </h3>
              <p className="text-sm text-[#a1a1aa]">
                Building for growth. Microservices, event-driven systems, and
                cloud-native patterns that scale horizontally.
              </p>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
