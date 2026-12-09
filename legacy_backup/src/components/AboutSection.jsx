import React from 'react';
import { motion } from 'framer-motion';

export const AboutSection = ({ theme }) => {
  return (
    <section id="about" className="py-16 sm:py-24 px-4 sm:px-6 w-full max-w-7xl mx-auto relative z-10 min-h-[70vh] flex items-center">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full">
        
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5"
        >
          <h2 className="text-xs sm:text-sm tracking-[0.3em] font-semibold mb-4 sm:mb-6 uppercase opacity-70 border-b border-current pb-3 sm:pb-4 inline-block">
            About Me
          </h2>
          <p className="text-2xl sm:text-3xl md:text-5xl font-display font-bold leading-tight mb-6 sm:mb-8">
            AI Developer specializing in <span className="italic font-serif opacity-70">LLMs, RAG & Machine Learning</span> systems.
          </p>
          <div className="w-16 h-1 bg-current opacity-30 mb-6 sm:mb-8"></div>
          <p className="text-base sm:text-lg opacity-80 leading-relaxed">
            B.Tech AI & Data Science undergraduate with 1.5+ years of hands-on experience building AI, Machine Learning, and Data Science projects — including LLM integration (Llama 3.3), RAG vector retrieval, NLP, and predictive analytics. Proficient in Python, Django REST Framework, and relational & vector databases (PostgreSQL/pgvector).
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4"
        >
          {[
            { title: 'Generative AI & LLMs', skills: 'RAG, Llama 3.3, Whisper, Prompt Engineering, Document Intelligence' },
            { title: 'AI & Machine Learning', skills: 'XGBoost, Scikit-Learn, OpenCV, Predictive Analytics, Power BI' },
            { title: 'Backend & APIs', skills: 'Django REST, Flask-SocketIO, Celery, REST APIs, JWT/RBAC' },
            { title: 'Data & Databases', skills: 'PostgreSQL, pgvector, Redis, MySQL, Query Optimization' },
          ].map((item, idx) => (
            <div 
              key={idx}
              className={`p-5 sm:p-6 md:p-8 rounded-2xl border transition-all ${theme === 'dark' ? 'bg-[#111] border-white/10' : 'bg-white border-black/10'} shadow-sm`}
            >
              <h4 className="font-display font-bold text-lg sm:text-xl mb-2 sm:mb-3">{item.title}</h4>
              <p className="opacity-70 font-serif italic text-xs sm:text-sm leading-relaxed">{item.skills}</p>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};
