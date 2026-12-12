"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { FaCopy, FaCheck } from "react-icons/fa";

export default function NpxCard() {
  const [copied, setCopied] = useState(false);

  const command = "npx gauravxdev";

  const copyCommand = async () => {
    try {
      // Modern clipboard API
      await navigator.clipboard.writeText(command);
    } catch {
      // Fallback (VERY IMPORTANT)
      const textarea = document.createElement("textarea");
      textarea.value = command;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="soft3d-inset w-full max-w-[260px] sm:max-w-[320px]
                 rounded-2xl px-3 py-1.5 sm:px-4 sm:py-2.5
                 font-mono text-sm
                 flex items-center justify-between"
    >
      {/* Command */}
      <div className="flex items-center gap-2">
        <span className="text-accent text-lg drop-shadow-[0_0_8px_rgba(0,255,153,0.5)]">$</span>
        <span className="text-white text-lg">{command}</span>
      </div>

      {/* Copy Button */}
      <button
        onClick={copyCommand}
        className={`soft3d-tile w-7 h-7 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center transition
          ${
            copied
              ? "text-accent text-lg shadow-[0_0_14px_rgba(0,255,153,0.25)]"
              : "text-accent text-lg"
          }
        `}
        aria-label="Copy npx command"
      >
        {copied ? <FaCheck /> : <FaCopy />}
      </button>
    </motion.div>
  );
}
