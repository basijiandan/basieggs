/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { MessageSquare, Send, Heart, MessageCircle, User } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

interface Message {
  id: string;
  author: string;
  content: string;
  avatar: string;
  timestamp: string;
  likes: number;
  liked: boolean;
  city?: string;
}

export default function MessagesPage() {
  const { t } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      author: '夜雨听歌',
      content: '毛哥的歌总是能在我最疲惫的时候治愈我，特别喜欢《消愁》，一杯敬朝阳，一杯敬月光！',
      avatar: '👤',
      timestamp: '2天前',
      likes: 128,
      liked: false,
      city: '北京'
    },
    {
      id: '2',
      author: '星辰大海',
      content: '冒险精神巡演真的太棒了！毛哥现场的表现超级认真，每一首歌都唱得很用心，值得推荐！',
      avatar: '🌟',
      timestamp: '1天前',
      likes: 95,
      liked: false,
      city: '上海'
    },
    {
      id: '3',
      author: '林间小屋',
      content: '不易哥的词写得真好，平凡的生活在他笔下都闪闪发光。期待新作品！',
      avatar: '🏡',
      timestamp: '3天前',
      likes: 64,
      liked: false,
      city: '杭州'
    },
    {
      id: '4',
      author: '音乐梦想家',
      content: '最喜欢《海上日记》，每次听都能感受到那种漂泊中的温暖。毛哥真的是天才词曲人！',
      avatar: '🎵',
      timestamp: '5天前',
      likes: 82,
      liked: false,
      city: '深圳'
    },
  ]);

  const [newAuthor, setNewAuthor] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newCity, setNewCity] = useState('');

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

  const handleAddMessage = () => {
    if (newAuthor.trim() && newContent.trim()) {
      const newMessage: Message = {
        id: Date.now().toString(),
        author: newAuthor,
        content: newContent,
        avatar: '💬',
        timestamp: '刚刚',
        likes: 0,
        liked: false,
        city: newCity || '未知城市'
      };
      setMessages([newMessage, ...messages]);
      setNewAuthor('');
      setNewContent('');
      setNewCity('');
    }
  };

  const toggleLike = (id: string) => {
    setMessages(messages.map(msg => 
      msg.id === id 
        ? { ...msg, liked: !msg.liked, likes: msg.liked ? msg.likes - 1 : msg.likes + 1 }
        : msg
    ));
  };

  return (
    <div className="min-h-screen bg-natural-bg text-natural-text font-sans selection:bg-natural-accent/20 md:ml-64 pt-16 md:pt-0">
      <main className="max-w-4xl mx-auto px-6 py-12 md:py-20">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-12"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center space-y-4 mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <MessageSquare className="w-8 h-8 text-natural-accent" />
            </div>
            <h1 className="serif text-5xl md:text-6xl font-bold">粉丝留言</h1>
            <p className="text-lg opacity-60">与其他粉丝分享你对毛不易音乐的感受与故事</p>
          </motion.div>

          {/* Message Form */}
          <motion.div variants={itemVariants} className="bg-gradient-to-br from-white/50 to-white/30 p-8 rounded-[40px] border border-white/40 shadow-soft">
            <h2 className="serif text-2xl font-bold mb-6">分享你的故事</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold mb-2">你的昵称</label>
                  <input
                    type="text"
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    placeholder="输入你的昵称"
                    className="w-full px-4 py-3 rounded-2xl bg-white/60 border border-white/40 focus:outline-none focus:ring-2 focus:ring-natural-accent/50 text-natural-text placeholder-natural-text/40"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">你的城市（可选）</label>
                  <input
                    type="text"
                    value={newCity}
                    onChange={(e) => setNewCity(e.target.value)}
                    placeholder="例如：北京"
                    className="w-full px-4 py-3 rounded-2xl bg-white/60 border border-white/40 focus:outline-none focus:ring-2 focus:ring-natural-accent/50 text-natural-text placeholder-natural-text/40"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">你的留言</label>
                <textarea
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder="分享你对毛不易音乐的看法、故事或感受..."
                  rows={5}
                  className="w-full px-4 py-3 rounded-2xl bg-white/60 border border-white/40 focus:outline-none focus:ring-2 focus:ring-natural-accent/50 text-natural-text placeholder-natural-text/40 resize-none"
                />
              </div>
              <div className="flex gap-4">
                <button
                  onClick={handleAddMessage}
                  disabled={!newAuthor.trim() || !newContent.trim()}
                  className="flex-grow bg-natural-accent text-white px-8 py-3 rounded-full font-bold flex items-center justify-center gap-2 hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-natural-accent/30"
                >
                  <Send className="w-5 h-5" />
                  发送留言
                </button>
              </div>
            </div>
          </motion.div>

          {/* Messages List */}
          <motion.section variants={itemVariants} className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <MessageCircle className="w-6 h-6 text-natural-accent" />
              <div className="serif">
                <h2 className="text-3xl font-bold">留言墙</h2>
                <p className="text-[10px] tracking-[0.4em] opacity-40 uppercase font-black">MESSAGES</p>
              </div>
            </div>

            <div className="space-y-4">
              <AnimatePresence>
                {messages.map((msg, idx) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                    className="group bg-white/40 hover:bg-white/60 border border-white/20 rounded-[40px] p-8 transition-all hover:shadow-lg"
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start gap-4 flex-grow">
                        <div className="w-12 h-12 rounded-full bg-natural-accent/10 flex items-center justify-center text-2xl flex-shrink-0 border border-natural-accent/20">
                          {msg.avatar}
                        </div>
                        <div>
                          <div className="flex items-center gap-3 mb-1">
                            <h3 className="font-bold text-natural-text">{msg.author}</h3>
                            {msg.city && (
                              <span className="px-3 py-1 rounded-full bg-natural-accent/10 text-natural-accent text-[10px] font-bold uppercase tracking-wider">
                                {msg.city}
                              </span>
                            )}
                          </div>
                          <p className="text-[10px] opacity-50">{msg.timestamp}</p>
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <p className="text-natural-text/90 leading-relaxed mb-6 text-left">
                      {msg.content}
                    </p>

                    {/* Actions */}
                    <div className="flex items-center gap-4 pt-4 border-t border-natural-accent/10">
                      <button
                        onClick={() => toggleLike(msg.id)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
                          msg.liked
                            ? 'bg-red-100 text-red-500'
                            : 'bg-natural-accent/10 text-natural-accent hover:bg-natural-accent/20'
                        }`}
                      >
                        <Heart className={`w-4 h-4 ${msg.liked ? 'fill-current' : ''}`} />
                        <span className="text-sm font-bold">{msg.likes}</span>
                      </button>
                      <span className="text-[10px] opacity-50 ml-auto">留言#{idx + 1}</span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {messages.length === 0 && (
              <div className="text-center py-16">
                <MessageSquare className="w-16 h-16 mx-auto opacity-20 mb-4" />
                <p className="opacity-60">还没有留言，成为第一个分享故事的粉丝吧！</p>
              </div>
            )}
          </motion.section>

          {/* Info Box */}
          <motion.div variants={itemVariants} className="bg-natural-accent/5 p-8 rounded-[40px] border border-natural-accent/20">
            <h3 className="serif font-bold text-xl mb-4">留言须知</h3>
            <ul className="space-y-2 text-sm opacity-70">
              <li>✓ 请用文明、友善的语言分享你的感受</li>
              <li>✓ 禁止发布不当内容或进行人身攻击</li>
              <li>✓ 你的留言将被其他粉丝看到，请注意隐私保护</li>
              <li>✓ 我们尊重并珍视每一位粉丝的故事和感受</li>
            </ul>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
}
