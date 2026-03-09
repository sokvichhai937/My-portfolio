import { motion } from 'motion/react';
import { Code2, Database, Cloud, Wrench, CheckCircle } from 'lucide-react';

export default function About() {
  const skills = {
    languages: ['TypeScript', 'JavaScript', 'Python', 'Go', 'SQL'],
    frameworks: ['React', 'Vue', 'Node.js', 'Express', 'Next.js', 'NestJS'],
    devtools: ['Docker', 'Kubernetes', 'AWS', 'GitHub Actions', 'Terraform', 'Redis'],
  };

  const experience = [
    {
      period: '2023 - Present',
      role: 'Senior Full-Stack Engineer',
      company: 'Tech Innovations Inc.',
      highlights: [
        'Architected and deployed a microservices platform processing 10M+ requests/day',
        'Reduced API response time by 65% through Redis caching and query optimization',
        'Led migration from monolith to event-driven architecture using Kafka',
        'Mentored 5 junior developers on TypeScript and clean code principles',
      ],
    },
    {
      period: '2021 - 2023',
      role: 'Full-Stack Developer',
      company: 'Digital Solutions Co.',
      highlights: [
        'Built real-time collaboration features using WebSockets and operational transform',
        'Implemented CI/CD pipelines reducing deployment time from 2hrs to 15min',
        'Developed GraphQL API gateway unifying 8 microservices',
        'Achieved 98+ Lighthouse scores across all production applications',
      ],
    },
    {
      period: '2019 - 2021',
      role: 'Frontend Engineer',
      company: 'Creative Web Studio',
      highlights: [
        'Created reusable React component library adopted by 12+ internal projects',
        'Optimized bundle sizes resulting in 40% faster page loads',
        'Established TypeScript standards and migration path for legacy codebase',
        'Collaborated with design team to implement pixel-perfect, accessible UIs',
      ],
    },
  ];

  return (
    <div className="min-h-screen py-24">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h1 className="text-5xl font-mono mb-6">
            About <span className="text-[#22d3ee]">Me</span>
          </h1>
          <div className="prose prose-invert max-w-none">
            <p className="text-xl text-[#a1a1aa] leading-relaxed mb-4">
              I'm a full-stack developer with a passion for building high-performance, scalable web applications.
              With over 5 years of experience, I specialize in modern JavaScript ecosystems, cloud architecture,
              and developer tooling.
            </p>
            <p className="text-xl text-[#a1a1aa] leading-relaxed">
              My approach combines deep technical knowledge with a focus on user experience and code quality.
              I believe in writing maintainable code, comprehensive testing, and continuous learning.
            </p>
          </div>
        </motion.div>

        {/* Skills Section */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-mono mb-8 text-[#22d3ee]">Technical Skills</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {/* Languages */}
            <div className="bg-[#18181b] border border-[#27272a] rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-[#22d3ee]/10 rounded-lg">
                  <Code2 className="w-5 h-5 text-[#22d3ee]" />
                </div>
                <h3 className="font-mono text-lg">Languages</h3>
              </div>
              <div className="space-y-2">
                {skills.languages.map((skill) => (
                  <div key={skill} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#22d3ee]" />
                    <span className="font-mono text-sm text-[#a1a1aa]">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Frameworks */}
            <div className="bg-[#18181b] border border-[#27272a] rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-[#a78bfa]/10 rounded-lg">
                  <Database className="w-5 h-5 text-[#a78bfa]" />
                </div>
                <h3 className="font-mono text-lg">Frameworks</h3>
              </div>
              <div className="space-y-2">
                {skills.frameworks.map((skill) => (
                  <div key={skill} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#a78bfa]" />
                    <span className="font-mono text-sm text-[#a1a1aa]">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* DevTools */}
            <div className="bg-[#18181b] border border-[#27272a] rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-[#6ee7b7]/10 rounded-lg">
                  <Wrench className="w-5 h-5 text-[#6ee7b7]" />
                </div>
                <h3 className="font-mono text-lg">DevTools</h3>
              </div>
              <div className="space-y-2">
                {skills.devtools.map((skill) => (
                  <div key={skill} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#6ee7b7]" />
                    <span className="font-mono text-sm text-[#a1a1aa]">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        {/* Experience Timeline */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-mono mb-8 text-[#22d3ee]">Experience</h2>

          <div className="space-y-8">
            {experience.map((job, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                className="relative"
              >
                {/* Timeline Line */}
                {index < experience.length - 1 && (
                  <div className="absolute left-0 top-12 bottom-0 w-[2px] bg-[#27272a] ml-2" />
                )}

                <div className="flex gap-6">
                  {/* Timeline Dot */}
                  <div className="relative">
                    <div className="w-5 h-5 rounded-full bg-[#22d3ee] border-4 border-[#0a0a0a] z-10 relative" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 pb-8">
                    <div className="bg-[#18181b] border border-[#27272a] rounded-lg p-6 hover:border-[#22d3ee]/30 transition-colors">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-xl font-mono mb-1">{job.role}</h3>
                          <p className="text-[#a1a1aa] font-mono text-sm">{job.company}</p>
                        </div>
                        <span className="px-3 py-1 bg-[#22d3ee]/10 rounded text-xs font-mono text-[#22d3ee] whitespace-nowrap">
                          {job.period}
                        </span>
                      </div>

                      <ul className="space-y-2">
                        {job.highlights.map((highlight, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 text-[#22d3ee] mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-[#a1a1aa]">{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Values / Philosophy */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="bg-gradient-to-br from-[#22d3ee]/5 to-[#a78bfa]/5 border border-[#22d3ee]/20 rounded-lg p-8"
        >
          <h2 className="text-2xl font-mono mb-6 text-[#22d3ee]">Development Philosophy</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-mono mb-2 text-[#e4e4e7]">Code Quality</h3>
              <p className="text-sm text-[#a1a1aa]">
                Clean, maintainable code with comprehensive tests. Every PR should leave the codebase better than you found it.
              </p>
            </div>
            
            <div>
              <h3 className="font-mono mb-2 text-[#e4e4e7]">Performance</h3>
              <p className="text-sm text-[#a1a1aa]">
                Users don't care about your tech stack—they care about speed. Optimize for real-world performance metrics.
              </p>
            </div>
            
            <div>
              <h3 className="font-mono mb-2 text-[#e4e4e7]">Collaboration</h3>
              <p className="text-sm text-[#a1a1aa]">
                Great software is built by great teams. Clear communication and knowledge sharing are essential.
              </p>
            </div>
            
            <div>
              <h3 className="font-mono mb-2 text-[#e4e4e7]">Continuous Learning</h3>
              <p className="text-sm text-[#a1a1aa]">
                Technology evolves rapidly. Stay curious, experiment with new tools, and share what you learn.
              </p>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
