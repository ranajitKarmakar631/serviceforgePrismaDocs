"use client";

import { Check, Copy } from "lucide-react";
import { useState, ReactNode } from "react";

interface CodeBlockProps {
  code: string;
  children: ReactNode;
}

export default function CodeBlock({ code, children }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-gray-900 dark:bg-[#0d1117] rounded-xl p-5 border border-gray-800 relative group overflow-hidden shadow-md mt-6 pb-2">
      <button
        onClick={handleCopy}
        className="absolute top-3 right-3 p-2 bg-gray-800/80 hover:bg-gray-700/80 text-gray-400 hover:text-white rounded-md transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
        aria-label="Copy to clipboard"
      >
        {copied ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
      </button>
      <pre className="text-gray-300 text-[14px] font-mono overflow-x-auto m-0 p-0 bg-transparent pr-12">
        <code>{children}</code>
      </pre>
    </div>
  );
}
