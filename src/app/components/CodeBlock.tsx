interface CodeBlockProps {
  code: string;
  language: string;
}

export default function CodeBlock({ code, language }: CodeBlockProps) {
  // Simple syntax highlighting for common keywords
  const highlightCode = (code: string, lang: string) => {
    if (lang === 'typescript' || lang === 'javascript') {
      return code
        .split('\n')
        .map((line) => {
          // Keywords
          line = line.replace(
            /\b(const|let|var|function|return|if|else|async|await|import|export|from|class|interface|type|extends|implements)\b/g,
            '<span class="text-[#c678dd]">$1</span>'
          );
          // Strings
          line = line.replace(
            /(['"`])(.*?)\1/g,
            '<span class="text-[#98c379]">$1$2$1</span>'
          );
          // Comments
          line = line.replace(
            /(\/\/.*$)/g,
            '<span class="text-[#5c6370]">$1</span>'
          );
          // Numbers
          line = line.replace(
            /\b(\d+)\b/g,
            '<span class="text-[#d19a66]">$1</span>'
          );
          return line;
        })
        .join('\n');
    } else if (lang === 'python') {
      return code
        .split('\n')
        .map((line) => {
          // Keywords
          line = line.replace(
            /\b(def|class|return|if|else|elif|for|while|import|from|with|as|try|except|finally|raise)\b/g,
            '<span class="text-[#c678dd]">$1</span>'
          );
          // Strings
          line = line.replace(
            /(['"`])(.*?)\1/g,
            '<span class="text-[#98c379]">$1$2$1</span>'
          );
          // Comments
          line = line.replace(
            /(#.*$)/g,
            '<span class="text-[#5c6370]">$1</span>'
          );
          return line;
        })
        .join('\n');
    }
    return code;
  };

  const lines = code.split('\n');

  return (
    <div className="rounded-lg overflow-hidden border border-[#27272a] shadow-xl bg-[#18181b]">
      {/* Code Header */}
      <div className="bg-[#27272a] px-4 py-2 flex items-center justify-between">
        <span className="text-xs font-mono text-[#71717a]">{language}</span>
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-[#ef4444]"></div>
          <div className="w-3 h-3 rounded-full bg-[#eab308]"></div>
          <div className="w-3 h-3 rounded-full bg-[#22c55e]"></div>
        </div>
      </div>

      {/* Code Content */}
      <div className="p-6 overflow-x-auto">
        <div className="flex">
          {/* Line Numbers */}
          <div className="pr-4 border-r border-[#27272a] select-none">
            {lines.map((_, i) => (
              <div
                key={i}
                className="font-mono text-sm text-[#71717a] text-right leading-6"
              >
                {i + 1}
              </div>
            ))}
          </div>

          {/* Code */}
          <pre className="pl-4 flex-1">
            <code className="font-mono text-sm text-[#e4e4e7] leading-6 block">
              {lines.map((line, i) => (
                <div key={i} dangerouslySetInnerHTML={{ __html: highlightCode(line, language) || ' ' }} />
              ))}
            </code>
          </pre>
        </div>
      </div>
    </div>
  );
}
