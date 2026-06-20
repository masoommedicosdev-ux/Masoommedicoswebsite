"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SITE_CONFIG } from "@/lib/constants";

export function WhatsAppButton() {
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(
    "Hello! I have a question about Masoom Medicos."
  )}`;

  return (
    <div className="fixed bottom-[max(1.5rem,env(safe-area-inset-bottom,0px))] right-6 z-50 flex h-16 w-16 items-center justify-center">
      {/* Pulsing rings */}
      <motion.span
        className="absolute inset-0 rounded-full bg-[#25D366]/30"
        animate={{ scale: [1, 1.55, 1], opacity: [0.45, 0, 0.45] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      />
      <motion.span
        className="absolute inset-0 rounded-full bg-[#25D366]/20"
        animate={{ scale: [1, 1.85, 1], opacity: [0.35, 0, 0.35] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        aria-hidden
      />

      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-full shadow-elevated ring-2 ring-[#25D366]/40"
        aria-label="Chat on WhatsApp"
        initial={{ scale: 0, opacity: 0 }}
        animate={{
          scale: 1,
          opacity: 1,
          y: [0, -6, 0],
        }}
        transition={{
          scale: { type: "spring", stiffness: 260, damping: 18 },
          opacity: { duration: 0.3 },
          y: { duration: 2.5, repeat: Infinity, ease: "easeInOut" },
        }}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.92 }}
      >
        <Image
          src="/images/whatsapp-icon.png"
          alt="WhatsApp"
          width={64}
          height={64}
          className="h-16 w-16 scale-110 rounded-full object-cover"
          unoptimized
        />
      </motion.a>
    </div>
  );
}
