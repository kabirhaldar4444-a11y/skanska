/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Users, MapPin, Mail, Phone, ShieldCheck, Heart, FileText, Compass, Award } from 'lucide-react';
import { TEAM, OFFICES } from '../data';

export default function AboutView() {
  const [selectedOfficeId, setSelectedOfficeId] = useState(OFFICES[0].id);
  const activeOffice = OFFICES.find((o) => o.id === selectedOfficeId) || OFFICES[0];

  const timeline = [
    {
      year: '2008',
      title: 'Foundation',
      desc: 'Skanska is established in Seattle, focused on modular structural framing and LEED Silver commercial renovations.'
    },
    {
      year: '2014',
      title: 'The Timber Pivot',
      desc: 'Commissioned our first major regional mass timber facility, shifting our structural supply pipeline strictly away from coal-fired blast furnace steel.'
    },
    {
      year: '2020',
      title: 'Carbon Neutral concrete initiative',
      desc: 'Formed a research consortium to develop volcanic ash binders and CO2 injection, reducing cement-clinker dependency by 50% across sub-divisions.'
    },
    {
      year: '2026',
      title: 'Net-Zero Standard Established',
      desc: 'Currently deploying lifetime carbon calculators on 100% of major project proposals, pushing the global construction curve toward absolute sustainability.'
    }
  ];

  return (
    <div id="about-view" className="bg-slate-50 text-slate-800 min-h-screen pt-28 pb-24 selection:bg-emerald-100 selection:text-emerald-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* Header Hero */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-xs font-mono font-bold tracking-widest text-emerald-700 uppercase">
            Who We Are
          </h1>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-sans tracking-tight text-slate-900">
            About Skanska
          </h2>
          <p className="text-slate-600 font-sans">
            We are a team of environmental researchers, structural architects, and site operation leaders united by a single vision: making the built environment a permanent contributor to climate recovery.
          </p>
        </div>

        {/* History / Timeline Section */}
        <section id="history-section" className="space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h3 className="text-2xl font-bold font-sans text-slate-900">Our Evolutionary Path</h3>
            <p className="text-sm text-slate-500">Charting our milestones from traditional framing to zero-carbon pioneers.</p>
          </div>

          <div className="relative border-l-2 border-slate-200 ml-4 md:ml-32 space-y-8">
            {timeline.map((item, idx) => (
              <motion.div
                key={idx}
                id={`timeline-node-${idx}`}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative pl-6 md:pl-8 group"
              >
                {/* Node Dot */}
                <span className="absolute -left-[9px] top-1.5 h-4 w-4 bg-white border-2 border-emerald-650 rounded-full group-hover:scale-125 transition-transform"></span>
                
                {/* Content Block */}
                <div className="space-y-1">
                  <span className="text-emerald-700 font-mono font-bold text-sm tracking-widest">
                    {item.year}
                  </span>
                  <h4 className="text-base font-bold font-sans text-slate-900">{item.title}</h4>
                  <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Leadership Team Grid */}
        <section id="leadership-section" className="space-y-12 pt-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h3 className="text-2xl font-bold font-sans text-slate-900">Skanska Executive Committee</h3>
            <p className="text-sm text-slate-500">Guiding our strategic investments and site safety targets with decades of field-tested engineering.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEAM.map((member) => (
              <div
                key={member.id}
                id={`leader-card-${member.id}`}
                className="bg-white rounded-2xl border border-slate-200/80 p-8 shadow-xs group hover:border-emerald-600/40 hover:shadow-md transition-all duration-300 flex flex-col justify-between space-y-5 relative overflow-hidden"
              >
                <div className="space-y-4">
                  {/* Top Header / Icon Badge */}
                  <div className="flex items-center justify-between">
                    <div className="p-3 bg-emerald-50 text-emerald-700 rounded-xl border border-emerald-100 group-hover:scale-105 transition-transform">
                      <Users className="h-5 w-5" />
                    </div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50/80 px-2.5 py-1 rounded-full border border-emerald-100">
                      Executive Board
                    </span>
                  </div>

                  <div className="space-y-1 pt-1">
                    <h4 className="text-xl font-extrabold text-slate-900 font-sans group-hover:text-emerald-700 transition-colors">
                      {member.name}
                    </h4>
                    <span className="block text-xs font-mono font-bold text-emerald-600 tracking-wide">
                      {member.role}
                    </span>
                  </div>

                  <div className="h-[1px] bg-slate-100 w-full my-2"></div>

                  <p className="text-xs text-slate-650 leading-relaxed font-sans font-normal">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Code of Ethics / Values Statement */}
        <section id="ethics-section" className="p-8 md:p-12 bg-white rounded-3xl border border-slate-200/85 relative overflow-hidden shadow-sm">
          <div className="absolute bottom-0 right-0 translate-y-16 translate-x-16 w-[250px] h-[250px] bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center space-x-2 px-3 py-1 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg text-xs font-mono font-bold uppercase">
                <Compass className="h-3.5 w-3.5 text-emerald-650" />
                <span>Governance Statement</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-extrabold font-sans text-slate-900">
                Our Non-Negotiable Code of Ethics
              </h3>
              <p className="text-sm text-slate-650 leading-relaxed font-sans">
                Our reputation is our absolute currency. We enforce strict carbon verification and supply audits across 100% of our material sourcing subcontracts. Our ESG audit records are published openly to prevent "greenwashing", promoting total corporate transparency.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 text-xs text-slate-600">
                <div className="flex items-center space-x-2">
                  <ShieldCheck className="h-4.5 w-4.5 text-emerald-650 shrink-0" />
                  <span>Zero-tolerance on sub-contract safety violations</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Award className="h-4.5 w-4.5 text-emerald-650 shrink-0" />
                  <span>100% FSC-certified forestry compliance</span>
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-4 flex justify-center">
              <button
                onClick={() => {
                  alert('Our full Corporate Ethics & Transparency document (PDF) is catalogued for corporate audit. For press copies, contact ethics@veridionbuild.com');
                }}
                className="px-6 py-4 bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all hover:scale-105 flex items-center space-x-2 shadow-xs"
              >
                <FileText className="h-4 w-4 text-emerald-650" />
                <span>Download Ethics Charter</span>
              </button>
            </div>
          </div>
        </section>

        {/* Interactive Global Offices Map Hub */}
        <section id="offices-hub" className="space-y-10 pb-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h3 className="text-2xl font-bold font-sans text-slate-900">Our Regional Offices</h3>
            <p className="text-sm text-slate-500">Select an office to display coordinate locations and direct contact lines.</p>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-xs">
            
            {/* List and Details (LHS - 5 Cols) */}
            <div className="lg:col-span-5 p-6 md:p-8 border-r border-slate-100 flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <span className="text-xs font-mono text-slate-450 uppercase tracking-widest block font-bold">
                  Select Location
                </span>
                <div className="space-y-2">
                  {OFFICES.map((office) => (
                    <button
                      key={office.id}
                      onClick={() => setSelectedOfficeId(office.id)}
                      className={`w-full text-left p-4 rounded-xl transition-all border flex items-center justify-between ${
                        selectedOfficeId === office.id
                          ? 'bg-emerald-50/75 border-emerald-550 text-emerald-900 font-bold shadow-xs'
                          : 'bg-slate-50/50 border-slate-100 text-slate-500 hover:text-slate-800 hover:border-slate-200'
                      }`}
                    >
                      <span className="font-sans font-bold text-sm">{office.city}</span>
                      <MapPin className={`h-4 w-4 ${
                        selectedOfficeId === office.id ? 'text-emerald-650' : 'text-slate-400'
                      }`} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Selected Office Info Block */}
              <div className="p-5 bg-slate-50 rounded-2xl border border-slate-105 space-y-4 font-sans text-sm">
                <h4 className="text-slate-900 font-bold font-sans flex items-center space-x-2">
                  <MapPin className="h-4.5 w-4.5 text-emerald-600" />
                  <span>{activeOffice.city}</span>
                </h4>
                <div className="space-y-2.5 text-xs text-slate-600">
                  <p className="leading-relaxed">
                    <span className="block text-[10px] text-slate-400 font-mono uppercase font-bold">Full Address:</span>
                    {activeOffice.address}
                  </p>
                  <p>
                    <span className="block text-[10px] text-slate-400 font-mono uppercase font-bold">Direct Phone Line:</span>
                    <span className="text-slate-900 font-semibold">{activeOffice.phone}</span>
                  </p>
                  <p>
                    <span className="block text-[10px] text-slate-400 font-mono uppercase font-bold">General Inquiry Email:</span>
                    <span className="text-slate-900 font-semibold">{activeOffice.email}</span>
                  </p>
                </div>
              </div>

            </div>

            {/* Vector Map Simulator (RHS - 7 Cols) */}
            <div className="lg:col-span-7 bg-slate-50 min-h-[300px] relative flex items-center justify-center p-8">
              {/* Grid Background */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] bg-[size:24px_24px] opacity-25"></div>
              
              {/* Vector Contour Lines Simulation */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[80%] border-2 border-emerald-500/5 rounded-full blur flex items-center justify-center">
                <div className="w-[70%] h-[70%] border border-teal-500/5 rounded-full blur"></div>
              </div>

              {/* Map Layout */}
              <div className="relative w-full h-full min-h-[250px] flex items-center justify-center">
                
                {/* Pacific NW Map Outlines (Text representation) */}
                <div className="text-[10px] font-mono text-slate-400 select-none pointer-events-none absolute left-8 top-8">
                  [ PACIFIC COAST SECTOR - 47.6062 N ]
                </div>
                
                {/* Simulated Pins */}
                {/* Seattle Pin */}
                <div
                  className={`absolute left-[20%] top-[25%] transition-all duration-300 ${
                    selectedOfficeId === 'seattle' ? 'scale-125 z-10' : 'scale-100 opacity-70'
                  }`}
                >
                  <div className="relative flex flex-col items-center">
                    <span className="absolute -top-6 bg-white text-slate-800 border border-slate-200 px-2 py-0.5 rounded text-[9px] font-mono shadow-xs font-bold">Seattle</span>
                    <span className="h-3 w-3 bg-emerald-500 rounded-full animate-ping absolute"></span>
                    <span className="h-3.5 w-3.5 bg-emerald-600 rounded-full border-2 border-white relative"></span>
                  </div>
                </div>

                {/* Portland Pin */}
                <div
                  className={`absolute left-[30%] top-[45%] transition-all duration-300 ${
                    selectedOfficeId === 'portland' ? 'scale-125 z-10' : 'scale-100 opacity-70'
                  }`}
                >
                  <div className="relative flex flex-col items-center">
                    <span className="absolute -top-6 bg-white text-slate-800 border border-slate-200 px-2 py-0.5 rounded text-[9px] font-mono shadow-xs font-bold">Portland</span>
                    <span className="h-3 w-3 bg-teal-500 rounded-full animate-ping absolute"></span>
                    <span className="h-3.5 w-3.5 bg-teal-600 rounded-full border-2 border-white relative"></span>
                  </div>
                </div>

                {/* San Jose Pin */}
                <div
                  className={`absolute left-[55%] top-[70%] transition-all duration-300 ${
                    selectedOfficeId === 'san-jose' ? 'scale-125 z-10' : 'scale-100 opacity-70'
                  }`}
                >
                  <div className="relative flex flex-col items-center">
                    <span className="absolute -top-6 bg-white text-slate-800 border border-slate-200 px-2 py-0.5 rounded text-[9px] font-mono shadow-xs font-bold">San Jose</span>
                    <span className="h-3 w-3 bg-sky-500 rounded-full animate-ping absolute"></span>
                    <span className="h-3.5 w-3.5 bg-sky-600 rounded-full border-2 border-white relative"></span>
                  </div>
                </div>

                {/* Coordinates Readout */}
                <div id="office-coords-box" className="absolute bottom-4 right-4 bg-white/95 border border-slate-200 px-3 py-2 rounded-xl text-[10px] font-mono text-slate-500 space-y-0.5 shadow-sm">
                  <div>SECTOR: TRANSIT_GRID_PACIFIC</div>
                  <div>LAT: <span className="text-emerald-700 font-bold">{activeOffice.coordinates.lat.toFixed(4)} N</span></div>
                  <div>LNG: <span className="text-emerald-700 font-bold">{activeOffice.coordinates.lng.toFixed(4)} W</span></div>
                  <div className="text-[9px] text-teal-600 uppercase tracking-widest font-bold mt-1">✓ SECURE COMM-LINK ACTIVE</div>
                </div>

              </div>

            </div>

          </div>
        </section>

      </div>
    </div>
  );
}
