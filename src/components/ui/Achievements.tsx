"use client";

import { motion } from "framer-motion";
import { Award, Trophy } from "lucide-react";

const certificates = [
  "Java Programming Language – I am Neo",
  "C Programming Language – Cipher School",
  "7 days bootcamp Deep Learning And Deployment on Web – Devtown",
  "Responsive Web Design – freeCodeCamp",
];

const achievements = [
  {
    date: "May 2025",
    title: "InnovateX – 24 Hours Hackathon (PentaoMnia Club)",
    description: "Cleared Round 1 in a 24-hour coding hackathon organized by Student Organization PentaoMnia, LPU.",
  },
  {
    date: "May 2024",
    title: "HackWithVertos 1.0 – 24 Hours Hackathon (Echo Club)",
    description: "Successfully completed a 24-hour hackathon and secured a position in the Top 10 among participants.",
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-2 gap-16">
        
        {/* Certificates */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-4 mb-10">
            <div className="p-3 bg-white/10 rounded-xl">
              <Award className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold font-outfit">Certifications</h2>
          </div>
          
          <ul className="space-y-4">
            {certificates.map((cert, idx) => (
              <motion.li 
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="glass p-5 rounded-2xl flex items-center text-[#f5f5f7] hover:bg-white/10 transition-colors"
              >
                <div className="w-2 h-2 rounded-full bg-white mr-4" />
                <span className="font-medium text-sm md:text-base">{cert}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-4 mb-10">
            <div className="p-3 bg-white/10 rounded-xl">
              <Trophy className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold font-outfit">Achievements</h2>
          </div>
          
          <div className="space-y-6">
            {achievements.map((ach, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.02, x: 10, backgroundColor: "rgba(255,255,255,0.08)" }}
                className="glass p-6 rounded-2xl border-l-4 border-l-white transition-all duration-300"
              >
                <span className="text-xs font-semibold text-[#86868b] uppercase tracking-wider block mb-2">{ach.date}</span>
                <h3 className="text-lg font-bold text-white mb-2 font-outfit">{ach.title}</h3>
                <p className="text-[#86868b] text-sm leading-relaxed">{ach.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
