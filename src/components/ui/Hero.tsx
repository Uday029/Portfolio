"use client";

import { motion } from "framer-motion";
import Scene from "../canvas/Scene";
import { ChevronDown } from "lucide-react";

const textRevealVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  }),
};

export default function Hero() {
  const name = "Udayveer Singh".split(" ");
  const surname = "Chaudhary".split(" ");

  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      <Scene />
      
      <div className="z-10 text-center px-4 flex flex-col items-center">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-[#f5f5f7] mb-4 font-outfit flex flex-wrap justify-center gap-[0.3em]">
          {name.map((word, i) => (
            <motion.span key={i} custom={i} variants={textRevealVariants} initial="hidden" animate="visible" className="inline-block">
              {word}
            </motion.span>
          ))}
          <br className="md:hidden" />
          {surname.map((word, i) => (
            <motion.span key={i + name.length} custom={i + name.length} variants={textRevealVariants} initial="hidden" animate="visible" className="inline-block">
              {word}
            </motion.span>
          ))}
        </h1>
        
        <motion.p
          initial={{ opacity: 0, filter: "blur(10px)", y: 20 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
          className="text-xl md:text-2xl text-[#86868b] max-w-2xl font-light mb-8 font-inter"
        >
          Fresher Developer passionate about building <span className="text-white font-medium">minimal, performant</span>, and pixel-perfect digital experiences.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.9, type: "spring", stiffness: 100 }}
          className="flex gap-4"
        >
          <a href="#projects" className="px-8 py-3 rounded-full bg-white text-black font-medium hover:scale-105 transition-transform">
            View Work
          </a>
          <a href="#contact" className="px-8 py-3 rounded-full bg-[#1d1d1f] text-white font-medium hover:bg-[#2d2d2f] transition-colors border border-white/10 hover:scale-105 active:scale-95">
            Contact Me
          </a>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer flex flex-col items-center text-[#86868b] hover:text-white transition-colors"
      >
        <span className="text-sm mb-2 font-mono uppercase tracking-widest leading-loose">Scroll</span>
        <ChevronDown className="w-6 h-6" />
      </motion.div>
    </section>
  );
}
