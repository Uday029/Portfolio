"use client";

import { motion } from "framer-motion";

export default function About() {
  const softSkills = ["Problem-Solving", "Time Management", "Leadership", "Adaptability"];

  return (
    <section id="about" className="py-24 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="glass rounded-3xl p-8 md:p-12"
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-8 font-outfit">About Me.</h2>
        
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <p className="text-[#86868b] text-lg leading-relaxed mb-6 font-inter">
              I am a driven and passionate Fresher Developer with a strong foundation in computer science and software engineering principles. Currently pursuing my B.Tech at Lovely Professional University, I specialize in building efficient, scalable, and visually compelling applications.
            </p>
            <p className="text-[#86868b] text-lg leading-relaxed font-inter">
              From crafting complex machine learning models to designing intuitive web interfaces, I enjoy bridging the gap between sophisticated back-end logic and seamless front-end user experiences. 
            </p>
          </div>
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.1 }
              }
            }}
            className="flex flex-col justify-center"
          >
            <h3 className="text-xl font-semibold mb-6 text-white font-outfit">Core Mindset</h3>
            <div className="grid grid-cols-2 gap-4">
              {softSkills.map((skill, idx) => (
                <motion.div 
                  key={idx}
                  variants={{
                    hidden: { opacity: 0, scale: 0.8 },
                    visible: { opacity: 1, scale: 1 }
                  }}
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.15)" }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center justify-center text-center transition-colors cursor-default"
                >
                  <span className="font-medium text-[#f5f5f7]">{skill}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
