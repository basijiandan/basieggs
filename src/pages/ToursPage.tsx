/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { MapPin, Calendar, Music, MapPinIcon, Ticket } from 'lucide-react';
import { MAO_BUYI_DATA } from '../constants';
import { useLanguage } from '../hooks/useLanguage';

export default function ToursPage() {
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

  return (
    <div className="min-h-screen bg-natural-bg text-natural-text font-sans selection:bg-natural-accent/20 md:ml-64 pt-16 md:pt-0">
      <main className="max-w-6xl mx-auto px-6 py-12 md:py-20">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-12"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center space-y-4 mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <MapPin className="w-8 h-8 text-natural-accent" />
            </div>
            <h1 className="serif text-5xl md:text-6xl font-bold">巡回演唱会</h1>
            <p className="text-lg opacity-60">掌握毛不易的最新巡演动态，不错过任何精彩演出</p>
          </motion.div>

          {/* Tour Info Banner */}
          <motion.div variants={itemVariants} className="bg-gradient-to-r from-natural-accent/10 to-natural-accent/5 p-10 rounded-[40px] border border-natural-accent/20">
            <h2 className="serif text-3xl font-bold mb-3">冒险精神巡回演唱会</h2>
            <p className="opacity-70">2024年全国巡演 · 与粉丝们一起踏上音乐冒险之旅</p>
          </motion.div>

          {/* Concert Grid */}
          <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {t('concerts').map((concert: any, idx: number) => {
              const concertDate = new Date(concert.date);
              const isUpcoming = concertDate > new Date();
              
              return (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.02, translateY: -5 }}
                  className={`group rounded-[40px] border overflow-hidden transition-all duration-300 cursor-pointer ${
                    isUpcoming
                      ? 'bg-gradient-to-br from-white/60 to-white/30 border-white/40 shadow-lg hover:shadow-xl'
                      : 'bg-white/30 border-white/20 opacity-75 hover:opacity-90'
                  }`}
                >
                  <div className="p-8">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-6">
                      <div>
                        <h3 className="serif text-2xl font-bold mb-2">{concert.location.split(' · ')[0]}</h3>
                        <p className="text-sm opacity-60 mb-3">{concert.location.split(' · ')[1]}</p>
                      </div>
                      {isUpcoming && (
                        <span className="px-3 py-1 rounded-full bg-natural-accent/20 text-natural-accent text-[11px] font-bold uppercase tracking-wider whitespace-nowrap">
                          即将开演
                        </span>
                      )}
                    </div>

                    {/* Date & Time */}
                    <div className="space-y-4 py-6 border-y border-natural-accent/10">
                      <div className="flex items-center gap-4">
                        <Calendar className="w-5 h-5 text-natural-accent opacity-60" />
                        <div>
                          <p className="text-[10px] uppercase tracking-widest opacity-40 font-bold mb-1">演出日期</p>
                          <p className="font-bold text-lg">{concertDate.toLocaleDateString('zh-CN')}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <MapPinIcon className="w-5 h-5 text-natural-accent opacity-60" />
                        <div>
                          <p className="text-[10px] uppercase tracking-widest opacity-40 font-bold mb-1">场馆</p>
                          <p className="font-bold text-lg">{concert.location.split(' · ')[1]}</p>
                        </div>
                      </div>
                    </div>

                    {/* Tour Name */}
                    <div className="mt-6">
                      <p className="text-[10px] uppercase tracking-widest opacity-40 font-bold mb-2">巡演名称</p>
                      <p className="font-bold text-natural-text/80">{concert.tour}</p>
                    </div>

                    {/* CTA */}
                    <div className="mt-8">
                      <button className={`w-full py-3 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 ${
                        isUpcoming
                          ? 'bg-natural-accent text-white hover:scale-105 shadow-lg shadow-natural-accent/30'
                          : 'bg-natural-accent/10 text-natural-accent/60 cursor-not-allowed'
                      }`}>
                        <Ticket className="w-4 h-4" />
                        {isUpcoming ? '购票信息' : '已结束'}
                      </button>
                    </div>
                  </div>

                  {/* Accent line */}
                  <div className="h-1 bg-gradient-to-r from-natural-accent via-natural-accent/50 to-transparent"></div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Timeline View */}
          <motion.section variants={itemVariants} className="mt-16 space-y-8">
            <div className="flex items-center gap-3">
              <Music className="w-6 h-6 text-natural-accent" />
              <div className="serif">
                <h2 className="text-3xl font-bold">演出日程表</h2>
                <p className="text-[10px] tracking-[0.4em] opacity-40 uppercase font-black">SCHEDULE</p>
              </div>
            </div>

            <div className="space-y-3">
              {t('concerts').map((concert: any, idx: number) => {
                const concertDate = new Date(concert.date);
                const isUpcoming = concertDate > new Date();
                
                return (
                  <motion.div
                    key={idx}
                    whileHover={{ x: 5 }}
                    className="bg-white/40 p-6 rounded-3xl border border-white/20 flex items-center gap-6 group hover:bg-white/60 transition-all"
                  >
                    <div className="w-24 pt-1 text-sm font-bold text-natural-accent">
                      {concertDate.toLocaleDateString('zh-CN')}
                    </div>
                    <div className="flex-grow">
                      <h4 className="font-bold text-natural-text mb-1">{concert.location}</h4>
                      <p className="text-[10px] opacity-50 uppercase tracking-widest">{concert.tour}</p>
                    </div>
                    {isUpcoming && (
                      <div className="px-4 py-2 rounded-full bg-natural-accent/10 text-natural-accent text-[10px] font-bold uppercase tracking-wider whitespace-nowrap">
                        即将开演
                      </div>
                    )}
                    <div className="w-10 h-10 rounded-full bg-natural-accent/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <MapPin className="w-5 h-5 text-natural-accent" />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.section>

          {/* Info Box */}
          <motion.div variants={itemVariants} className="bg-natural-accent/5 p-8 rounded-[40px] border border-natural-accent/20">
            <h3 className="serif font-bold text-xl mb-4">获取最新巡演信息</h3>
            <p className="text-sm opacity-70 mb-6">
              如有演出信息变更或未在列表中看到您想去的城市，欢迎关注官方渠道获取最新动态。所有演出时间及场馆信息以官方公布为准。
            </p>
            <div className="flex gap-4 flex-wrap">
              <button className="px-6 py-2 rounded-full bg-natural-accent text-white font-bold text-sm hover:scale-105 transition-transform">
                关注官方微博
              </button>
              <button className="px-6 py-2 rounded-full border border-natural-accent text-natural-accent font-bold text-sm hover:bg-natural-accent/10 transition-colors">
                订阅通知
              </button>
            </div>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
}
