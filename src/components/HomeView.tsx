/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Leaf, ArrowRight, ShieldCheck, Cpu, Building2, RefreshCw, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { PROJECTS, ARTICLES } from '../data';

import sustainableHero from '../assets/images/sustainable_hero_1783406154435.jpg';
import timberConstructionSlide from '../assets/images/timber_construction_slide_1783417454870.jpg';
import infrastructurePourSlide from '../assets/images/infrastructure_pour_slide_1783417470883.jpg';
import ecoInfrastructure from '../assets/images/eco_infrastructure_1783406195289.jpg';

const HERO_SLIDES = [
  {
    image: sustainableHero,
    tag: 'Shape a Net-Zero Future',
    title: 'We Build for a Carbon-Neutral Tomorrow.',
    description: 'Skanska is a premier sustainable developer and general contractor. We combine structural timber, low-carbon geopolymer cements, and smart energy systems to engineer resilient structures.',
  },
  {
    image: timberConstructionSlide,
    tag: 'Mass Timber Architecture',
    title: 'Engineered Wood Structural Slabs.',
    description: 'Expanding the boundaries of heavy timber engineering to construct resilient, carbon-negative communities and commercial structures across North America.',
  },
  {
    image: infrastructurePourSlide,
    tag: 'Low-Carbon Formulations',
    title: 'Rewriting the Chemical Recipe of Concrete.',
    description: 'Substituting traditional clinker with Supplementary Cementitious Materials (SCMs) and volcanic pozzolans to cut concrete embodied footprint by up to 60%.',
  },
  {
    image: ecoInfrastructure,
    tag: 'Smart Logistics & Heavy Machinery',
    title: 'Sustainable Infrastructure & Fleet.',
    description: 'Transitioning to 100% electrified heavy machinery and low-impact material supply loops on active developments to maximize emission reductions.',
  }
];


interface HomeViewProps {
  setCurrentPage: (page: string) => void;
  setSelectedProjectId: (id: string) => void;
  setSelectedArticleId: (id: string) => void;
}

