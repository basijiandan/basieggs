/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Info, ChevronRight, Award, Music, Users } from 'lucide-react';
import { MAO_BUYI_DATA } from '../constants';
import { useLanguage } from '../hooks/useLanguage';

export default function AboutPage() {
  const { t } = useLanguage();
  const [expandedAlbums, setExpandedAlbums] = useState<string[]>([]);
  const [selectedSong, setSelectedSong] = useState<typeof MAO_BUYI_DATA.albums[0]['tracks'][0] | null>(null);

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

  return (
    <div className="min-h-screen bg-natural-bg text-natural-text font-sans selection:bg-natural-accent/20 md:ml-64 pt-16 md:pt-0">
      <main className="max-w-6xl mx-auto px-6 py-12 md:py-20">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-16"
        >
          {/* Profile Section */}
          <motion.div variants={itemVariants} className="flex flex-col md:flex-row gap-12">
            <div className="w-full md:w-1/3">
              <div className="relative mb-8 group">
                <div className="w-full aspect-[3/4] bg-natural-accent/10 rounded-[120px] overflow-hidden shadow-2xl">
                  <img 
                    src={MAO_BUYI_DATA.actualProfileImage} 
                    alt={MAO_BUYI_DATA.name} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              <div className="space-y-6 bg-white/40 p-8 rounded-[40px] border border-white/20">
                <div>
                  <h1 className="serif text-5xl font-bold mb-2">{t('name')}</h1>
                  <p className="serif text-lg italic opacity-60">{t('englishName')}</p>
                </div>

                <div className="space-y-3 pt-6 border-t border-natural-accent/10">
                  <div className="text-sm">
                    <p className="text-[10px] uppercase tracking-widest opacity-50 font-bold mb-1">真名</p>
                    <p className="font-medium">{t('realName')}</p>
                  </div>
                  <div className="text-sm">
                    <p className="text-[10px] uppercase tracking-widest opacity-50 font-bold mb-1">出生日期</p>
                    <p className="font-medium">{t('birthDate')}</p>
                  </div>
                  <div className="text-sm">
                    <p className="text-[10px] uppercase tracking-widest opacity-50 font-bold mb-1">出生地</p>
                    <p className="font-medium">{t('birthPlace')}</p>
                  </div>
                </div>

                <div className="space-y-2 pt-6 border-t border-natural-accent/10">
                  <p className="text-[10px] uppercase tracking-widest opacity-50 font-bold">标签</p>
                  <div className="flex flex-wrap gap-2">
                    {t('tags').map((tag: string) => (
                      <span key={tag} className="px-3 py-1 rounded-full bg-natural-accent/10 text-xs font-medium text-natural-accent">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bio Section */}
            <div className="w-full md:w-2/3 space-y-8">
              <motion.section variants={itemVariants} className="space-y-6">
                <div className="flex items-center gap-3">
                  <Info className="w-6 h-6 text-natural-accent" />
                  <div className="serif">
                    <h2 className="text-3xl font-bold tracking-tight">人物简介</h2>
                    <p className="text-[10px] tracking-[0.4em] opacity-40 uppercase font-black">BIOGRAPHY</p>
                  </div>
                </div>
                <div className="bg-white/40 p-8 rounded-[40px] border border-white/20">
                  <p className="body-font text-lg leading-loose text-natural-text/90 text-justify">
                    {t('bio')}
                  </p>
                </div>
              </motion.section>

              {/* Awards & Achievements */}
              <motion.section variants={itemVariants} className="space-y-6">
                <div className="flex items-center gap-3">
                  <Award className="w-6 h-6 text-natural-accent" />
                  <div className="serif">
                    <h2 className="text-3xl font-bold tracking-tight">主要成就</h2>
                    <p className="text-[10px] tracking-[0.4em] opacity-40 uppercase font-black">ACHIEVEMENTS</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  {[
                    { year: '2017', title: '《明日之子》全国总决赛冠军', desc: '获得腾讯视频选秀节目冠军，正式入圈' },
                    { year: '2018', title: '发行首张个人专辑《平凡的一天》', desc: '携手李健、赵兆打造精致音乐' },
                    { year: '2024', title: '发行第四张专辑《冒险精神》', desc: '展现更加成熟与开阔的音乐面貌' },
                  ].map((achievement, idx) => (
                    <div key={idx} className="bg-white/40 p-6 rounded-3xl border border-white/20 hover:bg-white/60 transition-colors">
                      <div className="flex items-start gap-4">
                        <div className="w-16 pt-1 text-[11px] font-black opacity-30 whitespace-nowrap">
                          {achievement.year}
                        </div>
                        <div>
                          <h3 className="font-bold text-natural-text mb-1">{achievement.title}</h3>
                          <p className="text-sm opacity-60">{achievement.desc}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.section>

              {/* Discography */}
              <motion.section variants={itemVariants} className="space-y-6">
                <div className="flex items-center gap-3">
                  <Music className="w-6 h-6 text-natural-accent" />
                  <div className="serif">
                    <h2 className="text-3xl font-bold tracking-tight">音乐作品</h2>
                    <p className="text-[10px] tracking-[0.4em] opacity-40 uppercase font-black">DISCOGRAPHY</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {t('albums').map((album: any) => (
                    <div 
                      key={album.name}
                      className="bg-white/40 rounded-[40px] border border-white/20 overflow-hidden transition-all"
                    >
                      <button 
                        onClick={() => toggleAlbum(album.name)}
                        className="w-full text-left p-6 flex items-center justify-between cursor-pointer hover:bg-white/40 transition-colors"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-4">
                            <h3 className="serif text-xl font-bold">{album.name}</h3>
                            <span className="text-[10px] uppercase font-black opacity-30">{album.year}</span>
                          </div>
                          <p className="text-sm opacity-50">{album.desc}</p>
                        </div>
                        <ChevronRight className={`w-6 h-6 opacity-40 transition-transform ${expandedAlbums.includes(album.name) ? 'rotate-90' : ''}`} />
                      </button>

                      <AnimatePresence>
                        {expandedAlbums.includes(album.name) && (
                          <motion.div 
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                          >
                            <div className="px-6 pb-6 grid grid-cols-1 md:grid-cols-2 gap-3 border-t border-natural-accent/5 pt-6">
                              {album.tracks.map((track: any) => (
                                <button 
                                  key={track.id}
                                  onClick={() => setSelectedSong(track)}
                                  className="group p-4 rounded-3xl bg-white/40 hover:bg-white/80 border border-white/20 text-left transition-all hover:scale-[1.02]"
                                >
                                  <h4 className="font-bold text-sm mb-1">《{track.name}》</h4>
                                  <p className="text-[10px] opacity-40 line-clamp-1">{track.desc}</p>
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
            </div>
          </motion.div>
        </motion.div>
      </main>

      {/* Lyrics Modal */}
      <AnimatePresence>
        {selectedSong && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 backdrop-blur-md bg-natural-bg/80 md:ml-64"
            onClick={() => setSelectedSong(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-[48px] w-full max-w-xl p-10 md:p-16 shadow-2xl max-h-[80vh] overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              <div className="text-center space-y-8">
                <div className="space-y-2">
                  <h3 className="serif text-4xl font-bold">《{selectedSong.name}》</h3>
                  <p className="text-natural-accent/50 text-[10px] uppercase tracking-[0.3em] font-bold">歌词 LYRICS</p>
                </div>
                <p className="body-font text-lg leading-loose text-natural-text/80 whitespace-pre-wrap text-balance italic">
                  {selectedSong.lyrics}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
