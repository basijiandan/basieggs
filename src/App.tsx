/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect, useRef } from 'react';
import { Music, Info, Mic2, Tv, X, ChevronRight, Quote, MapPin, Calendar, Globe } from 'lucide-react';
import { MAO_BUYI_DATA } from './constants';
import { useLanguage } from './hooks/useLanguage';

export default function App() {
  const { language, setLanguage, t } = useLanguage();
  const [selectedSong, setSelectedSong] = useState<typeof MAO_BUYI_DATA.albums[0]['tracks'][0] | null>(null);
  const [expandedAlbums, setExpandedAlbums] = useState<string[]>([]);
  const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false);
  const languageMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (languageMenuRef.current && !languageMenuRef.current.contains(event.target as Node)) {
        setIsLanguageMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const toggleAlbum = (albumName: string) => {
    setExpandedAlbums(prev => 
      prev.includes(albumName) 
        ? prev.filter(name => name !== albumName) 
        : [...prev, albumName]
    );
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    }
  };

  const languages = [
    { code: 'zh', name: '中文', flag: '🇨🇳' },
    { code: 'ja', name: '日本語', flag: '🇯🇵' },
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'th', name: 'ไทย', flag: '🇹🇭' }
  ];

  return (
    <div className="min-h-screen bg-natural-bg text-natural-text font-sans selection:bg-natural-accent/20">
      {/* Language Selector */}
      <div className="fixed top-6 right-6 z-40" ref={languageMenuRef}>
        <button
          onClick={() => setIsLanguageMenuOpen(!isLanguageMenuOpen)}
          className="bg-white/80 backdrop-blur-xl px-4 py-2 rounded-full shadow-soft border border-white/40 flex items-center gap-2 hover:bg-white/90 transition-colors"
        >
          <Globe className="w-4 h-4 text-natural-accent" />
          <span className="text-sm font-medium">{languages.find(l => l.code === language)?.flag}</span>
          <ChevronRight className={`w-4 h-4 transition-transform ${isLanguageMenuOpen ? 'rotate-90' : ''}`} />
        </button>

        <AnimatePresence>
          {isLanguageMenuOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              className="absolute top-full right-0 mt-2 bg-white/90 backdrop-blur-xl rounded-2xl shadow-soft border border-white/40 overflow-hidden min-w-[120px]"
            >
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    setLanguage(lang.code as any);
                    setIsLanguageMenuOpen(false);
                  }}
                  className={`w-full px-4 py-3 text-left hover:bg-natural-accent/10 transition-colors flex items-center gap-3 ${
                    language === lang.code ? 'bg-natural-accent/20 text-natural-accent' : ''
                  }`}
                >
                  <span>{lang.flag}</span>
                  <span className="text-sm font-medium">{lang.name}</span>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <main className="max-w-6xl mx-auto px-6 py-12 md:py-20">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col md:flex-row gap-12 md:gap-20"
        >
          {/* Left Column: Identity Card */}
          <div className="w-full md:w-1/3 flex flex-col md:pr-12 md:border-r border-natural-accent/10">
            <motion.div variants={itemVariants} className="relative mb-10 group">
              <div className="w-full aspect-[3/4] bg-natural-accent/10 rounded-[120px] overflow-hidden shadow-2xl relative">
                <img 
                  src={MAO_BUYI_DATA.actualProfileImage} 
                  alt={MAO_BUYI_DATA.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-6 left-6 right-6 h-14 bg-white/30 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/40 shadow-lg">
                  <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-natural-text">{t('theSoulfulVoice')}</span>
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <h1 className="serif text-6xl md:text-7xl font-bold mb-3 tracking-tighter whitespace-nowrap">
                {t('name')}
              </h1>
              <p className="serif text-xl italic opacity-60 mb-8 tracking-wide">
                {t('englishName')}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-10">
                {t('tags').map((tag: string) => (
                  <span key={tag} className="px-4 py-1.5 rounded-full border border-natural-accent/30 text-[11px] font-medium uppercase tracking-widest text-natural-accent">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-auto space-y-6">
                <p className="body-font text-sm leading-relaxed text-justify opacity-80 border-l-2 border-natural-accent pl-5 italic py-1">
                  “一杯敬朝阳，一杯敬月光” —— 他用平实的文字唱出普通人的生活，嗓音温柔却极具穿透力。
                </p>
                
                <div className="grid grid-cols-1 gap-2 pt-6 border-t border-natural-accent/10 text-[10px] uppercase tracking-widest opacity-50 font-bold">
                  <div className="flex justify-between">
                    <span>{t('birth')}</span>
                    <span>{t('birthDate')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{t('place')}</span>
                    <span>{t('birthPlace')}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Bio, Works & Shows */}
          <div className="w-full md:w-2/3 flex flex-col pt-4 space-y-16">
            
            {/* Biography */}
            <motion.section variants={itemVariants} className="space-y-6">
              <div className="flex justify-between items-end">
                <div className="serif">
                  <h2 className="text-3xl font-bold mb-1 tracking-tight">{t('biography')}</h2>
                  <p className="text-[10px] tracking-[0.4em] opacity-40 uppercase font-black">{t('biographySub')}</p>
                </div>
                <Info className="w-6 h-6 opacity-20" />
              </div>
              <div className="bg-white/40 p-8 rounded-[40px] shadow-soft border border-white/20">
                <p className="body-font text-lg leading-loose text-natural-text/90 text-justify">
                  {t('bio')}
                </p>
              </div>
            </motion.section>

            {/* Representative Works / Albums */}
            <motion.section variants={itemVariants} className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="serif">
                  <h2 className="text-3xl font-bold mb-1 tracking-tight">{t('discography')}</h2>
                  <p className="text-[10px] tracking-[0.4em] opacity-40 uppercase font-black">{t('discographySub')}</p>
                </div>
                <div className="h-[1px] flex-grow bg-natural-accent/10"></div>
                <Music className="w-6 h-6 opacity-20" />
              </div>

              <div className="space-y-6">
                {t('albums').map((album: any) => (
                  <div 
                    key={album.name}
                    className="bg-white/40 rounded-[40px] shadow-soft border border-white/20 overflow-hidden transition-all duration-500"
                  >
                    <button 
                      onClick={() => toggleAlbum(album.name)}
                      className="w-full text-left p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer hover:bg-white/40 transition-colors"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-4">
                          <h3 className="serif text-2xl font-bold">{album.name}</h3>
                          <span className="text-[10px] uppercase font-black opacity-30 tracking-widest">{album.year}</span>
                        </div>
                        <p className="body-font text-xs opacity-50">{album.desc}</p>
                      </div>
                      <div className={`transition-transform duration-500 ${expandedAlbums.includes(album.name) ? 'rotate-90' : ''}`}>
                        <ChevronRight className="w-6 h-6 opacity-40" />
                      </div>
                    </button>

                    <AnimatePresence>
                      {expandedAlbums.includes(album.name) && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <div className="px-8 pb-10 grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-natural-accent/5 pt-8">
                            {album.tracks.map((track: any) => (
                              <button 
                                key={track.id}
                                onClick={() => setSelectedSong(track)}
                                className="group flex items-center justify-between p-5 rounded-3xl bg-white/40 hover:bg-white/80 border border-white/20 transition-all duration-300 hover:scale-[1.02] cursor-pointer"
                              >
                                <div className="space-y-1">
                                  <h4 className="serif font-bold text-natural-text group-hover:text-natural-accent transition-colors">《{track.name}》</h4>
                                  <p className="text-[10px] opacity-40 line-clamp-1">{track.desc}</p>
                                </div>
                                <span className="text-[9px] uppercase font-black tracking-widest opacity-0 group-hover:opacity-40 transition-opacity">{t('lyrics')}</span>
                              </button>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* Concerts Section */}
            <motion.section variants={itemVariants} className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="serif">
                  <h2 className="text-3xl font-bold mb-1 tracking-tight">{t('concertTour')}</h2>
                  <p className="text-[10px] tracking-[0.4em] opacity-40 uppercase font-black">{t('concertTourSub')}</p>
                </div>
                <div className="h-[1px] flex-grow bg-natural-accent/10"></div>
                <MapPin className="w-6 h-6 opacity-20" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {t('concerts').map((concert: any, idx: number) => (
                  <div key={idx} className="bg-white/40 p-6 rounded-3xl border border-white/20 shadow-soft flex items-center justify-between group hover:bg-white/60 transition-colors">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-natural-accent">
                        <Calendar className="w-4 h-4" />
                        <span className="text-xs font-bold font-mono">{concert.date}</span>
                      </div>
                      <h4 className="body-font font-bold text-natural-text">{concert.location}</h4>
                      <p className="text-[10px] opacity-40 uppercase tracking-widest">{concert.tour}</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-natural-accent/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <ChevronRight className="w-5 h-5 text-natural-accent" />
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* TV Shows / Experience */}
            <motion.section variants={itemVariants} className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="serif">
                  <h2 className="text-3xl font-bold mb-1 tracking-tight">{t('varietyExperience')}</h2>
                  <p className="text-[10px] tracking-[0.4em] opacity-40 uppercase font-black">{t('varietyExperienceSub')}</p>
                </div>
                <div className="h-[1px] flex-grow bg-natural-accent/10"></div>
                <Tv className="w-6 h-6 opacity-20" />
              </div>

              <div className="grid grid-cols-1 gap-4">
                {t('shows').map((show: any, idx: number) => (
                  <div key={idx} className="flex gap-6 items-start group">
                    <div className="w-16 pt-1 text-[11px] font-black opacity-30 tracking-tighter group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      {show.year}
                    </div>
                    <div className="flex-grow pb-4 border-b border-natural-accent/5">
                      <h4 className="body-font font-bold text-natural-text group-hover:text-natural-accent transition-colors">{show.name}</h4>
                      <p className="text-xs opacity-50 mt-1">{show.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* Quote Action */}
            <motion.div variants={itemVariants} className="pt-12 flex justify-center">
              <button className="bg-natural-accent text-white px-12 py-5 rounded-full shadow-2xl shadow-natural-accent/30 flex items-center gap-3 transition-transform hover:scale-105 active:scale-95 group cursor-pointer">
                <Mic2 className="w-5 h-5" />
                <span className="serif tracking-[0.2em] uppercase font-bold text-sm">{t('followMusic')}</span>
              </button>
            </motion.div>
          </div>
        </motion.div>
      </main>

      <footer className="pb-20 text-center text-[10px] uppercase tracking-[0.5em] opacity-30 font-bold">
        {t('footer')}
      </footer>

      {/* Lyrics Modal */}
      <AnimatePresence>
        {selectedSong && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 backdrop-blur-md bg-natural-bg/80"
            onClick={() => setSelectedSong(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-[48px] w-full max-w-xl p-10 md:p-16 shadow-2xl relative max-h-[80vh] overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedSong(null)}
                className="absolute top-8 right-8 p-2 rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
              
              <div className="text-center space-y-8">
                <div className="space-y-2">
                  <h3 className="serif text-4xl font-bold">《{selectedSong.name}》</h3>
                  <p className="text-natural-accent/50 uppercase tracking-[0.3em] text-[10px] font-bold">{t('lyrics')}</p>
                </div>
                
                <Quote className="w-10 h-10 text-natural-accent/10 mx-auto" />
                
                <p className="body-font text-lg leading-loose text-natural-text/80 whitespace-pre-wrap text-balance italic">
                  {selectedSong.lyrics}
                </p>
                
                <div className="pt-10 border-t border-natural-accent/5">
                  <button 
                    onClick={() => setSelectedSong(null)}
                    className="serif text-xs tracking-widest uppercase font-bold opacity-40 hover:opacity-100 transition-opacity cursor-pointer"
                  >
                    {t('close')}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

