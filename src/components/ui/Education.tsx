"use client";

import { motion } from "framer-motion";

const educationData = [
  {
    period: "August 2023 - Present",
    degree: "Bachelor of Technology - Computer Science and Engineering",
    institution: "Lovely Professional University",
    location: "Punjab, India",
    score: "CGPA: 7.26",
  },
  {
    period: "April 2021 - March 2022",
    degree: "Intermediate",
    institution: "Nehru Senior Secondary School",
    location: "Mandi Dabwali, Haryana",
    score: "Percentage: 84.6%",
  },
  {
    period: "April 2019 - March 2020",
    degree: "Matriculation",
    institution: "Adarsh Senior Secondary School",
    location: "Lakhuana, Haryana",
    score: "Percentage: 90.8%",
  },
];

export default function Education() {
  return (
    <section id="education" className="py-24 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center font-outfit">Education.</h2>
        
        <div className="space-y-12">
          {educationData.map((edu, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.2, duration: 0.6, type: "spring", stiffness: 100 }}
              className="relative pl-8 md:pl-0"
            >
              {/* Timeline Line (Mobile) */}
              <div className="md:hidden absolute left-0 top-0 bottom-[-3rem] w-px bg-white/10" />
              {/* Timeline Dot (Mobile) */}
              <div className="md:hidden absolute left-[-4px] top-2 w-2 h-2 rounded-full bg-white" />

              <div className="md:flex justify-between items-baseline gap-8">
                <div className="md:w-1/3 mb-2 md:mb-0 md:text-right">
                  <span className="text-sm font-semibold text-[#86868b] uppercase tracking-wider">
                    {edu.period}
                  </span>
                </div>
                
                <motion.div 
                  whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.1)" }}
                  className="md:w-2/3 glass p-6 rounded-2xl relative transition-all duration-300"
                >
                  {/* Timeline Dot (Desktop) */}
                  <div className="hidden md:block absolute left-[-2.5rem] top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white z-10" />
                  
                  <h3 className="text-xl font-bold text-white mb-1 font-outfit">{edu.degree}</h3>
                  <div className="text-white/80 font-medium mb-3">{edu.institution} <span className="text-[#86868b] font-normal">• {edu.location}</span></div>
                  <div className="inline-block px-3 py-1 rounded bg-white/10 text-sm font-medium text-white">
                    {edu.score}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
          {/* Desktop Timeline Vertical Line */}
          <motion.div 
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="hidden md:block absolute left-[33%] top-0 w-px bg-white/10 -ml-[0.5px] -z-10" 
          />
        </div>
      </motion.div>
    </section>
  );
}
