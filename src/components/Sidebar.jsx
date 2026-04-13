import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Home, Quote, Award, X, Menu, Microscope, Settings } from 'lucide-react';
import { trilogyData } from '../data/bookData';

const Sidebar = ({ isOpen, onClose, activeView, onNavigate, theme, setTheme }) => {
  const sidebarVariants = {
    open: { x: 0, transition: { type: 'spring', stiffness: 300, damping: 30 } },
    closed: { x: '-100%', transition: { type: 'spring', stiffness: 300, damping: 30 } }
  };

  const menuItems = [
    { id: 'home', label: 'Início', icon: <Home size={20} />, active: activeView.type === 'home' },
    { id: 'preface', label: 'Prefácio', icon: <Quote size={20} />, active: activeView.type === 'preface' },
  ];

  return (
    <>
      {/* Mobile Toggle */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button 
          onClick={onClose}
          className="p-3 premium-glass rounded-full text-slate-900 dark:text-white"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <motion.aside
        initial="closed"
        animate={isOpen ? 'open' : 'closed'}
        variants={sidebarVariants}
        className="fixed lg:sticky top-0 h-screen w-80 bg-slate-950 text-slate-400 z-40 overflow-y-auto border-r border-slate-800 shadow-2xl flex flex-col"
      >
        <div className="p-10 border-b border-slate-800/50">
          <div className="flex items-center gap-3 text-white mb-2">
            <div className="p-2 bg-blue-900/50 rounded-lg">
              <Microscope className="w-6 h-6 text-blue-400" />
            </div>
            <h2 className="font-serif text-xl font-bold">Chamsa Isa</h2>
          </div>
          <p className="text-[10px] uppercase tracking-[0.3em] text-slate-500 font-bold">Assistente de Redação</p>
        </div>

        <nav className="p-6 space-y-2 flex-grow">
          {menuItems.map((item) => (
            <SidebarLink 
              key={item.id}
              icon={item.icon}
              label={item.label}
              active={item.active}
              onClick={() => onNavigate({ type: item.id })}
            />
          ))}

          {trilogyData.books.map(book => (
            <div key={book.id} className="pt-8">
              <div className="flex items-center gap-3 px-4 mb-4">
                <span className="p-1.5 bg-slate-900 border border-slate-800 rounded text-blue-400">
                  {book.icon}
                </span>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{book.title}</p>
              </div>
              <div className="space-y-1">
                {book.chapters.map(chapter => (
                  <button
                    key={chapter.id}
                    onClick={() => onNavigate({ type: 'chapter', bookId: book.id, chapterId: chapter.id })}
                    className={`
                      w-full text-left px-4 py-2.5 text-sm rounded-xl transition-all duration-300 flex items-center gap-3
                      ${activeView.type === 'chapter' && activeView.bookId === book.id && activeView.chapterId === chapter.id 
                        ? 'bg-blue-600 text-white shadow-lg translate-x-1' 
                        : 'hover:bg-slate-900 hover:text-slate-200'}
                    `}
                  >
                    <div className={`w-1.5 h-1.5 rounded-full ${activeView.chapterId === chapter.id && activeView.bookId === book.id ? 'bg-blue-300' : 'bg-slate-800'}`}></div>
                    <span className="truncate">{chapter.title.split(':')[1] || chapter.title}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}

          <div className="pt-8">
            <SidebarLink 
              icon={<Award size={20} />} 
              label="Epílogo" 
              active={activeView.type === 'epilogue'} 
              onClick={() => onNavigate({ type: 'epilogue' })} 
            />
          </div>
        </nav>
        
        <div className="p-8 border-t border-slate-800/50 space-y-4">
           <div className="flex justify-between items-center bg-slate-900/50 p-1 rounded-xl border border-slate-800">
             {['light', 'dark', 'sepia'].map((t) => (
               <button
                 key={t}
                 onClick={() => setTheme(t)}
                 className={`flex-1 py-1.5 text-[10px] uppercase tracking-widest rounded-lg transition-all ${theme === t ? 'bg-slate-800 text-white shadow-inner' : 'text-slate-500 hover:text-slate-300'}`}
               >
                 {t}
               </button>
             ))}
           </div>
           
           <div className="flex items-center gap-2 text-[10px] text-slate-600 px-2">
             <Settings size={12} />
             <span>Versão 1.0.0 — Bit & Espírito</span>
           </div>
        </div>
      </motion.aside>
    </>
  );
};

const SidebarLink = ({ icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`
      w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300
      ${active ? 'bg-blue-600 text-white shadow-lg translate-x-1' : 'hover:bg-slate-900 hover:text-slate-200'}
    `}
  >
    {icon}
    <span className="font-semibold text-sm tracking-wide">{label}</span>
  </button>
);

export default Sidebar;