export default function HomeView({
  setCurrentPage,
  setSelectedProjectId,
  setSelectedArticleId,
}: HomeViewProps) {
  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const latestArticles = ARTICLES.slice(0, 2);

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const stats = [
    { value: '48%', label: 'Avg Carbon Reduction', icon: Leaf },
    { value: '92%+', label: 'Waste Diverted', icon: RefreshCw },
    { value: '25+', label: 'LEED Certified Sites', icon: Building2 },
    { value: '0.00', label: 'Safety Incident Goal', icon: ShieldCheck },
  ];

  const handleProjectClick = (id: string) => {
    setSelectedProjectId(id);
    setCurrentPage('projects');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleArticleClick = (id: string) => {
    setSelectedArticleId(id);
    setCurrentPage('news');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="home-view" className="bg-slate-50 text-slate-800 selection:bg-emerald-100 selection:text-emerald-900">
      {/* 1. Hero Section with HD Construction Slideshow */}
      <section id="home-hero" className="relative min-h-screen flex items-center justify-start overflow-hidden pt-28 pb-20 bg-slate-900">
        <div className="absolute inset-0 z-0 bg-slate-950">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 0.96, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.0 }}
              className="absolute inset-0"
            >
              <img
                src={HERO_SLIDES[currentSlide].image}
                alt={HERO_SLIDES[currentSlide].title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover filter brightness-105 contrast-95"
              />
            </motion.div>
          </AnimatePresence>
          {/* Multi-directional smooth radial/linear dark overlays for perfect text contrast while keeping background fully visible */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-slate-950/40"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/70 via-slate-950/30 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-start w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.5 }}
              className="w-full max-w-2xl py-8 space-y-6 text-left select-none"
            >
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 rounded-full text-xs font-mono font-bold uppercase tracking-wider backdrop-blur-md shadow-sm">
                <Sparkles className="h-3 w-3 text-emerald-400 animate-pulse" />
                <span>{HERO_SLIDES[currentSlide].tag}</span>
              </div>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight font-sans text-white leading-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]">
                {HERO_SLIDES[currentSlide].title}
              </h1>
              <p className="text-sm sm:text-base lg:text-lg text-slate-100 font-sans leading-relaxed max-w-xl drop-shadow-[0_1px_5px_rgba(0,0,0,0.6)]">
                {HERO_SLIDES[currentSlide].description}
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4 pt-3">
                <button
                  onClick={() => {
                    setCurrentPage('projects');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full sm:w-auto px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-sm tracking-wide shadow-lg shadow-emerald-950/40 transition-all flex items-center justify-center space-x-2 group hover:scale-105"
                >
                  <span>Explore Projects</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={() => {
                    setCurrentPage('sustainability');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full sm:w-auto px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white rounded-xl font-bold text-sm tracking-wide border border-white/20 shadow-xs transition-all flex items-center justify-center space-x-2 hover:scale-105"
                >
                  <span>Our Carbon Roadmap</span>
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Slide navigation controls */}
        <div className="absolute bottom-8 left-4 right-4 sm:left-8 sm:right-8 z-20 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          {/* Progress Indicator Dots */}
          <div className="flex items-center space-x-2 justify-center sm:justify-start">
            {HERO_SLIDES.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 rounded-full transition-all duration-350 ${
                  currentSlide === index ? 'w-8 bg-emerald-500' : 'w-2 bg-slate-500/60 hover:bg-slate-400'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Prev / Next controls */}
          <div className="flex items-center justify-center space-x-3">
            <button
              onClick={handlePrevSlide}
              className="p-3 rounded-full bg-slate-900/60 border border-slate-750 text-white hover:bg-emerald-600 hover:border-emerald-500 transition-all shadow-md"
              aria-label="Previous Slide"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={handleNextSlide}
              className="p-3 rounded-full bg-slate-900/60 border border-slate-750 text-white hover:bg-emerald-600 hover:border-emerald-500 transition-all shadow-md"
              aria-label="Next Slide"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. Key Statistics Ribbon */}
      <section id="home-stats" className="relative z-20 bg-white border-y border-slate-200/80 py-12 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={i}
                  id={`stat-card-${i}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="text-center md:text-left flex flex-col md:flex-row items-center md:items-start space-y-2 md:space-y-0 md:space-x-4"
                >
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 shrink-0 shadow-xs">
                    <Icon className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div>
                    <span className="block text-3xl sm:text-4xl font-extrabold font-mono text-slate-900 tracking-tight">
                      {stat.value}
                    </span>
                    <span className="block text-xs sm:text-sm text-slate-500 font-sans tracking-wide">
                      {stat.label}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Sustainable Core Values */}
      <section id="home-core-values" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-xs font-mono font-bold tracking-widest text-emerald-700 uppercase">
              How We Build Responsibly
            </h2>
            <p className="text-3xl sm:text-4xl font-extrabold font-sans tracking-tight text-slate-900">
              Commitments That Define Our Generation
            </p>
            <p className="text-slate-600 font-sans">
              Our business strategy is entirely integrated with ESG (Environmental, Social, and Governance) targets. We prove that premium quality civil engineering goes hand-in-hand with climate restoration.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-white rounded-xl border border-slate-200/80 hover:border-emerald-600 transition-all duration-300 group space-y-4 shadow-sm hover:shadow-md">
              <div className="p-3 bg-emerald-50 text-emerald-700 rounded-lg w-fit group-hover:scale-110 transition-transform">
                <Leaf className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 font-sans">Climate Action (Net Zero)</h3>
              <p className="text-sm text-slate-600 leading-relaxed font-sans">
                Active target to reach carbon neutrality on all corporate processes, machinery, and material supply chain by 2040. We are building the machinery and the materials supply network today.
              </p>
            </div>

            <div className="p-8 bg-white rounded-xl border border-slate-200/80 hover:border-emerald-600 transition-all duration-300 group space-y-4 shadow-sm hover:shadow-md">
              <div className="p-3 bg-emerald-50 text-emerald-700 rounded-lg w-fit group-hover:scale-110 transition-transform">
                <RefreshCw className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 font-sans">Material Circularity</h3>
              <p className="text-sm text-slate-600 leading-relaxed font-sans">
                We design buildings as materials banks. By cataloging parts via digital passports, we ensure 95%+ of core structures can be dismantled and recycled, creating high-value circular reuse.
              </p>
            </div>

            <div className="p-8 bg-white rounded-xl border border-slate-200/80 hover:border-emerald-600 transition-all duration-300 group space-y-4 shadow-sm hover:shadow-md">
              <div className="p-3 bg-emerald-50 text-emerald-700 rounded-lg w-fit group-hover:scale-110 transition-transform">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 font-sans">Zero Harm Safety Culture</h3>
              <p className="text-sm text-slate-600 leading-relaxed font-sans">
                Our Injury-Free Environment (IFE) mandate means everyone goes home safely. We implement dynamic sensor arrays, smart wearables, and robust structural protocols on every single project.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Featured Projects Showcase */}
      <section id="home-featured-projects" className="py-24 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
            <div className="space-y-4">
              <h2 className="text-xs font-mono font-bold tracking-widest text-emerald-700 uppercase">
                Featured Work
              </h2>
              <p className="text-3xl sm:text-4xl font-extrabold font-sans tracking-tight text-slate-900">
                Pioneering Projects Across the US
              </p>
            </div>
            <button
              onClick={() => {
                setCurrentPage('projects');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-6 py-3 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 hover:text-slate-900 rounded-lg text-sm font-bold tracking-wide transition-all flex items-center space-x-2 shrink-0 group shadow-xs"
            >
              <span>View All Projects</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project) => (
              <motion.div
                key={project.id}
                id={`featured-proj-${project.id}`}
                whileHover={{ y: -8 }}
                onClick={() => handleProjectClick(project.id)}
                className="bg-slate-50 rounded-xl overflow-hidden border border-slate-200/60 hover:border-emerald-600/55 cursor-pointer transition-all duration-300 flex flex-col h-full group shadow-xs"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 px-2.5 py-1 bg-emerald-600 text-white font-mono text-[10px] font-bold uppercase rounded tracking-wider">
                    {project.category}
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow space-y-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors font-sans">
                      {project.title}
                    </h3>
                    <span className="text-xs text-slate-500 font-mono tracking-tight shrink-0">
                      {project.location}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed font-sans">
                    {project.description}
                  </p>
                  <div className="mt-auto pt-4 border-t border-slate-200/80 grid grid-cols-2 gap-4">
                    <div>
                      <span className="block text-[10px] text-slate-400 uppercase tracking-widest font-mono">
                        LEED Standard
                      </span>
                      <span className="block text-xs font-bold text-emerald-750 font-sans">
                        {project.greenMetrics.leedRating?.split(' ')[0] || 'Target'}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-slate-400 uppercase tracking-widest font-mono">
                        Impact Reduction
                      </span>
                      <span className="block text-[10px] font-bold text-teal-700 font-sans line-clamp-1">
                        {project.greenMetrics.carbonReduction?.split(' vs ')[0] || 'Net Zero target'}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Interactive Carbon Action Teaser */}
      <section id="home-action-teaser" className="py-24 bg-gradient-to-br from-emerald-50/50 via-slate-50 to-white border-t border-slate-200 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-2xl w-fit mx-auto text-emerald-700 mb-2 shadow-xs">
            <Cpu className="h-8 w-8" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-sans tracking-tight text-slate-900 max-w-3xl mx-auto">
            Calculate the Carbon Potential of Your Next Structure
          </h2>
          <p className="text-slate-650 max-w-2xl mx-auto font-sans leading-relaxed">
            We developed a proprietary construction carbon analytics calculator. Try our interactive tool to see how substituting materials with mass timber or geopolymer cements dramatically offsets operational and embodied greenhouse gases.
          </p>
          <button
            onClick={() => {
              setCurrentPage('sustainability');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="px-8 py-4 bg-emerald-600 hover:bg-emerald-750 text-white rounded-lg font-bold tracking-wide transition-all shadow-md inline-flex items-center space-x-2 hover:scale-105"
          >
            <span>Launch Interactive Carbon Calculator</span>
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </section>

      {/* 6. Latest Insights */}
      <section id="home-insights" className="py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
            <div className="space-y-4">
              <h2 className="text-xs font-mono font-bold tracking-widest text-emerald-700 uppercase">
                Insights & Research
              </h2>
              <p className="text-3xl sm:text-4xl font-extrabold font-sans tracking-tight text-slate-900">
                Advancing the Science of Construction
              </p>
            </div>
            <button
              onClick={() => {
                setCurrentPage('news');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-6 py-3 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 hover:text-slate-900 rounded-lg text-sm font-bold tracking-wide transition-all flex items-center space-x-2 shrink-0 group shadow-xs"
            >
              <span>Explore All Insights</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {latestArticles.map((article) => (
              <motion.div
                key={article.id}
                id={`latest-art-${article.id}`}
                whileHover={{ x: 6 }}
                onClick={() => handleArticleClick(article.id)}
                className="p-8 bg-white rounded-xl border border-slate-200/80 hover:border-emerald-600/30 cursor-pointer transition-all duration-300 flex flex-col justify-between space-y-6 shadow-sm hover:shadow-md"
              >
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 text-xs text-slate-500 font-mono">
                    <span className="px-2 py-0.5 bg-emerald-50 rounded text-emerald-700 font-bold">
                      {article.category}
                    </span>
                    <span>{article.date}</span>
                    <span>•</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 hover:text-emerald-700 transition-colors font-sans">
                    {article.title}
                  </h3>
                  <p className="text-sm text-slate-650 leading-relaxed font-sans line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-slate-200/60 text-sm font-semibold text-emerald-700 group">
                  <span className="font-sans">Read Full Article</span>
                  <ArrowRight className="h-4 w-4 text-emerald-600" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
