/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';
import { Home, Info, Music, MapPin, Tv, MessageSquare, Menu, X, Globe, ChevronRight } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

export default function Navigation() {
  const { language, setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false);
  const location = useLocation();
  const menuRef = useRef<HTMLDivElement>(null);
  const languageMenuRef = useRef<HTMLDivElement>(null);

  const languages = [
    { code: 'zh', name: '中文', flag: '🇨🇳' },
    { code: 'ja', name: '日本語', flag: '🇯🇵' },
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'th', name: 'ไทย', flag: '🇹🇭' }
  ];

  const navItems = [
    { name: t('nav.home'), path: '/', icon: Home },
    { name: t('nav.about'), path: '/about', icon: Info },
    { name: t('nav.timeline'), path: '/timeline', icon: Music },
    { name: t('nav.tours'), path: '/tours', icon: MapPin },
    { name: t('nav.variety'), path: '/variety', icon: Tv },
    { name: t('nav.messages'), path: '/messages', icon: MessageSquare },
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
      if (languageMenuRef.current && !languageMenuRef.current.contains(event.target as Node)) {
        setIsLanguageMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden md:fixed md:top-0 md:left-0 md:h-screen md:w-64 md:flex md:flex-col md:items-start md:justify-start md:p-8 md:z-30 md:bg-gradient-to-b md:from-natural-bg md:to-natural-bg/95 md:border-r md:border-natural-accent/5">
        {/* Logo */}
        <Link to="/" className="mb-12 group">
          <div className="flex items-center gap-3 cursor-pointer">
            <div className="w-10 h-10 rounded-full bg-natural-accent/20 flex items-center justify-center group-hover:bg-natural-accent/30 transition-colors">
              <Music className="w-5 h-5 text-natural-accent" />
            </div>
            <span className="serif text-xl font-bold text-natural-accent tracking-tight">毛不易</span>
          </div>
        </Link>

        {/* Navigation Links */}
        <div className="space-y-2 mb-auto">
          {navItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`group flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 ${
                  isActive
                    ? 'bg-natural-accent text-white shadow-lg shadow-natural-accent/20'
                    : 'text-natural-text hover:bg-natural-accent/10'
                }`}
              >
                <IconComponent className={`w-5 h-5 transition-transform group-hover:scale-110 ${isActive ? 'text-white' : 'text-natural-accent'}`} />
                <span className="font-medium">{item.name}</span>
              </Link>
            );
          })}
        </div>

        {/* Language Selector - Desktop */}
        <div className="w-full pt-8 border-t border-natural-accent/10" ref={languageMenuRef}>
          <button
            onClick={() => setIsLanguageMenuOpen(!isLanguageMenuOpen)}
            className="w-full bg-white/40 backdrop-blur-xl px-4 py-2 rounded-2xl border border-white/40 flex items-center justify-between hover:bg-white/60 transition-colors"
          >
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-natural-accent" />
              <span className="text-sm font-medium">{languages.find(l => l.code === language)?.flag}</span>
            </div>
            <ChevronRight className={`w-4 h-4 transition-transform ${isLanguageMenuOpen ? 'rotate-90' : ''}`} />
          </button>

          <AnimatePresence>
            {isLanguageMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute top-full left-8 right-8 mt-2 bg-white/90 backdrop-blur-xl rounded-2xl border border-white/40 overflow-hidden"
              >
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLanguage(lang.code as any);
                      setIsLanguageMenuOpen(false);
                    }}
                    className={`w-full px-4 py-2 text-left hover:bg-natural-accent/10 transition-colors flex items-center gap-3 text-sm ${
                      language === lang.code ? 'bg-natural-accent/20 text-natural-accent' : ''
                    }`}
                  >
                    <span>{lang.flag}</span>
                    <span className="font-medium">{lang.name}</span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-30 bg-natural-bg border-b border-natural-accent/5 p-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-natural-accent/20 flex items-center justify-center">
            <Music className="w-4 h-4 text-natural-accent" />
          </div>
          <span className="serif font-bold text-natural-accent text-lg">毛不易</span>
        </Link>

        <div className="flex items-center gap-3">
          {/* Mobile Language Selector */}
          <div ref={languageMenuRef} className="relative">
            <button
              onClick={() => setIsLanguageMenuOpen(!isLanguageMenuOpen)}
              className="bg-white/40 px-3 py-1.5 rounded-full text-sm hover:bg-white/60 transition-colors"
            >
              {languages.find(l => l.code === language)?.flag}
            </button>
            <AnimatePresence>
              {isLanguageMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="absolute top-full right-0 mt-2 bg-white/90 rounded-xl border border-white/40 overflow-hidden min-w-[100px]"
                >
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code as any);
                        setIsLanguageMenuOpen(false);
                      }}
                      className={`w-full px-3 py-2 text-left text-xs hover:bg-natural-accent/10 transition-colors ${
                        language === lang.code ? 'bg-natural-accent/20' : ''
                      }`}
                    >
                      {lang.flag} {lang.name}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-full hover:bg-natural-accent/10 transition-colors"
          >
            {isOpen ? (
              <X className="w-6 h-6 text-natural-accent" />
            ) : (
              <Menu className="w-6 h-6 text-natural-accent" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={menuRef}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden fixed top-16 left-0 right-0 z-20 bg-white/95 backdrop-blur-xl border-b border-natural-accent/5 p-4 space-y-2"
          >
            {navItems.map((item) => {
              const IconComponent = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all ${
                    isActive
                      ? 'bg-natural-accent text-white'
                      : 'text-natural-text hover:bg-natural-accent/10'
                  }`}
                >
                  <IconComponent className="w-5 h-5" />
                  <span className="font-medium">{item.name}</span>
                </Link>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
