"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import dynamic from "next/dynamic";
import { Suspense } from "react";

const ProjectBlocks = dynamic(() => import("../canvas/ProjectBlocks"), { ssr: false });

const projects = [
  {
    title: "Student Outcome Prediction",
    date: "Sep – December 2025",
    description: "End-to-end machine learning model to predict student outcomes (Graduate, Dropout, or Enrolled). Compared multiple ML models, selecting Random Forest. Deployed a Streamlit dashboard with live predictions, feature importance, and SHAP explainability.",
    tech: ["Python", "Machine Learning", "Streamlit", "SHAP", "Scikit-learn"],
    link: "#",
    delay: 0.1,
  },
  {
    title: "Bank Management System",
    date: "June – July 2025",
    description: "A C++ Bank Management System to manage account creation, deposit, withdrawal and balance inquiries. Implemented strong Object-Oriented Programing concepts, file handling, and modular functions to improve efficiency.",
    tech: ["C++", "OOP", "File Handling"],
    link: "#",
    delay: 0.2,
  },
  {
    title: "E-commerce Website",
    date: "June – August 2024",
    description: "Responsive e-commerce website implementing product pages, shopping cart functionality, and structured navigation. Applied strict UI/UX design principles to create an interactive web interface.",
    tech: ["HTML", "CSS", "JavaScript", "UI/UX Design"],
    link: "#",
    delay: 0.3,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-8 text-center font-outfit">Selected Work.</h2>
        
        <div className="relative h-[300px] md:h-[500px] mb-8">
          <Suspense fallback={<div className="w-full h-full flex items-center justify-center text-[#86868b]">Loading 3D Scene...</div>}>
            <ProjectBlocks />
          </Suspense>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: project.delay, duration: 0.6 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass p-8 rounded-3xl flex flex-col h-full group hover:bg-white/10 hover:border-white/30 transition-all duration-300 relative overflow-hidden"
            >
              {/* Subtle hover gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/0 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="flex justify-between items-start mb-6 relative z-10">
                <span className="text-xs font-semibold text-[#86868b] uppercase tracking-wider">{project.date}</span>
                <a href={project.link} className="p-2 bg-white/5 rounded-full hover:bg-white/20 transition-colors">
                  <ArrowUpRight className="w-4 h-4 text-white group-hover:rotate-45 transition-transform" />
                </a>
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4 font-outfit group-hover:text-[#f5f5f7] transition-colors relative z-10">{project.title}</h3>
              <p className="text-[#86868b] mb-8 flex-grow leading-relaxed text-sm relative z-10">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tech.map((tech, techIdx) => (
                  <span key={techIdx} className="text-xs font-medium text-white/70 bg-white/5 px-2 py-1 rounded">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
