/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  FileText, 
  Download, 
  Building2, 
  ExternalLink,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

// Import PDF asset
import SkanskaPdf from '../assets/SKANSKA CONSTRUCTION.pdf';

// Import Hero Construction image
import IndiaHeroConstructionImg from '../assets/images/india_hero_construction.png';

// Inline Reusable Button Component
function Button({
  children,
  onClick,
  href,
  download,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'right'
}: {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  download?: string;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  icon?: any;
  iconPosition?: 'left' | 'right';
}) {
  const baseClasses = "inline-flex items-center justify-center font-bold tracking-wide transition-all rounded-md cursor-pointer select-none";
  let variantClasses = "bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm";
  if (variant === 'secondary') {
    variantClasses = "bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200";
  } else if (variant === 'outline') {
    variantClasses = "bg-transparent border border-emerald-600 text-emerald-700 hover:bg-emerald-50";
  }

  let sizeClasses = "px-4 py-2 text-xs font-mono uppercase";
  if (size === 'sm') sizeClasses = "px-3 py-1.5 text-[11px] font-mono uppercase";
  if (size === 'lg') sizeClasses = "px-6 py-3 text-sm font-sans";

  const content = (
    <>
      {Icon && iconPosition === 'left' && <Icon className="h-4 w-4 mr-2" />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon className="h-4 w-4 ml-2" />}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        download={download}
        onClick={onClick}
        className={`${baseClasses} ${variantClasses} ${sizeClasses}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${variantClasses} ${sizeClasses}`}
    >
      {content}
    </button>
  );
}

interface IndiaPartnershipsViewProps {
  setCurrentPage?: (page: string) => void;
}

