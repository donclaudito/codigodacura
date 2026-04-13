import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Stethoscope } from 'lucide-react';

const Hero = ({ onStart }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 overflow-hidden relative">
      {/* Decorative Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-400 opacity-10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-amber-400 opacity-10 blur-[120px] rounded-full"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="z-10 text-center"
      >
        <motion.div
           initial={{ scale: 0.8, opacity: 0 }}
           animate={{ scale: 1, opacity: 1 }}
           transition={{ delay: 0.2, duration: 0.8 }}
           className="mb-8 flex justify-center"
        >
          <div className="p-6 premium-glass rounded-full text-blue-800 dark:text-blue-400 shadow-2xl">
            <Stethoscope size={48} strokeWidth={1.5} />
          </div>
        </motion.div>

        <h1 className="text-6xl md:text-8xl font-serif font-bold text-slate-900 dark:text-white mb-6 tracking-tighter leading-none">
          O CÓDIGO <br />
          <span className="text-blue-600 dark:text-blue-400">DE CURA</span>
        </h1>

        <p className="text-2xl md:text-3xl text-slate-600 dark:text-slate-400 font-light italic mb-12 tracking-wide font-serif">
          A Aliança entre o Bit e o Espírito
        </p>

        <div className="h-px w-32 bg-gradient-to-r from-transparent via-blue-400 to-transparent mx-auto mb-12"></div>

        <p className="text-lg md:text-xl text-slate-700 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed mb-16 font-sans">
          A obra magna do <span className="font-bold text-slate-900 dark:text-white">Dr. Claudio Marcelo Orenstein</span>. 
          Um tratado sobre a herança religiosa, a eficácia operacional e o futuro profético da medicina digital.
        </p>

        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onStart}
          className="group px-12 py-5 bg-slate-900 dark:bg-blue-600 text-white rounded-full hover:shadow-[0_0_40px_rgba(37,99,235,0.3)] transition-all flex items-center justify-center gap-3 text-lg font-semibold tracking-wide mx-auto"
        >
          Abrir Manuscrito 
          <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
        </motion.button>
      </motion.div>
      
      <footer className="absolute bottom-8 text-[10px] uppercase tracking-[0.5em] text-slate-400 dark:text-slate-600">
        Bit & Espírito • Ad Astra Per Aspera
      </footer>
    </div>
  );
};

export default Hero;
