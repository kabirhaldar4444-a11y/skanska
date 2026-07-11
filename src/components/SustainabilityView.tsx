/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Leaf, RefreshCw, Droplets, ShieldCheck, Calculator, ArrowRight, Trees, Car, Building2, Flame } from 'lucide-react';
import { SUSTAINABILITY_PILLARS } from '../data';

export default function SustainabilityView() {
  // Calculator States
  const [buildingType, setBuildingType] = useState<'commercial' | 'residential' | 'school' | 'transit'>('commercial');
  const [sqFt, setSqFt] = useState(150000);
  const [materials, setMaterials] = useState<'standard' | 'low-carbon' | 'mass-timber'>('mass-timber');
  const [facade, setFacade] = useState<'standard' | 'low-e' | 'bipv'>('bipv');

  // Calculation parameters
  // Carbon factors in kg CO2 per sq ft
  const baselineEmbodiedFactor = {
    commercial: 110,
    residential: 95,
    school: 85,
    transit: 130
  };

  const materialsMultiplier = {
    standard: 1.0,
    'low-carbon': 0.72, // 28% reduction
    'mass-timber': 0.38 // 62% reduction
  };

  const baselineOperationalFactor = {
    commercial: 8.5,
    residential: 7.2,
    school: 6.0,
    transit: 11.5
  };

  const facadeMultiplier = {
    standard: 1.0,
    'low-e': 0.78, // 22% reduction
    'bipv': 0.52 // 48% reduction
  };

  // Run calculations
  const baselineEmbodied = baselineEmbodiedFactor[buildingType] * sqFt;
  const skanskaEmbodied = baselineEmbodied * materialsMultiplier[materials];
  const embodiedSavings = baselineEmbodied - skanskaEmbodied;

  const baselineOperational = baselineOperationalFactor[buildingType] * sqFt;
  const skanskaOperational = baselineOperational * facadeMultiplier[facade];
  const operationalSavings = baselineOperational - skanskaOperational;

  // Total carbon saved in Metric Tons (1 MT = 1000 kg)
  const totalEmbodiedSavedMT = Math.round(embodiedSavings / 1000);
  const annualOperationalSavedMT = Math.round(operationalSavings / 1000);

  // Equivalencies (standard greenhouse gas equivalencies)
  const treesPlanted = Math.round((totalEmbodiedSavedMT + (annualOperationalSavedMT * 10)) * 16.5); // 16.5 trees per ton of carbon over 10 years
  const carsRemoved = Math.round((totalEmbodiedSavedMT + annualOperationalSavedMT) * 0.22); // 0.22 passenger vehicles off the road for a year per ton

  return (
    <div id="sustainability-view" className="bg-slate-55 text-slate-800 min-h-screen pt-28 pb-24 selection:bg-emerald-100 selection:text-emerald-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-xs font-mono font-bold tracking-widest text-emerald-700 uppercase">
            Our Commitments
          </h1>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-sans tracking-tight text-slate-900">
            How We Build Sustainably
          </h2>
          <p className="text-slate-650 font-sans">
            At Skanska, climate advocacy is not a marketing silo; it is the starting blueprint of our engineering lifecycle. We align with science-based targets to forge carbon sinks out of commercial skylines.
          </p>
        </div>

        {/* Dynamic Calculator Widget */}
        <section id="carbon-calculator-section" className="bg-white rounded-3xl border border-slate-200 p-6 md:p-10 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-[300px] h-[300px] bg-emerald-500/3 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Input Panel (LHS) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center space-x-3 text-emerald-700">
                <Calculator className="h-6 w-6" />
                <h3 className="text-lg font-bold font-sans text-slate-900">
                  Skanska Carbon Simulator
                </h3>
              </div>
              <p className="text-xs text-slate-500 font-sans font-semibold">
                Adjust the sliders and spec sheets to calculate how substituting standard construction components with our ecological baselines minimizes embodied and active CO2.
              </p>

              {/* Building Type */}
              <div className="space-y-2">
                <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider font-bold">
                  Structure Archetype
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'commercial', label: 'Office Tower' },
                    { id: 'residential', label: 'Multi-Family' },
                    { id: 'school', label: 'Educational' },
                    { id: 'transit', label: 'Transit Hub' },
                  ].map((type) => (
                    <button
                      key={type.id}
                      onClick={() => setBuildingType(type.id as any)}
                      className={`px-3 py-2.5 rounded-xl text-xs font-bold text-center transition-all border ${
                        buildingType === type.id
                          ? 'bg-emerald-600 text-white border-emerald-650 shadow-xs'
                          : 'bg-slate-50 text-slate-550 hover:text-slate-800 hover:bg-slate-100 border-slate-200/60'
                      }`}
                    >
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Square Footage */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-slate-400 uppercase tracking-wider font-bold">Gross Floor Area (Sq Ft)</span>
                  <span className="text-emerald-700 font-extrabold">{sqFt.toLocaleString()} sq ft</span>
                </div>
                <input
                  type="range"
                  min="20000"
                  max="800000"
                  step="10000"
                  value={sqFt}
                  onChange={(e) => setSqFt(Number(e.target.value))}
                  className="w-full accent-emerald-600 bg-slate-100 rounded-lg h-2"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-mono font-bold">
                  <span>20K sq ft</span>
                  <span>400K sq ft</span>
                  <span>800K sq ft</span>
                </div>
              </div>

              {/* Material Choice */}
              <div className="space-y-2">
                <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider font-bold">
                  Structural Material Specification
                </label>
                <div className="space-y-2">
                  {[
                    {
                      id: 'standard',
                      title: 'Standard Steel & Concrete',
                      desc: 'Portland-clinker concrete & virgin iron furnaces.'
                    },
                    {
                      id: 'low-carbon',
                      title: 'Eco-Concrete & Recycled Steel',
                      desc: '50% SCM ash binders + CO2 injection aggregates.'
                    },
                    {
                      id: 'mass-timber',
                      title: 'Certified Cross-Laminated Mass Timber',
                      desc: 'Sustainable local forestry locking carbon in cells.'
                    },
                  ].map((mat) => (
                    <div
                      key={mat.id}
                      onClick={() => setMaterials(mat.id as any)}
                      className={`p-3 rounded-xl border cursor-pointer transition-all ${
                        materials === mat.id
                          ? 'bg-emerald-50/70 border-emerald-500 text-slate-900 shadow-xs'
                          : 'bg-white border-slate-200 text-slate-600 hover:text-slate-800 hover:border-slate-300'
                      }`}
                    >
                      <span className="block text-xs font-bold font-sans">{mat.title}</span>
                      <span className="block text-[10px] text-slate-450 font-medium mt-0.5">{mat.desc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Facade Technology */}
              <div className="space-y-2">
                <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider font-bold">
                  Envelope & Shading Technology
                </label>
                <div className="space-y-2">
                  {[
                    {
                      id: 'standard',
                      title: 'Standard Double Glazing',
                      desc: 'Standard commercial envelope with high solar heat loads.'
                    },
                    {
                      id: 'low-e',
                      title: 'High-Performance Low-E Shading',
                      desc: 'Dynamic shading and low-emissivity glazed envelope.'
                    },
                    {
                      id: 'bipv',
                      title: 'Semi-Transparent BIPV Solar Facade',
                      desc: 'Windows harvest energy directly from sunlight.'
                    },
                  ].map((fac) => (
                    <div
                      key={fac.id}
                      onClick={() => setFacade(fac.id as any)}
                      className={`p-3 rounded-xl border cursor-pointer transition-all ${
                        facade === fac.id
                          ? 'bg-emerald-50/70 border-emerald-500 text-slate-900 shadow-xs'
                          : 'bg-white border-slate-200 text-slate-600 hover:text-slate-800 hover:border-slate-300'
                      }`}
                    >
                      <span className="block text-xs font-bold font-sans">{fac.title}</span>
                      <span className="block text-[10px] text-slate-450 font-medium mt-0.5">{fac.desc}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Results Panel (RHS - 7 Cols) */}
            <div className="lg:col-span-7 bg-slate-50 p-6 md:p-8 rounded-2xl border border-slate-150 space-y-8 self-stretch flex flex-col justify-between">
              
              <div className="space-y-6">
                <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">
                  Simulated Environmental Footprint
                </h4>

                {/* Metrics comparison */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Embodied Carbon card */}
                  <div className="p-5 bg-white rounded-xl border border-slate-150 shadow-xs space-y-2 relative overflow-hidden">
                    <span className="block text-xs text-slate-400 font-mono uppercase font-bold">Embodied Carbon Saved</span>
                    <div className="flex items-baseline space-x-2">
                      <span className="text-4xl font-extrabold text-emerald-750 font-mono tracking-tight">
                        {totalEmbodiedSavedMT.toLocaleString()}
                      </span>
                      <span className="text-xs text-slate-500 font-mono font-bold">MT CO2e</span>
                    </div>
                    <span className="block text-[10px] text-slate-500 leading-tight">
                      Carbon sequestered or avoided during the primary structural procurement and assembly phase.
                    </span>
                  </div>

                  {/* Operational Carbon card */}
                  <div className="p-5 bg-white rounded-xl border border-slate-150 shadow-xs space-y-2 relative overflow-hidden">
                    <span className="block text-xs text-slate-400 font-mono uppercase font-bold">Annual Operational Saved</span>
                    <div className="flex items-baseline space-x-2">
                      <span className="text-4xl font-extrabold text-teal-700 font-mono tracking-tight">
                        {annualOperationalSavedMT.toLocaleString()}
                      </span>
                      <span className="text-xs text-slate-500 font-mono font-bold">MT / year</span>
                    </div>
                    <span className="block text-[10px] text-slate-500 leading-tight">
                      Ongoing reductions in HVAC, heating, and lighting emissions from high-performance insulation & BIPVs.
                    </span>
                  </div>
                </div>

                {/* Carbon bar visualizer (pure CSS/React layout) */}
                <div className="space-y-4 pt-4">
                  <span className="block text-xs font-mono text-slate-400 uppercase tracking-wider font-bold">
                    Embodied Material Impact Comparison (MT CO2e)
                  </span>
                  
                  {/* Standard */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs text-slate-550 font-mono font-bold">
                      <span>Industry Standard Baseline</span>
                      <span className="font-bold">{(baselineEmbodied / 1000).toLocaleString()} MT</span>
                    </div>
                    <div className="w-full bg-slate-200/70 h-3.5 rounded-full overflow-hidden">
                      <div className="bg-rose-500 h-full w-full rounded-full transition-all duration-500"></div>
                    </div>
                  </div>

                  {/* Skanska Optimized */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs text-emerald-750 font-mono font-bold">
                      <span>Skanska Low-Carbon Optimization</span>
                      <span className="font-extrabold">{(skanskaEmbodied / 1000).toLocaleString()} MT (saved {Math.round((1 - materialsMultiplier[materials]) * 100)}%)</span>
                    </div>
                    <div className="w-full bg-slate-200/70 h-3.5 rounded-full overflow-hidden">
                      <div
                        className="bg-emerald-600 h-full rounded-full transition-all duration-500"
                        style={{ width: `${materialsMultiplier[materials] * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Offset Equivalents */}
              <div className="pt-6 border-t border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3.5">
                  <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl">
                    <Trees className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="block text-sm text-slate-550 font-sans font-medium">Tree offset potential</span>
                    <span className="block text-xl font-extrabold text-slate-900 font-mono">{treesPlanted.toLocaleString()}</span>
                    <span className="block text-[10px] text-slate-450 font-mono font-semibold">trees growing for 10 years</span>
                  </div>
                </div>

                <div className="flex items-center space-x-3.5">
                  <div className="p-3 bg-teal-50 border border-teal-200 text-teal-700 rounded-xl">
                    <Car className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="block text-sm text-slate-550 font-sans font-medium">Vehicle offsets</span>
                    <span className="block text-xl font-extrabold text-slate-900 font-mono">{carsRemoved.toLocaleString()}</span>
                    <span className="block text-[10px] text-slate-450 font-mono font-semibold">passenger vehicles off road for 1 yr</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* Major ESG Pillars Details */}
        <section id="sustainability-pillars-grid" className="space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-3xl font-extrabold font-sans tracking-tight text-slate-900">
              Our 4 Strategic Focus Areas
            </h2>
            <p className="text-sm text-slate-600 font-sans">
              To drive absolute compliance across regional subsidiaries, we break our targets down into actionable metrics tracked by our central ESG board.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SUSTAINABILITY_PILLARS.map((pillar) => {
              // Custom icons selector
              const iconMap: Record<string, any> = {
                Leaf,
                RefreshCw,
                Droplets,
                ShieldCheck,
              };
              const Icon = iconMap[pillar.icon] || Leaf;

              return (
                <div
                  key={pillar.id}
                  id={`pillar-${pillar.id}`}
                  className="p-8 bg-white rounded-2xl border border-slate-200/80 hover:border-emerald-500/35 shadow-xs transition-all duration-300 space-y-6"
                >
                  <div className="flex items-start justify-between">
                    <div className="p-3.5 bg-emerald-50 text-emerald-750 border border-emerald-200 rounded-xl shadow-xs">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="text-right">
                      <span className="block text-2xl font-black font-mono text-slate-900 tracking-tight">
                        {pillar.metric}
                      </span>
                      <span className="block text-[10px] text-emerald-700 font-mono uppercase tracking-wider font-bold">
                        {pillar.metricLabel}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-slate-900 font-sans">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-slate-650 leading-relaxed font-sans">
                      {pillar.description}
                    </p>
                  </div>

                  <ul className="space-y-2.5 pt-4 border-t border-slate-100 text-xs text-slate-550 font-sans">
                    {pillar.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full shrink-0 mt-1.5"></span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

      </div>
    </div>
  );
}
