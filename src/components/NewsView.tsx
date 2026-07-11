/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Calendar, Clock, ArrowLeft, ArrowRight, User, HelpCircle, Share2, Bookmark } from 'lucide-react';
import { ARTICLES } from '../data';
import { Article } from '../types';

interface NewsViewProps {
  selectedArticleId: string | null;
  setSelectedArticleId: (id: string | null) => void;
}

export default function NewsView({
  selectedArticleId,
  setSelectedArticleId,
}: NewsViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | 'Materials Innovation' | 'Green Tech' | 'Renewables'>('All');
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);

  // Filter Articles
  const filteredArticles = ARTICLES.filter((art) => {
    const matchesSearch =
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.content.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = activeCategory === 'All' || art.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  const categories = ['All', 'Materials Innovation', 'Green Tech', 'Renewables'];

  const handleToggleBookmark = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (bookmarkedIds.includes(id)) {
      setBookmarkedIds(bookmarkedIds.filter((bId) => bId !== id));
    } else {
      setBookmarkedIds([...bookmarkedIds, id]);
    }
  };

  const handleShare = (title: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(`${window.location.href} - Read about: ${title}`);
      alert(`Copied article link to clipboard: "${title}"`);
    } else {
      alert(`Sharing: "${title}"`);
    }
  };

  // Find active reading article
  const activeArticle = ARTICLES.find((a) => a.id === selectedArticleId);

  return (
    <div id="news-view" className="bg-slate-50 text-slate-800 min-h-screen pt-28 pb-24 selection:bg-emerald-100 selection:text-emerald-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <AnimatePresence mode="wait">
          {activeArticle ? (
            /* DETAILED READING MODE */
            <motion.div
              key="article-reader"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="max-w-4xl mx-auto space-y-10"
            >
              {/* Back & Utility row */}
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <button
                  onClick={() => setSelectedArticleId(null)}
                  className="flex items-center space-x-2 text-sm font-bold text-emerald-700 hover:text-emerald-850 transition-colors group"
                >
                  <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                  <span>Back to Research Hub</span>
                </button>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={(e) => handleToggleBookmark(activeArticle.id, e)}
                    className="p-2 bg-white border border-slate-200 rounded-full hover:bg-slate-50 text-slate-600 transition-colors shadow-xs"
                  >
                    <Bookmark className={`h-4.5 w-4.5 ${
                      bookmarkedIds.includes(activeArticle.id) ? 'fill-emerald-600 text-emerald-650' : ''
                    }`} />
                  </button>
                  <button
                    onClick={(e) => handleShare(activeArticle.title, e)}
                    className="p-2 bg-white border border-slate-200 rounded-full hover:bg-slate-50 text-slate-600 transition-colors shadow-xs"
                  >
                    <Share2 className="h-4.5 w-4.5" />
                  </button>
                </div>
              </div>

              {/* Meta information block */}
              <div className="space-y-4">
                <div className="flex items-center space-x-3 text-xs text-emerald-700 font-mono uppercase tracking-widest font-bold">
                  <span className="px-2.5 py-0.5 bg-emerald-50 border border-emerald-250/20 rounded">
                    {activeArticle.category}
                  </span>
                  <span>{activeArticle.date}</span>
                  <span>•</span>
                  <span>{activeArticle.readTime}</span>
                </div>
                
                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-sans text-slate-900 leading-tight">
                  {activeArticle.title}
                </h1>

                {/* Author Block */}
                <div className="flex items-center space-x-3 pt-2">
                  <div className="h-10 w-10 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-700 shrink-0 font-mono text-sm font-bold shadow-xs">
                    {activeArticle.author.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div>
                    <span className="block text-sm font-bold text-slate-900 font-sans">{activeArticle.author.name}</span>
                    <span className="block text-[11px] text-slate-500 font-mono">{activeArticle.author.role}</span>
                  </div>
                </div>
              </div>

              {/* Hero Image */}
              <div className="aspect-video rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-xs">
                <img
                  src={activeArticle.image}
                  alt={activeArticle.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Deep Content rendering (using native typography blocks) */}
              <div className="prose prose-emerald max-w-none text-slate-700 leading-relaxed font-sans space-y-6">
                {activeArticle.content.split('\n\n').map((para, index) => {
                  if (para.startsWith('###')) {
                    return (
                      <h3 key={index} className="text-xl font-bold text-slate-900 font-sans pt-4 tracking-tight">
                        {para.replace('###', '').trim()}
                      </h3>
                    );
                  }
                  if (para.startsWith('-')) {
                    return (
                      <ul key={index} className="list-disc pl-5 space-y-1.5 text-sm text-slate-700">
                        {para.split('\n').map((li, liIdx) => (
                          <li key={liIdx}>{li.replace('-', '').trim()}</li>
                        ))}
                      </ul>
                    );
                  }
                  return (
                    <p key={index} className="text-sm sm:text-base text-slate-650 font-normal leading-relaxed">
                      {para}
                    </p>
                  );
                })}
              </div>

              {/* Footer Author Bio */}
              <div className="p-6 bg-white rounded-2xl border border-slate-200 flex items-start space-x-4 shadow-sm">
                <div className="h-12 w-12 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-700 shrink-0 font-mono text-base font-bold">
                  {activeArticle.author.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <div className="space-y-1 text-sm">
                  <span className="block font-bold text-slate-900">{activeArticle.author.name}</span>
                  <p className="text-xs text-slate-600 font-sans leading-relaxed">
                    A lead writer for Skanska’s central research hub, specialized in evaluating carbon intensity indexes of building envelopes, mass timber integrity, and sustainable sourcing grids.
                  </p>
                </div>
              </div>

            </motion.div>
          ) : (
            /* INSIGHTS DIRECTORY CATALOG */
            <motion.div
              key="insights-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-12"
            >
              {/* Header Titles */}
              <div className="text-center max-w-3xl mx-auto space-y-4">
                <h1 className="text-xs font-mono font-bold tracking-widest text-emerald-700 uppercase">
                  Research & Insights
                </h1>
                <h2 className="text-3xl sm:text-5xl font-extrabold font-sans tracking-tight text-slate-900">
                  Corporate Intelligence Hub
                </h2>
                <p className="text-slate-650 font-sans">
                  Read our technical white papers, ecological studies, and material science disclosures to learn how we are pushing boundaries across active construction sites.
                </p>
              </div>

              {/* Filters search row */}
              <div id="news-search-panel" className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs mb-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                
                {/* Search */}
                <div className="relative md:col-span-4">
                  <Search className="absolute left-3.5 top-3.5 h-5 w-5 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search technical papers..."
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-500 text-sm"
                  />
                </div>

                {/* Category selectors */}
                <div className="md:col-span-8 flex flex-wrap gap-2 justify-start md:justify-end">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat as any)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold tracking-wide transition-all border ${
                        activeCategory === cat
                          ? 'bg-emerald-600 text-white border-emerald-650 shadow-xs'
                          : 'bg-slate-50 text-slate-500 hover:text-slate-800 border-slate-200 shadow-[0_1px_2px_rgba(0,0,0,0.02)]'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

              </div>

              {/* Articles Grid */}
              {filteredArticles.length === 0 ? (
                <div id="no-articles-found" className="text-center py-20 bg-white rounded-2xl border border-slate-200 shadow-sm">
                  <HelpCircle className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-slate-850">No articles match your parameters</h3>
                  <p className="text-slate-500 text-sm mt-1">Try expanding your keyword terms or choosing another category.</p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setActiveCategory('All');
                    }}
                    className="mt-4 px-4 py-2 bg-emerald-600 text-white rounded-lg text-xs font-bold"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {filteredArticles.map((article, index) => (
                    <motion.div
                      key={article.id}
                      id={`article-card-${article.id}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      onClick={() => {
                        setSelectedArticleId(article.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="bg-white rounded-2xl border border-slate-200/80 hover:border-emerald-600/35 cursor-pointer overflow-hidden transition-all duration-300 flex flex-col h-full group shadow-xs hover:shadow-sm"
                    >
                      {/* Image Frame */}
                      <div className="relative aspect-video overflow-hidden bg-slate-100">
                        <img
                          src={article.image}
                          alt={article.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                        />
                        <span className="absolute top-4 left-4 px-2.5 py-1 bg-emerald-600 text-white font-mono text-[9px] font-bold uppercase rounded tracking-wider shadow-sm">
                          {article.category}
                        </span>
                      </div>

                      {/* Content details */}
                      <div className="p-6 md:p-8 flex flex-col flex-grow justify-between space-y-6">
                        <div className="space-y-4">
                          <div className="flex items-center space-x-3 text-xs text-slate-450 font-mono">
                            <span>{article.date}</span>
                            <span>•</span>
                            <span>{article.readTime}</span>
                          </div>
                          
                          <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors font-sans">
                            {article.title}
                          </h3>

                          <p className="text-sm text-slate-600 leading-relaxed font-sans line-clamp-3">
                            {article.excerpt}
                          </p>
                        </div>

                        {/* Interactive utilities row */}
                        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                          <div className="flex items-center space-x-2 text-xs font-bold text-emerald-700">
                            <span>Read Technical Paper</span>
                            <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                          </div>
                          
                          <div className="flex items-center space-x-1">
                            <button
                              onClick={(e) => handleToggleBookmark(article.id, e)}
                              className="p-1.5 hover:bg-slate-50 rounded-lg text-slate-400 hover:text-slate-700 transition-all"
                            >
                              <Bookmark className={`h-4 w-4 ${
                                bookmarkedIds.includes(article.id) ? 'fill-emerald-600 text-emerald-650' : ''
                              }`} />
                            </button>
                            <button
                              onClick={(e) => handleShare(article.title, e)}
                              className="p-1.5 hover:bg-slate-50 rounded-lg text-slate-400 hover:text-slate-700 transition-all"
                            >
                              <Share2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
