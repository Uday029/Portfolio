"use client";

import { motion } from "framer-motion";
import { Mail, Linkedin, Github, Phone } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 w-full relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black to-[#111] -z-10" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="glass rounded-3xl p-12 md:p-16 flex flex-col items-center relative overflow-hidden"
        >
          {/* Decorative background glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
          
          <h2 className="text-4xl md:text-6xl font-bold mb-6 font-outfit text-white relative z-10">Let's build<br/>something great.</h2>
          <p className="text-[#86868b] text-lg md:text-xl mb-12 max-w-xl font-light relative z-10">
            Currently looking for new opportunities. My inbox is always open for exciting projects, collaborations, or just a friendly chat.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full relative z-10">
            <motion.a whileHover={{ y: -5, scale: 1.05 }} whileTap={{ scale: 0.95 }} href="mailto:udaysaharan90@gmail.com" className="flex flex-col items-center justify-center p-6 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors group">
              <Mail className="w-8 h-8 text-[#86868b] group-hover:text-white transition-colors mb-4" />
              <span className="text-sm font-medium text-white">Email</span>
            </motion.a>
            
            <motion.a whileHover={{ y: -5, scale: 1.05 }} whileTap={{ scale: 0.95 }} href="https://linkedin.com/in/Udayveer-Singh-Chaudhary" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center p-6 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors group">
              <Linkedin className="w-8 h-8 text-[#86868b] group-hover:text-white transition-colors mb-4" />
              <span className="text-sm font-medium text-white">LinkedIn</span>
            </motion.a>
            
            <motion.a whileHover={{ y: -5, scale: 1.05 }} whileTap={{ scale: 0.95 }} href="https://github.com/Uday029" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center p-6 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors group">
              <Github className="w-8 h-8 text-[#86868b] group-hover:text-white transition-colors mb-4" />
              <span className="text-sm font-medium text-white">GitHub</span>
            </motion.a>
            
            <motion.a whileHover={{ y: -5, scale: 1.05 }} whileTap={{ scale: 0.95 }} href="tel:+919053551470" className="flex flex-col items-center justify-center p-6 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors group">
              <Phone className="w-8 h-8 text-[#86868b] group-hover:text-white transition-colors mb-4" />
              <span className="text-sm font-medium text-white">Call</span>
            </motion.a>
          </div>
        </motion.div>
      </div>
      
      <footer className="mt-24 text-center text-[#86868b] text-sm font-inter">
        <p>© {new Date().getFullYear()} Udayveer Singh Chaudhary. Built with Next.js & Framer Motion.</p>
      </footer>
    </section>
  );
}
