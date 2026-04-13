import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Plus, Minus, Scroll } from 'lucide-react';
import { trilogyData } from '../data/bookData';

const Reader = ({ activeView, fontSize, setFontSize, onNavigate }) => {
  let title = "";
  let subtitle = "";
  let content = "";

  if (activeView.type === 'preface') {
    title = trilogyData.preface.title;
    content = trilogyData.preface.content;
  } else if (activeView.type === 'epilogue') {
    title = trilogyData.epilogue.title;
    content = trilogyData.epilogue.content;
  } else if (activeView.type === 'chapter') {
    const book = trilogyData.books.find(b => b.id === activeView.bookId);
    const chapter = book.chapters.find(c => c.id === activeView.chapterId);
    title = chapter.title;
    subtitle = `${book.title} — ${book.subtitle}`;
    content = chapter.content;
  }

  const renderFormattedContent = (text) => {
    return text.split('\n').filter(p => p.trim()).map((para, i) => {
      const trimmed = para.trim();
      if (trimmed.startsWith('###')) {
        return (
          <motion.h3 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            key={i} 
            className="flex items-center gap-4 text-3xl font-bold mt-16 mb-8 text-slate-900 dark:text-white"
          >
             <Scroll className="w-8 h-8 text-blue-600 dark:text-blue-400" /> 
             {trimmed.replace('###', '').trim()}
          </motion.h3>
        );
      }
      
      const isBold = trimmed.startsWith('**');
      const cleanText = trimmed.replace(/\*\*/g, '');

      return (
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          key={i} 
          className={`mb-8 leading-relaxed font-serif ${isBold ? 'font-bold text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-300'} first-letter:text-4xl first-letter:font-bold first-letter:mr-2 first-letter:float-left first-letter:leading-none first-letter:mt-1`}
          style={{ fontSize: `${fontSize}px` }}
        >
          {cleanText}
        </motion.p>
      );
    });
  };

  return (
    <div className="min-h-screen pb-32 pt-20 px-4 md:px-0">
      {/* Top Controls Overlay */}
      <div className="fixed top-0 right-0 left-0 lg:left-80 h-16 premium-glass flex items-center justify-between px-8 z-30">
        <div className="hidden md:flex items-center gap-3 text-[10px] uppercase tracking-widest font-bold text-slate-400">
           <span className="text-blue-600 dark:text-blue-400">O Código de Cura</span>
           <ChevronRight size={12} />
           <span className="max-w-[200px] truncate">{title}</span>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center bg-slate-100 dark:bg-slate-900 rounded-full p-1 border border-slate-200 dark:border-slate-800">
             <button 
               onClick={() => setFontSize(Math.max(16, fontSize - 1))}
               className="p-1.5 hover:bg-white dark:hover:bg-slate-800 rounded-full transition-all text-slate-500"
               title="Diminuir texto"
             >
               <Minus size={16} />
             </button>
             <span className="px-3 text-xs font-bold text-slate-400">{fontSize}px</span>
             <button 
               onClick={() => setFontSize(Math.min(32, fontSize + 1))}
               className="p-1.5 hover:bg-white dark:hover:bg-slate-800 rounded-full transition-all text-slate-500"
               title="Aumentar texto"
             >
               <Plus size={16} />
             </button>
          </div>
        </div>
      </div>

      <div className="reader-container">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeView.bookId + '-' + activeView.chapterId + activeView.type}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.5 }}
          >
            {subtitle && (
              <p className="text-blue-600 dark:text-blue-400 font-bold tracking-[0.3em] uppercase text-[10px] mb-6 animate-fade-in">
                {subtitle}
              </p>
            )}
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-slate-900 dark:text-white leading-tight mb-12">
              {title}
            </h2>
            <div className="h-1.5 w-24 bg-blue-600 dark:bg-blue-400 mb-16 rounded-full"></div>
            
            <div className="reader-content">
              {renderFormattedContent(content)}
            </div>

            <div className="mt-24 flex justify-between items-center border-t border-slate-200 dark:border-slate-800 pt-12">
               <button 
                 onClick={() => onNavigate('prev')}
                 className="flex items-center gap-3 text-slate-400 hover:text-blue-600 transition-all group"
               >
                 <ChevronLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" /> 
                 <div className="text-left">
                   <p className="text-[10px] font-bold uppercase tracking-widest">Anterior</p>
                 </div>
               </button>
               
               <div className="hidden md:block text-[10px] text-slate-300 font-serif italic uppercase tracking-[0.2em]">
                 Ad Astra Per Aspera
               </div>

               <button 
                 onClick={() => onNavigate('next')}
                 className="flex items-center gap-3 text-slate-400 hover:text-blue-600 transition-all group"
               >
                 <div className="text-right">
                   <p className="text-[10px] font-bold uppercase tracking-widest">Próximo</p>
                 </div>
                 <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
               </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Reader;
