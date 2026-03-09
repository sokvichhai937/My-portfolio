import { Link, Outlet, useLocation } from "react-router-dom";
import { Terminal, Github, Linkedin, Code2 } from "lucide-react";
import { motion } from "motion/react";

export default function Root() {
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/projects", label: "Projects" },
    { path: "/about", label: "About" },
    { path: "/contact", label: "Contact" },
  ];

  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#e4e4e7]">
      {/* Header/Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-[#27272a] bg-[#0a0a0a]/80 backdrop-blur-md">
        <nav className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <Terminal className="w-6 h-6 text-[#22d3ee] group-hover:text-[#06b6d4] transition-colors" />
              <span className="font-mono text-lg">
                <span className="text-[#22d3ee]">dev</span>
                <span className="text-[#e4e4e7]">.portfolio</span>
              </span>
            </Link>

            {/* Navigation Links */}
            <div className="flex items-center gap-8">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="relative font-mono text-sm"
                >
                  <span
                    className={`transition-colors ${
                      isActive(item.path)
                        ? "text-[#22d3ee]"
                        : "text-[#a1a1aa] hover:text-[#e4e4e7]"
                    }`}
                  >
                    {item.label}
                  </span>
                  {isActive(item.path) && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#22d3ee]"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </Link>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <a
                href="https://github.com/yourusername"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#a1a1aa] hover:text-[#22d3ee] transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com/in/yourusername"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#a1a1aa] hover:text-[#22d3ee] transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://stackoverflow.com/users/yourid"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#a1a1aa] hover:text-[#22d3ee] transition-colors"
                aria-label="Stack Overflow"
              >
                <Code2 className="w-5 h-5" />
              </a>
            </div>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="pt-16">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-[#27272a] mt-32">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between text-sm text-[#71717a]">
            <p className="font-mono">
              © 2026 <span className="text-[#22d3ee]">YourName</span>. Built
              with React + TypeScript.
            </p>
            <p className="font-mono">Performance optimized • A11y compliant</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
