/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, MapPin, Calendar, Leaf, FileText, X, ArrowUpRight, HelpCircle, CheckCircle2, AlertTriangle, Lightbulb, ShieldCheck, Layers, Award, Check, Building2, Sparkles, Compass } from 'lucide-react';
import { PROJECTS } from '../data';
import { Project } from '../types';

interface ProjectsViewProps {
  selectedProjectId: string | null;
  setSelectedProjectId: (id: string | null) => void;
}

type CategoryFilter = 'All' | 'Commercial' | 'Aviation' | 'Infrastructure' | 'Healthcare' | 'Education' | 'Energy Infrastructure';
type StatusFilter = 'All' | 'Completed' | 'Under Construction' | 'Planning';

export default function ProjectsView({
  selectedProjectId,
  setSelectedProjectId,
}: ProjectsViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [activeStatus, setActiveStatus] = useState<StatusFilter>('All');
  const [activeCountry, setActiveCountry] = useState<string>('All');
  const [inquireFormSubmitted, setInquireFormSubmitted] = useState(false);
  const [inquiryName, setInquiryName] = useState('');

  // Find the selected project
  const selectedProject = PROJECTS.find((p) => p.id === selectedProjectId) || null;

  // Filter projects
  const filteredProjects = PROJECTS.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.contractor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.subContractor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.subSector.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.country.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    const matchesStatus = activeStatus === 'All' || p.status === activeStatus;
    const matchesCountry = activeCountry === 'All' || p.country === activeCountry;

    return matchesSearch && matchesCategory && matchesStatus && matchesCountry;
  });

  const categories: CategoryFilter[] = ['All', 'Commercial', 'Aviation', 'Infrastructure', 'Healthcare', 'Education', 'Energy Infrastructure'];
  const statuses: StatusFilter[] = ['All', 'Completed', 'Under Construction', 'Planning'];
  const countries = ['All', ...Array.from(new Set(PROJECTS.map((p) => p.country)))];

  const handleInquireSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inquiryName.trim()) {
      setInquireFormSubmitted(true);
    }
  };

  return (
    <div id="projects-view" className="bg-slate-55 text-slate-800 min-h-screen pt-28 pb-24 selection:bg-emerald-100 selection:text-emerald-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h1 className="text-xs font-mono font-bold tracking-widest text-emerald-700 uppercase">
            Our Portfolio
          </h1>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-sans tracking-tight text-slate-900">
            What We Build
          </h2>
          <p className="text-slate-650 font-sans">
            Every building, bridge, and transit hub is an opportunity to prove that design, longevity, and sustainability can coexist beautifully. Explore our landmark low-impact structures across the United States.
          </p>
        </div>

        {/* Filters and Search Bar */}
        <div id="project-filters-panel" className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs mb-12 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-3.5 top-3.5 h-5 w-5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects by name, location..."
                className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-500 transition-colors text-sm"
              />
            </div>

            {/* Category Filter */}
            <div className="lg:col-span-2 flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono text-slate-500 uppercase tracking-wider mr-2 font-bold">Category:</span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold tracking-wide transition-all border ${
                    activeCategory === cat
                      ? 'bg-emerald-600 text-white border-emerald-650 shadow-xs'
                      : 'bg-slate-50 text-slate-500 hover:text-slate-800 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-mono text-slate-500 uppercase tracking-wider mr-1 font-bold">Status:</span>
              {statuses.map((stat) => (
                <button
                  key={stat}
                  onClick={() => setActiveStatus(stat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                    activeStatus === stat
                      ? 'bg-emerald-55 text-emerald-800 border-emerald-200 shadow-[0_1px_2px_rgba(0,0,0,0.02)]'
                      : 'bg-transparent text-slate-400 hover:text-slate-700 border-transparent'
                  }`}
                >
                  {stat}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 md:justify-end">
              <span className="text-xs font-mono text-slate-500 uppercase tracking-wider mr-1 font-bold">Country:</span>
              {countries.map((c) => (
                <button
                  key={c}
                  onClick={() => setActiveCountry(c)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                    activeCountry === c
                      ? 'bg-emerald-55 text-emerald-800 border-emerald-200 shadow-[0_1px_2px_rgba(0,0,0,0.02)]'
                      : 'bg-transparent text-slate-400 hover:text-slate-700 border-transparent'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div id="no-projects-found" className="text-center py-20 bg-white rounded-2xl border border-slate-200 shadow-sm">
            <HelpCircle className="h-12 w-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-slate-850">No projects match your filter</h3>
            <p className="text-slate-500 text-sm mt-1">Try resetting your search query or choosing another category.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('All');
                setActiveStatus('All');
                setActiveCountry('All');
              }}
              className="mt-4 px-4 py-2 bg-emerald-600 text-white rounded-lg text-xs font-bold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                id={`project-card-${project.id}`}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                onClick={() => setSelectedProjectId(project.id)}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-emerald-600/35 cursor-pointer transition-all duration-300 flex flex-col h-full group shadow-xs hover:shadow-sm"
              >
                <div className="relative aspect-video overflow-hidden bg-slate-100">
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 flex gap-2 flex-wrap max-w-[90%]">
                    <span className="px-2.5 py-1 bg-emerald-600 text-white font-mono text-[9px] font-bold uppercase rounded tracking-wider shadow-sm">
                      {project.category}
                    </span>
                    <span className={`px-2.5 py-1 text-slate-950 font-mono text-[9px] font-bold uppercase rounded tracking-wider shadow-sm ${
                      project.status === 'Completed'
                        ? 'bg-emerald-400'
                        : project.status === 'Under Construction'
                        ? 'bg-amber-400'
                        : 'bg-sky-450'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow space-y-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors font-sans">
                      {project.title}
                    </h3>
                  </div>
                  
                  <div className="flex items-center space-x-2 text-xs text-slate-500 font-mono">
                    <MapPin className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                    <span>{project.location} ({project.country})</span>
                  </div>

                  <div className="text-[10px] font-bold text-emerald-750 font-mono uppercase bg-emerald-50 px-2 py-0.5 rounded w-fit tracking-wider">
                    {project.subSector}
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed font-sans line-clamp-3">
                    {project.description}
                  </p>

                  <div className="mt-auto pt-4 border-t border-slate-100 grid grid-cols-2 gap-x-4 gap-y-2">
                    <div>
                      <span className="block text-[9px] text-slate-400 uppercase tracking-widest font-mono font-bold">
                        Contractor
                      </span>
                      <span className="block text-xs font-bold text-emerald-800 font-sans truncate">
                        {project.contractor}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[9px] text-slate-400 uppercase tracking-widest font-mono font-bold">
                        Sub-Contractor
                      </span>
                      <span className="block text-xs font-semibold text-slate-700 font-sans truncate">
                        {project.subContractor}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[9px] text-slate-400 uppercase tracking-widest font-mono font-bold">
                        Budget
                      </span>
                      <span className="block text-xs font-bold text-slate-900 font-sans">
                        {project.budget}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[9px] text-slate-400 uppercase tracking-widest font-mono font-bold">
                        Timeline
                      </span>
                      <span className="block text-xs font-semibold text-slate-750 font-sans truncate">
                        {project.timeline}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Project Details Modal / Drawer Side-Panel */}
        <AnimatePresence>
          {selectedProject && (
            <div id="project-detail-backdrop" className="fixed inset-0 z-50 flex justify-end bg-slate-900/60 backdrop-blur-xs">
              <motion.div
                id="project-detail-panel"
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'tween', duration: 0.4 }}
                className="w-full max-w-3xl bg-white h-full overflow-y-auto shadow-2xl border-l border-slate-200 flex flex-col text-slate-850"
              >
                {/* Panel Close/Header */}
                <div className="sticky top-0 bg-white/95 backdrop-blur px-6 py-4 border-b border-slate-200 flex items-center justify-between z-10">
                  <span className="text-xs font-mono text-slate-500 uppercase tracking-widest font-bold flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-emerald-600" />
                    <span>Project Dossier & Technical Portfolio</span>
                  </span>
                  <button
                    onClick={() => {
                      setSelectedProjectId(null);
                      setInquireFormSubmitted(false);
                      setInquiryName('');
                    }}
                    className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Panel Content */}
                <div className="p-6 md:p-8 space-y-8 flex-grow">
                  {/* Image Header */}
                  <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-100 shadow-md border border-slate-200/80">
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="px-3 py-1 bg-emerald-600 text-white text-xs font-bold font-mono rounded-lg tracking-wider shadow">
                        {selectedProject.category}
                      </span>
                      <span className="px-3 py-1 bg-white text-emerald-800 text-xs font-bold font-mono rounded-lg tracking-wider border border-emerald-100 shadow-xs">
                        {selectedProject.status}
                      </span>
                    </div>
                  </div>

                  {/* Title Block */}
                  <div className="space-y-3">
                    <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 font-sans tracking-tight">
                      {selectedProject.title}
                    </h2>
                    <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-600 font-semibold">
                      <span className="flex items-center space-x-1.5 bg-slate-100 px-3 py-1 rounded-md">
                        <MapPin className="h-3.5 w-3.5 text-emerald-650 shrink-0" />
                        <span>{selectedProject.location}</span>
                      </span>
                      <span className="flex items-center space-x-1.5 bg-slate-100 px-3 py-1 rounded-md">
                        <Calendar className="h-3.5 w-3.5 text-emerald-650 shrink-0" />
                        <span>Completion: {selectedProject.completionYear} ({selectedProject.timeline})</span>
                      </span>
                    </div>
                  </div>

                  {/* Comprehensive Project Specifications Table / Grid */}
                  <div className="space-y-4 pt-2 border-t border-slate-150">
                    <h3 className="text-sm font-bold text-slate-900 font-mono uppercase tracking-wider flex items-center gap-2">
                      <FileText className="h-4 w-4 text-emerald-650" />
                      <span>Project Specifications</span>
                    </h3>
                    <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-xs">
                      <table className="w-full text-xs font-sans border-collapse">
                        <tbody>
                          <tr className="border-b border-slate-100 bg-slate-50/70">
                            <td className="py-2.5 px-4 font-mono font-bold text-slate-500 w-1/3 border-r border-slate-150">Project Name</td>
                            <td className="py-2.5 px-4 font-semibold text-slate-900">{selectedProject.title}</td>
                          </tr>
                          <tr className="border-b border-slate-100">
                            <td className="py-2.5 px-4 font-mono font-bold text-slate-500 border-r border-slate-150">Country / Sector</td>
                            <td className="py-2.5 px-4 font-semibold text-slate-800">{selectedProject.country} | {selectedProject.sector} ({selectedProject.subSector})</td>
                          </tr>
                          <tr className="border-b border-slate-100 bg-slate-50/70">
                            <td className="py-2.5 px-4 font-mono font-bold text-slate-500 border-r border-slate-150">Timeline / Completion</td>
                            <td className="py-2.5 px-4 font-semibold text-slate-800">{selectedProject.timeline} (Target {selectedProject.completionYear})</td>
                          </tr>
                          <tr className="border-b border-slate-100">
                            <td className="py-2.5 px-4 font-mono font-bold text-slate-500 border-r border-slate-150">Estimated Budget</td>
                            <td className="py-2.5 px-4 font-bold text-emerald-700">{selectedProject.budget}</td>
                          </tr>
                          <tr className="border-b border-slate-100 bg-slate-50/70">
                            <td className="py-2.5 px-4 font-mono font-bold text-slate-500 border-r border-slate-150">Main / Systems Contractor</td>
                            <td className="py-2.5 px-4 font-bold text-slate-900">{selectedProject.contractor}</td>
                          </tr>
                          <tr className="border-b border-slate-100">
                            <td className="py-2.5 px-4 font-mono font-bold text-slate-500 border-r border-slate-150">Sub-Contractor / Partner</td>
                            <td className="py-2.5 px-4 font-semibold text-slate-800">{selectedProject.subContractor}</td>
                          </tr>
                          {selectedProject.projectLength && (
                            <tr className="border-b border-slate-100 bg-slate-50/70">
                              <td className="py-2.5 px-4 font-mono font-bold text-slate-500 border-r border-slate-150">Project Length</td>
                              <td className="py-2.5 px-4 font-semibold text-slate-800">{selectedProject.projectLength}</td>
                            </tr>
                          )}
                          {selectedProject.stations && (
                            <tr className="border-b border-slate-100">
                              <td className="py-2.5 px-4 font-mono font-bold text-slate-500 border-r border-slate-150">Stations / Hubs</td>
                              <td className="py-2.5 px-4 font-semibold text-slate-800">{selectedProject.stations}</td>
                            </tr>
                          )}
                          {selectedProject.rollingStock && (
                            <tr className="border-b border-slate-100 bg-slate-50/70">
                              <td className="py-2.5 px-4 font-mono font-bold text-slate-500 border-r border-slate-150">Rolling Stock</td>
                              <td className="py-2.5 px-4 font-semibold text-slate-800">{selectedProject.rollingStock}</td>
                            </tr>
                          )}
                          {selectedProject.maxSpeed && (
                            <tr className="border-b border-slate-100">
                              <td className="py-2.5 px-4 font-mono font-bold text-slate-500 border-r border-slate-150">Maximum Speed</td>
                              <td className="py-2.5 px-4 font-semibold text-slate-800">{selectedProject.maxSpeed}</td>
                            </tr>
                          )}
                          {selectedProject.dailyRidership && (
                            <tr className="border-b border-slate-100 bg-slate-50/70">
                              <td className="py-2.5 px-4 font-mono font-bold text-slate-500 border-r border-slate-150">Daily Ridership</td>
                              <td className="py-2.5 px-4 font-bold text-emerald-800">{selectedProject.dailyRidership}</td>
                            </tr>
                          )}
                          {selectedProject.powerSupply && (
                            <tr className="border-b border-slate-100">
                              <td className="py-2.5 px-4 font-mono font-bold text-slate-500 border-r border-slate-150">Power Supply</td>
                              <td className="py-2.5 px-4 font-semibold text-slate-800">{selectedProject.powerSupply}</td>
                            </tr>
                          )}
                          {selectedProject.signallingSystem && (
                            <tr className="border-b border-slate-100 bg-slate-50/70">
                              <td className="py-2.5 px-4 font-mono font-bold text-slate-500 border-r border-slate-150">Signalling System</td>
                              <td className="py-2.5 px-4 font-semibold text-slate-800">{selectedProject.signallingSystem}</td>
                            </tr>
                          )}
                          {selectedProject.communicationSystems && (
                            <tr className="border-b border-slate-100">
                              <td className="py-2.5 px-4 font-mono font-bold text-slate-500 border-r border-slate-150">Communication Systems</td>
                              <td className="py-2.5 px-4 font-semibold text-slate-800">{selectedProject.communicationSystems}</td>
                            </tr>
                          )}
                          {selectedProject.accessibility && (
                            <tr className="bg-slate-50/70">
                              <td className="py-2.5 px-4 font-mono font-bold text-slate-500 border-r border-slate-150">Accessibility</td>
                              <td className="py-2.5 px-4 font-semibold text-slate-800">{selectedProject.accessibility}</td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Project Overview */}
                  <div className="space-y-3 pt-4 border-t border-slate-150">
                    <h3 className="text-sm font-bold text-slate-900 font-mono uppercase tracking-wider flex items-center gap-2">
                      <Compass className="h-4 w-4 text-emerald-650" />
                      <span>Project Overview</span>
                    </h3>
                    <div className="text-sm leading-relaxed text-slate-700 font-sans space-y-3 whitespace-pre-line bg-slate-50/60 p-5 rounded-2xl border border-slate-150">
                      {selectedProject.overview || selectedProject.longDescription}
                    </div>
                  </div>

                  {/* Scope of Work */}
                  {selectedProject.scopeOfWork && selectedProject.scopeOfWork.length > 0 && (
                    <div className="space-y-3 pt-4 border-t border-slate-150">
                      <h3 className="text-sm font-bold text-slate-900 font-mono uppercase tracking-wider flex items-center gap-2">
                        <Layers className="h-4 w-4 text-emerald-650" />
                        <span>Scope of Work</span>
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                        {selectedProject.scopeOfWork.map((item, idx) => (
                          <div key={idx} className="flex items-start space-x-2.5 bg-slate-50 p-3 rounded-xl border border-slate-150/80 text-xs">
                            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                            <span className="text-slate-800 font-medium">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Engineering Challenges */}
                  {selectedProject.engineeringChallenges && selectedProject.engineeringChallenges.length > 0 && (
                    <div className="space-y-3 pt-4 border-t border-slate-150">
                      <h3 className="text-sm font-bold text-slate-900 font-mono uppercase tracking-wider flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4 text-amber-600" />
                        <span>Engineering Challenges</span>
                      </h3>
                      <div className="bg-amber-50/40 p-5 rounded-2xl border border-amber-200/80 space-y-2.5">
                        {selectedProject.engineeringChallenges.map((item, idx) => (
                          <div key={idx} className="flex items-start space-x-3 text-xs text-slate-800">
                            <span className="inline-block w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-1.5" />
                            <span className="leading-relaxed font-sans">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Our Solution */}
                  {selectedProject.ourSolution && selectedProject.ourSolution.length > 0 && (
                    <div className="space-y-3 pt-4 border-t border-slate-150">
                      <h3 className="text-sm font-bold text-slate-900 font-mono uppercase tracking-wider flex items-center gap-2">
                        <Lightbulb className="h-4 w-4 text-emerald-600" />
                        <span>Our Solution</span>
                      </h3>
                      <div className="bg-emerald-50/30 p-5 rounded-2xl border border-emerald-200/80 space-y-3">
                        {selectedProject.ourSolution.map((item, idx) => (
                          <div key={idx} className="flex items-start space-x-3 text-xs text-slate-800">
                            <Sparkles className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                            <span className="leading-relaxed font-sans">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Architectural Intent & Engineering */}
                  {selectedProject.architecturalIntent && selectedProject.architecturalIntent.length > 0 && (
                    <div className="space-y-3 pt-4 border-t border-slate-150">
                      <h3 className="text-sm font-bold text-slate-900 font-mono uppercase tracking-wider flex items-center gap-2">
                        <ShieldCheck className="h-4 w-4 text-emerald-650" />
                        <span>Architectural Intent & Engineering</span>
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                        {selectedProject.architecturalIntent.map((item, idx) => (
                          <div key={idx} className="flex items-center space-x-2.5 bg-slate-50 p-3 rounded-xl border border-slate-150 text-xs">
                            <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                            <span className="text-slate-800 font-medium">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Ecological & ESG Metrics */}
                  <div className="space-y-4 pt-4 border-t border-slate-150">
                    <h3 className="text-sm font-bold text-slate-900 font-mono uppercase tracking-wider flex items-center gap-2">
                      <Leaf className="h-4 w-4 text-emerald-650" />
                      <span>Ecological & ESG Metrics</span>
                    </h3>
                    
                    {selectedProject.esgMetricsList && selectedProject.esgMetricsList.length > 0 ? (
                      <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-xs">
                        <table className="w-full text-xs font-sans border-collapse">
                          <thead>
                            <tr className="bg-emerald-800 text-white font-mono text-[10px] uppercase tracking-wider">
                              <th className="py-2.5 px-4 text-left font-bold w-1/3">Category</th>
                              <th className="py-2.5 px-4 text-left font-bold">Details</th>
                            </tr>
                          </thead>
                          <tbody>
                            {selectedProject.esgMetricsList.map((metric, idx) => (
                              <tr key={idx} className={`border-b border-slate-100 ${idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/70'}`}>
                                <td className="py-2.5 px-4 font-mono font-bold text-slate-700 border-r border-slate-150">{metric.category}</td>
                                <td className="py-2.5 px-4 font-medium text-slate-850">{metric.details}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {selectedProject.greenMetrics.leedRating && (
                          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-start space-x-3 shadow-xs">
                            <Leaf className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                            <div>
                              <span className="block text-[10px] text-slate-400 uppercase tracking-widest font-mono font-bold">LEED Standard</span>
                              <span className="block text-sm font-bold text-slate-900 mt-0.5">{selectedProject.greenMetrics.leedRating}</span>
                            </div>
                          </div>
                        )}
                        {selectedProject.greenMetrics.carbonReduction && (
                          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-start space-x-3 shadow-xs">
                            <Leaf className="h-5 w-5 text-teal-600 shrink-0 mt-0.5" />
                            <div>
                              <span className="block text-[10px] text-slate-400 uppercase tracking-widest font-mono font-bold">Carbon Footprint</span>
                              <span className="block text-sm font-bold text-slate-900 mt-0.5">{selectedProject.greenMetrics.carbonReduction}</span>
                            </div>
                          </div>
                        )}
                        {selectedProject.greenMetrics.renewableEnergy && (
                          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-start space-x-3 shadow-xs">
                            <Leaf className="h-5 w-5 text-sky-600 shrink-0 mt-0.5" />
                            <div>
                              <span className="block text-[10px] text-slate-400 uppercase tracking-widest font-mono font-bold">Renewable Power</span>
                              <span className="block text-sm font-bold text-slate-900 mt-0.5">{selectedProject.greenMetrics.renewableEnergy}</span>
                            </div>
                          </div>
                        )}
                        {selectedProject.greenMetrics.waterSaved && (
                          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-start space-x-3 shadow-xs">
                            <Leaf className="h-5 w-5 text-indigo-600 shrink-0 mt-0.5" />
                            <div>
                              <span className="block text-[10px] text-slate-400 uppercase tracking-widest font-mono font-bold">Water Resource</span>
                              <span className="block text-sm font-bold text-slate-900 mt-0.5">{selectedProject.greenMetrics.waterSaved}</span>
                            </div>
                          </div>
                        )}
                        {selectedProject.greenMetrics.timberVolume && (
                          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-start space-x-3 shadow-xs">
                            <Leaf className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                            <div>
                              <span className="block text-[10px] text-slate-400 uppercase tracking-widest font-mono font-bold">Mass Timber Volume</span>
                              <span className="block text-sm font-bold text-slate-900 mt-0.5">{selectedProject.greenMetrics.timberVolume}</span>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Project Outcome */}
                  {selectedProject.projectOutcome && (
                    <div className="space-y-3 pt-4 border-t border-slate-150">
                      <h3 className="text-sm font-bold text-slate-900 font-mono uppercase tracking-wider flex items-center gap-2">
                        <Award className="h-4 w-4 text-emerald-650" />
                        <span>Project Outcome & Impact</span>
                      </h3>
                      <div className="bg-gradient-to-r from-emerald-900 to-slate-900 text-white p-6 rounded-2xl shadow-md space-y-2">
                        <p className="text-xs md:text-sm font-sans leading-relaxed text-emerald-50">
                          {selectedProject.projectOutcome}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Corporate Inquiry Block */}
                  <div className="p-6 bg-slate-50 rounded-2xl border border-slate-150 space-y-4 shadow-xs">
                    <h3 className="text-sm font-bold text-slate-900 font-mono uppercase tracking-wider flex items-center gap-2">
                      <FileText className="h-4 w-4 text-emerald-650" />
                      <span>Corporate & Media Inquiries</span>
                    </h3>
                    <p className="text-xs text-slate-600 font-sans leading-relaxed">
                      Interested in partnering with Skanska for an upcoming tender, project proposal, or press profile? Submit your details to receive our technical engineering blueprints.
                    </p>

                    {inquireFormSubmitted ? (
                      <div id="inquiry-success-box" className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-850 rounded-xl text-xs font-mono space-y-1">
                        <div className="font-bold">✓ Application Inquiry Logged</div>
                        <div>Thank you, {inquiryName}. An ESG development officer from our {selectedProject.location.split(',')[0].trim()} department will reach out within 24 business hours.</div>
                      </div>
                    ) : (
                      <form onSubmit={handleInquireSubmit} className="space-y-3">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <input
                            type="text"
                            required
                            value={inquiryName}
                            onChange={(e) => setInquiryName(e.target.value)}
                            placeholder="Your Full Name"
                            className="px-3.5 py-2.5 bg-white border border-slate-250/80 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-600"
                          />
                          <input
                            type="email"
                            required
                            placeholder="Corporate Email"
                            className="px-3.5 py-2.5 bg-white border border-slate-250/80 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-600"
                          />
                        </div>
                        <textarea
                          rows={2}
                          required
                          placeholder="Project specifications, timeline constraints, or request details..."
                          className="w-full px-3.5 py-2.5 bg-white border border-slate-250/80 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-600"
                        />
                        <button
                          type="submit"
                          className="w-full px-4 py-2.5 bg-emerald-600 hover:bg-emerald-750 text-white rounded-lg text-xs font-bold tracking-wide transition-all shadow-md hover:scale-[1.01]"
                        >
                          Request Technical Materials Pack
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
