import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Square, Volume2, SkipForward, SkipBack } from 'lucide-react';
import { trilogyData } from '../data/bookData';

const TextToSpeech = ({ activeView }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const synth = window.speechSynthesis;
  const utteranceRef = useRef(null);

  useEffect(() => {
    // Stop speaking when the view changes
    stop();
  }, [activeView]);

  const getContentToRead = () => {
    let title = "";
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
      content = chapter.content;
    }

    // Clean markdown
    const cleanContent = content
      .replace(/###/g, '')
      .replace(/\*\*/g, '')
      .replace(/\*/g, '');

    return `${title}. ${cleanContent}`;
  };

  const play = () => {
    if (isPaused) {
      synth.resume();
      setIsPaused(false);
      setIsPlaying(true);
      return;
    }

    synth.cancel();
    const text = getContentToRead();
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Attempt to find a Portuguese voice
    const voices = synth.getVoices();
    const ptVoice = voices.find(v => v.lang.includes('pt-BR')) || voices.find(v => v.lang.includes('pt'));
    if (ptVoice) utterance.voice = ptVoice;
    
    utterance.rate = 1.0;
    utterance.pitch = 1.0;

    utterance.onend = () => {
      setIsPlaying(false);
      setIsPaused(false);
    };

    utteranceRef.current = utterance;
    synth.speak(utterance);
    setIsPlaying(true);
  };

  const pause = () => {
    synth.pause();
    setIsPaused(true);
    setIsPlaying(false);
  };

  const stop = () => {
    synth.cancel();
    setIsPlaying(false);
    setIsPaused(false);
  };

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
      <motion.div 
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="premium-glass px-6 py-3 rounded-2xl flex items-center gap-6 shadow-2xl border border-white/20"
      >
        <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
          <Volume2 size={20} />
          <span className="text-[10px] font-bold uppercase tracking-widest hidden md:block">Assistente de Voz</span>
        </div>

        <div className="h-6 w-px bg-slate-200 dark:bg-slate-800"></div>

        <div className="flex items-center gap-4">
          {!isPlaying ? (
             <button 
               onClick={play}
               className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-all shadow-lg hover:scale-110 active:scale-95"
               title="Ouvir Capítulo"
             >
               <Play size={20} fill="currentColor" />
             </button>
          ) : (
            <button 
               onClick={pause}
               className="p-3 bg-amber-500 text-white rounded-full hover:bg-amber-600 transition-all shadow-lg hover:scale-110 active:scale-95"
               title="Pausar"
             >
               <Pause size={20} fill="currentColor" />
             </button>
          )}

          <button 
             onClick={stop}
             disabled={!isPlaying && !isPaused}
             className={`p-3 rounded-full transition-all ${isPlaying || isPaused ? 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-red-100' : 'text-slate-300 cursor-not-allowed'}`}
             title="Parar"
          >
            <Square size={18} fill="currentColor" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default TextToSpeech;
