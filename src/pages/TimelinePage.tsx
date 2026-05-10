/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Music, Play, Pause, Calendar, X } from 'lucide-react';
import { MAO_BUYI_DATA } from '../constants';
import { useLanguage } from '../hooks/useLanguage';

interface TimelineItem {
  year: string;
  album: string;
  desc: string;
  tracks: typeof MAO_BUYI_DATA.albums[0]['tracks'];
}

export default function TimelinePage() {
  const { t } = useLanguage();
  const [selectedTrack, setSelectedTrack] = useState<typeof MAO_BUYI_DATA.albums[0]['tracks'][0] | null>(null);
  const [playingTrackId, setPlayingTrackId] = useState<string | null>(null);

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

  // Build timeline from albums
  const timeline: TimelineItem[] = t('albums').map((album: any) => ({
    year: album.year,
    album: album.name,
    desc: album.desc,
    tracks: album.tracks
  }));

  return (
    <div className="min-h-screen bg-natural-bg text-natural-text font-sans selection:bg-natural-accent/20 md:ml-64 pt-16 md:pt-0">
      <main className="max-w-5xl mx-auto px-6 py-12 md:py-20">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-12"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center space-y-4 mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Calendar className="w-8 h-8 text-natural-accent" />
            </div>
            <h1 className="serif text-5xl md:text-6xl font-bold">音乐时间线</h1>
            <p className="text-lg opacity-60">浏览毛不易的音乐作品发布时间线，点击试听音乐片段</p>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Center line for desktop */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-natural-accent to-natural-accent/20"></div>

            <div className="space-y-12">
              {timeline.map((item, idx) => (
                <motion.div 
                  key={idx}
                  variants={itemVariants}
                  className={`relative flex ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  {/* Desktop: Left/Right content */}
                  <div className="w-full md:w-1/2 flex flex-col items-start md:items-start">
                    <div className={`w-full ${idx % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                      <div className="bg-white/40 p-8 rounded-[40px] border border-white/20 hover:bg-white/60 transition-all">
                        <div className="flex items-center gap-3 mb-3">
                          <span className="serif text-3xl font-bold text-natural-accent">{item.year}</span>
                          <div className="flex-grow h-[1px] bg-natural-accent/20"></div>
                        </div>
                        <h3 className="serif text-2xl font-bold mb-2">{item.album}</h3>
                        <p className="text-sm opacity-60 mb-6">{item.desc}</p>

                        {/* Tracks */}
                        <div className="space-y-3">
                          {item.tracks.map((track) => (
                            <motion.button
                              key={track.id}
                              onClick={() => setSelectedTrack(track)}
                              whileHover={{ scale: 1.02 }}
                              className="w-full group text-left p-4 rounded-2xl bg-natural-accent/10 hover:bg-natural-accent/20 transition-all flex items-start justify-between"
                            >
                              <div className="min-w-0 flex-1">
                                <h4 className="font-bold text-natural-text mb-1">《{track.name}》</h4>
                                <p className="text-xs opacity-50 line-clamp-1">{track.desc}</p>
                              </div>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setPlayingTrackId(playingTrackId === track.id ? null : track.id);
                                }}
                                className="ml-3 flex-shrink-0 w-8 h-8 rounded-full bg-natural-accent/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                              >
                                {playingTrackId === track.id ? (
                                  <Pause className="w-4 h-4 text-natural-accent" />
                                ) : (
                                  <Play className="w-4 h-4 text-natural-accent ml-0.5" />
                                )}
                              </button>
                            </motion.button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Timeline dot */}
                  <div className="absolute left-6 md:left-1/2 top-0 transform md:-translate-x-1/2 w-4 h-4 rounded-full bg-natural-accent border-4 border-natural-bg shadow-lg"></div>

                  {/* Mobile: Timeline indicator */}
                  <div className="w-full md:w-1/2 md:hidden"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </main>

      {/* Track Detail Modal */}
      <AnimatePresence>
        {selectedTrack && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 backdrop-blur-md bg-natural-bg/80 md:ml-64"
            onClick={() => setSelectedTrack(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-[48px] w-full max-w-2xl p-10 md:p-16 shadow-2xl max-h-[80vh] overflow-y-auto relative"
              onClick={e => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedTrack(null)}
                className="absolute top-8 right-8 p-2 rounded-full hover:bg-slate-100 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="space-y-8">
                {/* Song Header */}
                <div className="text-center space-y-3">
                  <div className="w-20 h-20 mx-auto rounded-full bg-natural-accent/10 flex items-center justify-center">
                    <Music className="w-10 h-10 text-natural-accent" />
                  </div>
                  <h2 className="serif text-4xl font-bold">《{selectedTrack.name}》</h2>
                  <p className="text-natural-accent text-sm opacity-70">{selectedTrack.desc}</p>
                </div>

                {/* Play Controls */}
                <div className="flex gap-4 justify-center">
                  <button 
                    onClick={() => setPlayingTrackId(playingTrackId === selectedTrack.id ? null : selectedTrack.id)}
                    className="bg-natural-accent text-white px-8 py-3 rounded-full hover:scale-105 transition-transform flex items-center gap-2 shadow-lg shadow-natural-accent/30"
                  >
                    {playingTrackId === selectedTrack.id ? (
                      <>
                        <Pause className="w-5 h-5" />
                        <span className="font-bold">暂停</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-5 h-5 ml-1" />
                        <span className="font-bold">试听</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Lyrics */}
                <div className="space-y-4 pt-8 border-t border-natural-accent/10">
                  <h3 className="serif font-bold text-lg">歌词 LYRICS</h3>
                  <p className="body-font text-base leading-loose whitespace-pre-wrap text-natural-text/80 text-justify italic">
                    {selectedTrack.lyrics}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
