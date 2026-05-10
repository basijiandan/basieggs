/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Tv, Star, Award } from 'lucide-react';
import { MAO_BUYI_DATA } from '../constants';
import { useLanguage } from '../hooks/useLanguage';

export default function VarietyPage() {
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

  // Group shows by role type
  const getShowIcon = (year: string) => {
    const yearNum = parseInt(year);
    if (yearNum <= 2018) return '🏆';
    if (yearNum <= 2020) return '🎯';
    return '⭐';
  };

  const getShowColor = (role: string) => {
    if (role.includes('冠军')) return 'from-yellow-100 to-yellow-50';
    if (role.includes('导师') || role.includes('教练')) return 'from-purple-100 to-purple-50';
    return 'from-blue-100 to-blue-50';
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
              <Tv className="w-8 h-8 text-natural-accent" />
            </div>
            <h1 className="serif text-5xl md:text-6xl font-bold">综艺历程</h1>
            <p className="text-lg opacity-60">回顾毛不易在综艺节目中的精彩表现与成长足迹</p>
          </motion.div>

          {/* Timeline View */}
          <motion.div variants={itemVariants} className="relative">
            {/* Vertical line for desktop */}
            <div className="hidden md:block absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-natural-accent via-natural-accent/50 to-natural-accent/20 rounded-full ml-12"></div>

            <div className="space-y-6">
              {t('shows').map((show: any, idx: number) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  whileHover={{ x: 5 }}
                  className="relative md:ml-32"
                >
                  {/* Timeline dot for desktop */}
                  <div className="hidden md:block absolute -left-[52px] top-6 w-6 h-6 rounded-full bg-natural-accent border-4 border-natural-bg shadow-lg z-10"></div>

                  {/* Content Card */}
                  <div className={`group bg-gradient-to-br ${getShowColor(show.role)} border border-white/40 p-8 rounded-[40px] hover:shadow-lg transition-all`}>
                    <div className="flex items-start gap-4 md:gap-8">
                      {/* Year Badge */}
                      <div className="flex-shrink-0 text-center">
                        <div className="w-16 h-16 rounded-full bg-white/50 backdrop-blur-xl flex flex-col items-center justify-center border border-white/40 shadow-lg">
                          <span className="text-2xl font-bold text-natural-accent">{show.year}</span>
                          <span className="text-xs opacity-50 font-bold">年</span>
                        </div>
                      </div>

                      {/* Show Details */}
                      <div className="flex-grow">
                        <h3 className="serif text-2xl font-bold mb-2 text-natural-text">{show.name}</h3>
                        <div className="flex items-center gap-3 mb-4">
                          <Award className="w-5 h-5 text-natural-accent opacity-60" />
                          <span className="inline-block px-4 py-1.5 rounded-full bg-white/40 border border-white/50 text-sm font-bold text-natural-text">
                            {show.role}
                          </span>
                        </div>
                        <p className="text-sm opacity-70 leading-relaxed">
                          {getShowDescription(show.name, show.role, show.year)}
                        </p>
                      </div>

                      {/* Icon */}
                      <div className="text-4xl opacity-0 group-hover:opacity-100 transition-opacity">
                        {getShowIcon(show.year)}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Stats Section */}
          <motion.section variants={itemVariants} className="mt-16">
            <h2 className="serif text-3xl font-bold mb-8">参演亮点</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { 
                  title: '出道契机',
                  content: '《明日之子》全国总决赛冠军',
                  icon: '🏆'
                },
                { 
                  title: '多面发展',
                  content: '从选手→逆战歌手→导师→教练的全方位成长',
                  icon: '📈'
                },
                { 
                  title: '广泛认可',
                  content: '参与6个综艺节目，展示多样化艺术才能',
                  icon: '⭐'
                }
              ].map((stat, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white/40 p-8 rounded-[40px] border border-white/20 text-center space-y-4"
                >
                  <div className="text-5xl">{stat.icon}</div>
                  <h3 className="serif font-bold text-lg">{stat.title}</h3>
                  <p className="text-sm opacity-70">{stat.content}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Career Timeline Summary */}
          <motion.section variants={itemVariants} className="mt-16 bg-natural-accent/5 p-10 rounded-[40px] border border-natural-accent/20">
            <h2 className="serif text-2xl font-bold mb-6">职业发展线</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-6">
                <div className="w-24 font-bold text-natural-accent">2017</div>
                <div className="flex-grow">
                  <div className="h-2 bg-gradient-to-r from-natural-accent to-natural-accent/20 rounded-full"></div>
                </div>
                <span className="text-sm opacity-60">选手时代</span>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-24 font-bold text-natural-accent">2018-2020</div>
                <div className="flex-grow">
                  <div className="h-2 bg-gradient-to-r from-natural-accent via-natural-accent/50 to-natural-accent/20 rounded-full"></div>
                </div>
                <span className="text-sm opacity-60">综艺嘉宾时期</span>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-24 font-bold text-natural-accent">2019至今</div>
                <div className="flex-grow">
                  <div className="h-2 bg-gradient-to-r from-natural-accent to-natural-accent/5 rounded-full"></div>
                </div>
                <span className="text-sm opacity-60">导师/教练阶段</span>
              </div>
            </div>
          </motion.section>
        </motion.div>
      </main>
    </div>
  );
}

// Helper function to get show descriptions
function getShowDescription(name: string, role: string, year: string): string {
  const descriptions: Record<string, string> = {
    '《明日之子》': '腾讯视频大型选秀节目，毛不易以扎实的唱功和深情的表演赢得评委和观众的一致认可，最终荣登全国总决赛冠军宝座。',
    '《歌手2018》': '以"逆战歌手"身份登场，与众多实力歌手同台较量，展现了非凡的舞台实力和心理素质。',
    '《明日之子水晶时代》': '从参赛选手晋升为导师，开始传道授业，见证新一代音乐人的成长。',
    '《创造营2020》': '担任教练团成员，为学员提供专业的音乐指导和创意建议。',
    '《毛雪汪》': '以常驻嘉宾身份参与，轻松幽默的互动展现了他在综艺中的多面魅力。',
    '《舞台2023》': '作为舞台推荐人，向观众推介优秀的音乐作品和新兴艺术家。',
  };

  return descriptions[name] || `在${name}中担任${role}，贡献了精彩的表现。`;
}
