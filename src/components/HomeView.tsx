/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Leaf, ArrowRight, ShieldCheck, Cpu, Building2, RefreshCw, Sparkles, ChevronRight, Zap, Globe, MapPin, Radio, TrainFront, Maximize2, ZoomIn } from 'lucide-react';
import { PROJECTS, ARTICLES } from '../data';
import ImageLightboxModal from './ImageLightboxModal';

import heroVideo from '../assets/Video/hero_video.mp4';
import giftCityImg from '../assets/images/CITIIS 2.0 Urban Infrastructure Projects.png';
import airportImg from '../assets/images/Projectimages/Jan De Nul Dredging and marine infrastructure.png';
import chenabBridgeImg from '../assets/images/Projectimages/Mumbai Trans Harbour Link (Atal Setu) Fincantieri Infrastructure (consultancytechnology support on packages) Engineering support.png';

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

  // Interactive tab state for India Partnerships section on Home Page
  const [activeIndiaTabIndex, setActiveIndiaTabIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const indiaPartnershipTabs = [
    {
      id: 'gift-city',
      title: 'GIFT City (Gujarat International Finance Tec-City)',
      subtitle: 'India\'s first operational smart city and international financial services tech hub.',
      capacityLabel: 'CAPACITY / SCOPE',
      capacityValue: '$20 Billion FinTech Hub',
      partnerLabel: 'KEY PARTNER',
      partnerValue: 'Larsen & Toubro (L&T)',
      location: 'Gandhinagar, Gujarat, India',
      subcontractor: 'Clark Construction',
      image: giftCityImg,
      icon: Building2
    },
    {
      id: 'navi-mumbai-airport',
      title: 'Navi Mumbai International Airport',
      subtitle: 'Multi-terminal greenfield airport featuring dual parallel runways and aviation hub.',
      capacityLabel: 'CAPACITY / SCOPE',
      capacityValue: '60M Passengers / Year',
      partnerLabel: 'KEY PARTNER',
      partnerValue: 'L&T & Adani Airports',
      location: 'Navi Mumbai, Maharashtra, India',
      subcontractor: 'Clark Construction',
      image: airportImg,
      icon: Globe
    },
    {
      id: 'chenab-bridge',
      title: 'Chenab Rail Bridge / USBRL',
      subtitle: 'World\'s highest railway bridge at 359m elevation, connecting Kashmir with the rail network.',
      capacityLabel: 'CAPACITY / SCOPE',
      capacityValue: '359m Height Steel Arch',
      partnerLabel: 'KEY PARTNER',
      partnerValue: 'Afcons & Konkan Railway',
      location: 'Jammu & Kashmir, India',
      subcontractor: 'Clark Construction',
      image: chenabBridgeImg,
      icon: TrainFront
    }
  ];

  const activeTab = indiaPartnershipTabs[activeIndiaTabIndex];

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

  const navigateToIndiaPartnerships = () => {
    setCurrentPage('india-partnerships');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="home-view" className="bg-slate-50 text-slate-800 selection:bg-emerald-100 selection:text-emerald-900">
      {/* 1. Hero Section with Muted Background Video */}
      <section id="home-hero" className="relative min-h-screen flex items-center justify-start overflow-hidden pt-28 pb-20 bg-slate-950">
        {/* Background Video Layer */}
        <div className="absolute inset-0 z-0 bg-slate-950">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover filter brightness-95"
          >
            <source src={heroVideo} type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          {/* Subtle smooth overlays for crisp readability while keeping video bright and vibrant */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/70 via-slate-950/35 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-slate-950/20"></div>
        </div>

        {/* Hero Text Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-start w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-2xl py-8 space-y-6 text-left select-none bg-slate-900/35 backdrop-blur-xs p-6 sm:p-8 rounded-2xl border border-white/10 shadow-2xl"
          >
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 rounded-full text-xs font-mono font-bold uppercase tracking-wider backdrop-blur-md shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-emerald-400 animate-pulse" />
              <span>Shape a Net-Zero Future</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight font-sans text-white leading-tight drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]">
              We Build for a Carbon-Neutral Tomorrow.
            </h1>

            <p className="text-base sm:text-lg text-slate-100 font-sans leading-relaxed max-w-xl drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
              Skanska is a premier sustainable developer and general contractor. We combine structural timber, low-carbon geopolymer cements, and smart energy systems to engineer resilient structures.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
              <button
                onClick={() => {
                  setCurrentPage('projects');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full sm:w-auto px-7 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-sm tracking-wide shadow-xl shadow-emerald-950/50 transition-all flex items-center justify-center space-x-2 group hover:scale-105"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={navigateToIndiaPartnerships}
                className="w-full sm:w-auto px-7 py-4 bg-white/15 hover:bg-white/25 text-white rounded-xl font-bold text-sm tracking-wide border border-white/30 backdrop-blur-md shadow-sm transition-all flex items-center justify-center space-x-2 hover:scale-105"
              >
                <Globe className="h-4 w-4 text-emerald-300" />
                <span>India Partnerships</span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Video status ribbon */}
        <div className="absolute bottom-6 right-6 z-20 hidden md:flex items-center space-x-2 px-3.5 py-2 bg-slate-900/80 backdrop-blur-md rounded-xl border border-slate-700/60 text-xs font-mono text-slate-200 shadow-lg">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span className="font-bold tracking-wide">SKANSKA CONSTRUCTION</span>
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

      {/* 3. Government & Institutional Partnership in India Section */}
      <section id="india-partnerships-section" className="py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Section Header */}
          <div className="space-y-3 max-w-3xl">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-sans text-slate-900 tracking-tight">
              Government & Institutional Partnership in India
            </h2>
            <p className="text-base text-slate-600 font-sans leading-relaxed">
              Strategic collaborations driving national development and infrastructure modernization across the Republic of India.
            </p>
          </div>

          {/* Interactive Split Grid (Tabs Left, Card Image Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Column: Interactive Project Items */}
            <div className="lg:col-span-6 space-y-4 flex flex-col justify-center">
              {indiaPartnershipTabs.map((tab, idx) => {
                const isActive = activeIndiaTabIndex === idx;
                const IconComponent = tab.icon;
                return (
                  <div
                    key={tab.id}
                    onClick={() => setActiveIndiaTabIndex(idx)}
                    className={`p-6 rounded-2xl border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-slate-50/90 border-slate-300 shadow-md ring-1 ring-slate-300'
                        : 'bg-white border-slate-200/60 hover:bg-slate-50/50 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start space-x-4">
                      {/* Icon */}
                      <div className={`p-3 rounded-xl shrink-0 ${
                        isActive ? 'bg-slate-900 text-emerald-400' : 'bg-slate-100 text-slate-500'
                      }`}>
                        <IconComponent className="h-6 w-6" />
                      </div>

                      {/* Content */}
                      <div className="space-y-2 flex-grow">
                        <h3 className={`text-xl font-bold font-sans ${
                          isActive ? 'text-slate-950' : 'text-slate-800'
                        }`}>
                          {tab.title}
                        </h3>

                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                          {tab.subtitle}
                        </p>

                        {/* Specs grid when active */}
                        {isActive && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            transition={{ duration: 0.3 }}
                            className="pt-3 border-t border-slate-200/80 grid grid-cols-2 gap-4 text-xs"
                          >
                            <div>
                              <span className="block text-[10px] font-mono text-slate-400 font-bold uppercase tracking-wider">
                                {tab.capacityLabel}
                              </span>
                              <span className="block font-bold text-slate-900 font-sans mt-0.5">
                                {tab.capacityValue}
                              </span>
                            </div>
                            <div>
                              <span className="block text-[10px] font-mono text-slate-400 font-bold uppercase tracking-wider">
                                {tab.partnerLabel}
                              </span>
                              <span className="block font-bold text-slate-900 font-sans mt-0.5">
                                {tab.partnerValue}
                              </span>
                            </div>
                          </motion.div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Column: Featured Image Display Box */}
            <div
              onClick={() => setIsLightboxOpen(true)}
              className="lg:col-span-6 relative min-h-[380px] lg:min-h-[460px] rounded-3xl overflow-hidden shadow-xl border border-slate-200/80 bg-slate-900 flex flex-col justify-end group cursor-pointer hover:border-emerald-500/60 hover:shadow-2xl transition-all duration-300"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab.id}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0"
                >
                  <img
                    src={activeTab.image}
                    alt={activeTab.title}
                    className="w-full h-full object-cover filter brightness-95 contrast-105 group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-slate-950/10"></div>
                </motion.div>
              </AnimatePresence>

              {/* Click to Expand Floating Badge (Top Right) */}
              <div className="absolute top-4 right-4 z-20 flex items-center space-x-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsLightboxOpen(true);
                  }}
                  className="px-3 py-1.5 bg-slate-900/85 hover:bg-emerald-600 text-white rounded-xl backdrop-blur-md border border-white/20 text-xs font-mono font-bold transition-all shadow-lg flex items-center space-x-2 group-hover:scale-105 cursor-pointer"
                >
                  <Maximize2 className="h-3.5 w-3.5 text-emerald-400 group-hover:text-white" />
                  <span>Expand Image</span>
                </button>
              </div>

              {/* Center Hover Cue Overlay */}
              <div className="absolute inset-0 bg-slate-950/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none z-10">
                <div className="px-4 py-2 bg-slate-900/90 text-white rounded-full border border-emerald-400/40 text-xs font-mono font-bold backdrop-blur-md shadow-2xl flex items-center space-x-2 translate-y-2 group-hover:translate-y-0 transition-transform">
                  <ZoomIn className="h-4 w-4 text-emerald-400" />
                  <span>Click to view full image & details</span>
                </div>
              </div>

              {/* Bottom Translucent Info Ribbon Overlay matching requested UI */}
              <div className="relative z-10 p-6 m-4 sm:m-6 bg-white/90 backdrop-blur-md rounded-2xl border border-white/40 shadow-lg text-slate-900 grid grid-cols-2 gap-4">
                <div>
                  <span className="block text-[10px] font-mono text-slate-500 font-bold uppercase tracking-widest">
                    LOCATION
                  </span>
                  <span className="block text-xs sm:text-sm font-extrabold font-sans text-slate-900 mt-0.5">
                    {activeTab.location}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] font-mono text-slate-500 font-bold uppercase tracking-widest">
                    SUB CONTRACTOR
                  </span>
                  <span className="block text-xs sm:text-sm font-extrabold font-sans text-slate-900 mt-0.5">
                    {activeTab.subcontractor}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Screen Image Lightbox Modal */}
          <ImageLightboxModal
            isOpen={isLightboxOpen}
            onClose={() => setIsLightboxOpen(false)}
            imageSrc={activeTab.image}
            title={activeTab.title}
            subtitle={activeTab.subtitle}
            location={activeTab.location}
            capacity={activeTab.capacityValue}
            partner={activeTab.partnerValue}
            subcontractor={activeTab.subcontractor}
            description={activeTab.subtitle}
          />

          {/* READ MORE -> Link Button */}
          <div className="pt-2">
            <button
              onClick={navigateToIndiaPartnerships}
              className="inline-flex items-center space-x-2 text-slate-950 hover:text-emerald-700 font-bold text-sm font-sans uppercase tracking-wider group transition-all"
            >
              <span>READ MORE</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1.5 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. Sustainable Core Values */}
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

      {/* 5. Featured Projects Showcase */}
      <section id="home-featured-projects" className="py-24 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
            <div className="space-y-4">
              <h2 className="text-xs font-mono font-bold tracking-widest text-emerald-700 uppercase">
                Featured Work
              </h2>
              <p className="text-3xl sm:text-4xl font-extrabold font-sans tracking-tight text-slate-900">
                Pioneering Projects Across the US & Asia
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

      {/* 6. Interactive Carbon Action Teaser */}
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

      {/* 7. Latest Insights */}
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
