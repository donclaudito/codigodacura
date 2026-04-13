import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import Sidebar from './components/Sidebar';
import Reader from './components/Reader';
import TextToSpeech from './components/TextToSpeech';
import { trilogyData } from './data/bookData';

function App() {
  const [activeView, setActiveView] = useState({ type: 'home', bookId: null, chapterId: null });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [fontSize, setFontSize] = useState(20);
  const [theme, setTheme] = useState('light');

  // Sync theme with data-theme attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const navigate = (dir) => {
    if (activeView.type === 'home') {
      if (dir === 'next') setActiveView({ type: 'preface' });
    } else if (activeView.type === 'preface') {
      if (dir === 'next') setActiveView({ type: 'chapter', bookId: 1, chapterId: 1 });
      if (dir === 'prev') setActiveView({ type: 'home' });
    } else if (activeView.type === 'chapter') {
      const book = trilogyData.books.find(b => b.id === activeView.bookId);
      const chapterIdx = book.chapters.findIndex(c => c.id === activeView.chapterId);
      
      if (dir === 'next') {
        if (chapterIdx < book.chapters.length - 1) {
          setActiveView({ ...activeView, chapterId: book.chapters[chapterIdx + 1].id });
        } else if (activeView.bookId < 3) {
          setActiveView({ type: 'chapter', bookId: activeView.bookId + 1, chapterId: 1 });
        } else {
          setActiveView({ type: 'epilogue' });
        }
      } else {
        if (chapterIdx > 0) {
          setActiveView({ ...activeView, chapterId: book.chapters[chapterIdx - 1].id });
        } else if (activeView.bookId > 1) {
          const prevBook = trilogyData.books.find(b => b.id === activeView.bookId - 1);
          setActiveView({ type: 'chapter', bookId: prevBook.id, chapterId: prevBook.chapters[prevBook.chapters.length - 1].id });
        } else {
          setActiveView({ type: 'preface' });
        }
      }
    } else if (activeView.type === 'epilogue') {
      if (dir === 'prev') {
        setActiveView({ type: 'chapter', bookId: 3, chapterId: 4 });
      } else if (dir === 'next') {
        setActiveView({ type: 'home' });
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStart = () => {
    setActiveView({ type: 'preface' });
  };

  const handleNavigate = (view) => {
    setActiveView(view);
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen transition-colors duration-500">
      {activeView.type === 'home' ? (
        <Hero onStart={handleStart} />
      ) : (
        <div className="flex relative">
          <Sidebar 
            isOpen={sidebarOpen} 
            onClose={() => setSidebarOpen(!sidebarOpen)} 
            activeView={activeView}
            onNavigate={handleNavigate}
            theme={theme}
            setTheme={setTheme}
          />
          
          <main className="flex-1 bg-white dark:bg-slate-950 transition-colors duration-500">
            <Reader 
              activeView={activeView} 
              fontSize={fontSize} 
              setFontSize={setFontSize}
              onNavigate={navigate}
            />
            
            <TextToSpeech activeView={activeView} />

            <footer className="p-12 text-center border-t border-slate-100 dark:border-slate-900 bg-slate-50 dark:bg-slate-950">
              <p className="font-serif text-slate-400 dark:text-slate-600">
                Dr. Claudio Marcelo Orenstein — Trilogia O Código de Cura
              </p>
              <p className="text-[10px] mt-4 uppercase tracking-[0.4em] text-slate-300 dark:text-slate-700">
                Desenvolvido com Bit & Espírito por Chamsa Isa
              </p>
            </footer>
          </main>
        </div>
      )}
    </div>
  );
}

export default App;
