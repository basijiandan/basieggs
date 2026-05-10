/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Music, Sparkles, ChevronRight } from 'lucide-react';
import { MAO_BUYI_DATA } from '../constants';
import { useLanguage } from '../hooks/useLanguage';
import { Link } from 'react-router-dom';

export default function HomePage() {
  const { t } = useLanguage();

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

  const features = [
    { title: 'nav.about', desc: '了解毛不易的故事与背景', icon: Music, path: '/about' },
    { title: 'nav.timeline', desc: '浏览音乐作品时间线与试听', icon: Music, path: '/timeline' },
    { title: 'nav.tours', desc: '查看巡回演唱会信息', icon: Music, path: '/tours' },
    { title: 'nav.variety', desc: '回顾综艺节目经历', icon: Music, path: '/variety' },
    { title: 'nav.messages', desc: '与其他粉丝分享留言', icon: Music, path: '/messages' },
  ];

  return (
    <div className="min-h-screen bg-natural-bg text-natural-text font-sans selection:bg-natural-accent/20 md:ml-64 pt-16 md:pt-0">
      <main className="max-w-6xl mx-auto px-6 py-12 md:py-20">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-16 md:space-y-24"
        >
          {/* Hero Section */}
          <motion.div variants={itemVariants} className="flex flex-col md:flex-row gap-12 items-center">
            <div className="w-full md:w-1/2">
              <div className="relative">
                <div className="absolute -inset-4 bg-natural-accent/5 rounded-[120px] blur-2xl"></div>
                <div className="relative w-full aspect-[3/4] bg-natural-accent/10 rounded-[120px] overflow-hidden shadow-2xl">
                  <img 
                    src={MAO_BUYI_DATA.actualProfileImage} 
                    alt={MAO_BUYI_DATA.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-6 left-6 right-6 h-14 bg-white/30 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/40 shadow-lg">
                    <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-natural-text">The Soulful Voice</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full md:w-1/2 space-y-8">
              <div>
                <motion.h1 
                  className="serif text-6xl md:text-7xl font-bold mb-3 tracking-tighter"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  {t('name')}
                </motion.h1>
                <motion.p 
                  className="serif text-2xl italic opacity-60 tracking-wide"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  {t('englishName')}
                </motion.p>
              </div>

              <motion.div 
                className="flex flex-wrap gap-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                {t('tags').map((tag: string) => (
                  <span key={tag} className="px-4 py-2 rounded-full border border-natural-accent/30 text-[11px] font-medium uppercase tracking-widest text-natural-accent">
                    {tag}
                  </span>
                ))}
              </motion.div>

              <motion.p 
                className="body-font text-lg leading-relaxed text-natural-text/80 border-l-2 border-natural-accent pl-6 italic py-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                "一杯敬朝阳，一杯敬月光" —— 用平实的文字唱出普通人的心声
              </motion.p>

              <motion.div 
                className="flex gap-4 pt-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <Link
                  to="/about"
                  className="bg-natural-accent text-white px-8 py-4 rounded-full shadow-lg shadow-natural-accent/30 flex items-center gap-2 hover:scale-105 transition-transform"
                >
                  <span className="serif font-bold tracking-[0.1em] uppercase text-sm">了解更多</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </div>
          </motion.div>

          {/* Quick Links Section */}
          <motion.section variants={itemVariants} className="space-y-8">
            <div className="flex items-center gap-4">
              <Sparkles className="w-6 h-6 text-natural-accent" />
              <div className="serif">
                <h2 className="text-3xl font-bold tracking-tight">探索内容</h2>
                <p className="text-[10px] tracking-[0.4em] opacity-40 uppercase font-black">EXPLORE</p>
              </div>
              <div className="h-[1px] flex-grow bg-natural-accent/10"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((feature, idx) => (
                <Link
                  key={idx}
                  to={feature.path}
                  className="group"
                >
                  <div className="bg-white/40 p-8 rounded-[40px] border border-white/20 shadow-soft hover:bg-white/60 hover:shadow-lg transition-all duration-300 cursor-pointer h-full">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 rounded-full bg-natural-accent/10 flex items-center justify-center group-hover:bg-natural-accent group-hover:text-white transition-all">
                        <Sparkles className="w-6 h-6 text-natural-accent group-hover:text-white" />
                      </div>
                      <ChevronRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity text-natural-accent" />
                    </div>
                    <h3 className="serif text-xl font-bold mb-2">{feature.title}</h3>
                    <p className="text-sm opacity-60">{feature.desc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </motion.section>

          {/* Stats Section */}
          <motion.section variants={itemVariants} className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: '发行专辑', value: '4' },
              { label: '歌曲作品', value: '20+' },
              { label: '巡演场次', value: '5+' },
              { label: '综艺节目', value: '6' }
            ].map((stat, idx) => (
              <div key={idx} className="bg-white/40 p-6 rounded-3xl border border-white/20 text-center">
                <div className="serif text-3xl font-bold text-natural-accent mb-2">{stat.value}</div>
                <div className="text-xs opacity-60 uppercase tracking-widest font-bold">{stat.label}</div>
              </div>
            ))}
          </motion.section>
        </motion.div>
      </main>
    </div>
  );
}
