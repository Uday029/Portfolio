"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { Suspense } from "react";

const SkillsCloud = dynamic(() => import("../canvas/SkillsCloud"), { ssr: false });

const skillsData = [
  {
    category: "Languages",
    items: ["C", "C++", "Python", "Java", "JavaScript"],
  },
  {
    category: "Web Development",
    items: ["HTML", "CSS", "TailwindCSS", "React.js", "Next.js"],
  },
  {
    category: "Tools & Platforms",
    items: ["Git", "GitHub", "VS Code", "MS Excel", "Power BI", "Jupyter Notebook", "AutoCAD"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-8 text-center font-outfit">Tech Stack.</h2>
        
        <div className="relative h-[400px] md:h-[600px] mb-16">
          <Suspense fallback={<div className="w-full h-full flex items-center justify-center text-[#86868b]">Loading 3D Cloud...</div>}>
            <SkillsCloud />
          </Suspense>
          
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
             <div className="text-xs uppercase tracking-widest text-white/20 animate-pulse">Drag to Rotate</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillsData.map((skillGroup, idx) => (
            <motion.div 
              key={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1, y: 0,
                  transition: { delay: idx * 0.1, duration: 0.5, staggerChildren: 0.1 }
                }
              }}
              whileHover={{ y: -5 }}
              className="glass p-8 rounded-3xl flex flex-col items-center text-center"
            >
              <h3 className="text-xl font-semibold mb-8 text-white font-outfit">{skillGroup.category}</h3>
              <div className="flex flex-wrap gap-3 justify-center">
                {skillGroup.items.map((item, itemIdx) => (
                  <motion.span 
                    key={itemIdx}
                    variants={{
                      hidden: { opacity: 0, scale: 0.5 },
                      visible: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 200 } }
                    }}
                    whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.1)", borderColor: "rgba(255,255,255,0.3)" }}
                    className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm font-medium text-[#86868b] hover:text-white transition-colors cursor-default"
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
