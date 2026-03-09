import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';

export default function TerminalHero() {
  const [displayedText, setDisplayedText] = useState('');
  const fullText = 'Full-Stack Developer';
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayedText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
      }
    }, 80);

    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 530);

    return () => {
      clearInterval(typingInterval);
      clearInterval(cursorInterval);
    };
  }, []);

  return (
    <div className="bg-[#18181b] border border-[#27272a] rounded-lg overflow-hidden shadow-2xl">
      {/* Terminal Header */}
      <div className="bg-[#27272a] px-4 py-2 flex items-center gap-2">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-[#ef4444]"></div>
          <div className="w-3 h-3 rounded-full bg-[#eab308]"></div>
          <div className="w-3 h-3 rounded-full bg-[#22c55e]"></div>
        </div>
        <span className="ml-4 text-xs font-mono text-[#71717a]">terminal — zsh</span>
      </div>

      {/* Terminal Content */}
      <div className="p-6 font-mono text-sm space-y-3">
        <div className="flex items-start gap-2">
          <ChevronRight className="w-4 h-4 text-[#22d3ee] mt-0.5 flex-shrink-0" />
          <div>
            <span className="text-[#a1a1aa]">whoami</span>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="pl-6 text-[#e4e4e7]"
        >
          {displayedText}
          <span className={`inline-block w-2 h-4 bg-[#22d3ee] ml-1 ${showCursor ? 'opacity-100' : 'opacity-0'}`}>
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="flex items-start gap-2 pt-2"
        >
          <ChevronRight className="w-4 h-4 text-[#22d3ee] mt-0.5 flex-shrink-0" />
          <div>
            <span className="text-[#a1a1aa]">cat skills.json</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="pl-6 space-y-1"
        >
          <div className="text-[#71717a]">{'{'}</div>
          <div className="pl-4">
            <span className="text-[#a78bfa]">"frontend"</span>
            <span className="text-[#71717a]">: [</span>
            <span className="text-[#6ee7b7]">"React"</span>
            <span className="text-[#71717a]">, </span>
            <span className="text-[#6ee7b7]">"TypeScript"</span>
            <span className="text-[#71717a]">, </span>
            <span className="text-[#6ee7b7]">"Vue"</span>
            <span className="text-[#71717a]">],</span>
          </div>
          <div className="pl-4">
            <span className="text-[#a78bfa]">"backend"</span>
            <span className="text-[#71717a]">: [</span>
            <span className="text-[#6ee7b7]">"Node.js"</span>
            <span className="text-[#71717a]">, </span>
            <span className="text-[#6ee7b7]">"Python"</span>
            <span className="text-[#71717a]">, </span>
            <span className="text-[#6ee7b7]">"GraphQL"</span>
            <span className="text-[#71717a]">],</span>
          </div>
          <div className="pl-4">
            <span className="text-[#a78bfa]">"cloud"</span>
            <span className="text-[#71717a]">: [</span>
            <span className="text-[#6ee7b7]">"AWS"</span>
            <span className="text-[#71717a]">, </span>
            <span className="text-[#6ee7b7]">"Docker"</span>
            <span className="text-[#71717a]">, </span>
            <span className="text-[#6ee7b7]">"Kubernetes"</span>
            <span className="text-[#71717a]">]</span>
          </div>
          <div className="text-[#71717a]">{'}'}</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
          className="flex items-start gap-2 pt-2"
        >
          <ChevronRight className="w-4 h-4 text-[#22d3ee] mt-0.5 flex-shrink-0 animate-pulse" />
          <div>
            <span className="text-[#71717a]">_</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