export default function IndiaPartnershipsView({ setCurrentPage }: IndiaPartnershipsViewProps) {
  return (
    <div id="india-partnerships-root" className="bg-slate-50 text-slate-800 min-h-screen selection:bg-emerald-100 selection:text-emerald-900 pt-20">
      
      {/* Page Hero */}
      <section className="relative min-h-[480px] flex items-center justify-start overflow-hidden pt-16 pb-20 border-b border-slate-200">
        <div className="absolute inset-0 z-0">
          <img
            src={IndiaHeroConstructionImg}
            alt="Skanska Construction India Infrastructure Development"
            className="w-full h-full object-cover filter brightness-95"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/50 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-slate-900/30"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="flex flex-col gap-3 max-w-3xl bg-slate-900/40 backdrop-blur-xs p-6 sm:p-8 rounded-2xl border border-white/10 shadow-2xl">
            <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              About Us &nbsp;/&nbsp; <span className="text-emerald-300">India Strategic Partnerships</span>
            </span>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-sans text-white tracking-tight leading-tight drop-shadow-md">
              India Strategic Partnerships
            </h1>

            <p className="text-base sm:text-lg text-slate-100 font-sans leading-relaxed max-w-2xl drop-shadow">
              Comprehensive overview of our strategic initiatives, technological collaborations, and government MoUs across the Republic of India.
            </p>
          </div>
        </div>
      </section>

      {/* Main Narrative Section ("Our Presence in India") */}
      <section className="py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-mono font-bold text-emerald-700 uppercase tracking-widest block">
              Our Presence in India
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-sans tracking-tight leading-tight">
              Clark Construction in India
            </h2>

            <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-sans">
              Clark Construction supports projects in India through subcontracting, technology licensing, and EPCM / PMC / General Consultant roles—helping local partners manage, design, coordinate, and supervise project delivery to achieve stronger schedule, cost, safety, and quality outcomes.
            </p>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-sans">
              In addition, Clark works with partners as a technology licensor (particularly for refining and petrochemical applications) and also delivers specialist package contracting services for industrial systems, where precise installation, integration, and commissioning are critical.
            </p>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-sans mb-8">
              Clark’s engagement in India is further strengthened through an MoU with the Ministry of Housing and Urban Affairs (MoHUA), Government of India, reflecting a shared intent to support capability-building and collaboration aligned with India’s urban development priorities.
            </p>

            {/* MoU Quick Info Card */}
            <div className="bg-slate-50 p-6 rounded-xl border-l-4 border-emerald-600 border border-slate-200 shadow-md space-y-4">
              <div className="flex items-center space-x-3">
                <ShieldCheck className="h-6 w-6 text-emerald-700" />
                <h4 className="text-base font-bold text-slate-900 font-sans">MoHUA Partnership</h4>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed font-sans">
                Signed in coordination with the Ministry of Housing and Urban Affairs to drive modern technology integration and local capacity-building projects.
              </p>

              <Button href="#mou-document" variant="outline" size="sm" icon={ChevronRight}>
                View MoU Document
              </Button>
            </div>
          </div>

          {/* Isometric Graphic / Image Montage */}
          <div className="lg:col-span-5 relative h-[480px] rounded-2xl overflow-hidden border border-slate-200 shadow-xl bg-slate-100 group">
            <img
              src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=800"
              alt="Clark Construction high-end engineering schematics"
              className="w-full h-full object-cover filter brightness-95 group-hover:scale-105 transition-transform duration-700"
            />
            
            <div className="absolute inset-x-6 bottom-6 bg-white/95 backdrop-blur-md border border-slate-200 p-5 rounded-xl space-y-2 z-10 shadow-lg">
              <h4 className="text-slate-900 text-sm font-bold font-sans flex items-center space-x-2">
                <Building2 className="h-4 w-4 text-emerald-600" />
                <span>Global Standards</span>
              </h4>

              <p className="text-xs text-slate-600 font-sans leading-relaxed">
                Bringing state-of-the-art EPCM execution structures and technology licenses to critical Indian commercial and industrial projects.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* MoU PDF Document Section */}
      <section id="mou-document" className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="text-center space-y-3">
            <span className="text-xs font-mono font-bold text-emerald-700 uppercase tracking-widest block">
              Document Center
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-sans tracking-tight">
              MoU: MoHUA & Clark Construction
            </h2>

            <p className="text-sm text-slate-600 font-sans max-w-xl mx-auto">
              View and download the official Memorandum of Understanding detailing the capability building and urban development collaboration programs.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-md space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-red-50 border border-red-200 text-red-600 rounded-xl shrink-0">
                  <FileText className="h-7 w-7" />
                </div>

                <div>
                  <h4 className="text-slate-900 text-base font-bold font-sans">SKANSKA CONSTRUCTION.pdf</h4>
                  <span className="text-xs text-slate-500 font-mono">Official Partnership Memorandum • PDF • 206 KB</span>
                </div>
              </div>

              <Button
                href={SkanskaPdf}
                download="SKANSKA CONSTRUCTION.pdf"
                variant="primary"
                size="sm"
                icon={Download}
                iconPosition="left"
              >
                Download PDF
              </Button>
            </div>

            {/* Embedded PDF Document Viewer */}
            <div className="relative w-full h-[650px] bg-white rounded-xl overflow-hidden border border-slate-200 shadow-inner">
              <iframe
                src={SkanskaPdf}
                className="w-full h-full border-none rounded-xl"
                title="SKANSKA CONSTRUCTION MoU Document"
              />
            </div>

            <div className="text-center text-xs text-slate-500 font-sans">
              <span>Can't view the file directly? </span>
              <button
                onClick={() => window.open(SkanskaPdf, '_blank')}
                className="text-emerald-700 font-bold hover:underline inline-flex items-center space-x-1 ml-1 cursor-pointer"
              >
                <span>Open in New Tab</span>
                <ExternalLink className="h-3 w-3" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Redirect to Projects Page CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-emerald-50/80 border border-emerald-200 rounded-3xl p-8 text-center space-y-5 shadow-sm">
            <div className="p-3 bg-emerald-100 text-emerald-800 rounded-2xl w-fit mx-auto border border-emerald-200">
              <Building2 className="h-7 w-7" />
            </div>

            <h3 className="text-2xl font-bold text-slate-900 font-sans">
              Looking for our complete project portfolio?
            </h3>

            <p className="text-sm text-slate-650 font-sans max-w-xl mx-auto leading-relaxed">
              All infrastructure, transit, and energy projects are featured on our dedicated Projects page with complete specifications, engineering details, and filter tools.
            </p>

            <button
              onClick={() => {
                setCurrentPage?.('projects');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-7 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl transition-all shadow-md inline-flex items-center space-x-2 group hover:scale-105 cursor-pointer"
            >
              <span>Explore All Projects</span>
              <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
