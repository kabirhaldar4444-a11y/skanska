/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  Building2, 
  ExternalLink,
  ShieldCheck,
  ChevronRight,
  MapPin,
  Calendar,
  X,
  Zap,
  Globe,
  Sparkles,
  Maximize2,
  ZoomIn
} from 'lucide-react';
import ImageLightboxModal from './ImageLightboxModal';

// Import PDF asset
import SkanskaPdf from '../assets/SKANSKA CONSTRUCTION.pdf';

// Import Hero Construction image
import IndiaHeroConstructionImg from '../assets/images/india_hero_construction.png';

// Import project images from local assets
import KovvadaNuclearImg from '../assets/images/kovvada_nuclear_plant.png';
import RelianceJamnagarImg from '../assets/images/Projectimages/Mott MacDonald Engineering consultancy.png';
import GIFTCityImg from '../assets/images/CITIIS 2.0 Urban Infrastructure Projects.png';
import NaviMumbaiAirportImg from '../assets/images/Projectimages/Jan De Nul Dredging and marine infrastructure.png';
import RailwayMetroImg from '../assets/images/Projectimages/Chennai Metro Phase II Alstom Metro trains.png';
import DMICImg from '../assets/images/Projectimages/AtkinsRéalis (formerly Atkins) Highway design and consultancy.png';
import AKICImg from '../assets/images/Mumbai Climate-Resilient Urban Infrastructure Program Mumbai Metropolitan Region (India).png';
import PaimanaImg from '../assets/images/Projectimages/AtkinsRéalis (formerly Atkins) Highway design and consultancy.png';
import ChenabBridgeImg from '../assets/images/Projectimages/Mumbai Trans Harbour Link (Atal Setu) Fincantieri Infrastructure (consultancytechnology support on packages) Engineering support.png';
import BharatmalaImg from '../assets/images/Projectimages/AtkinsRéalis (formerly Atkins) Highway design and consultancy.png';
import NationalMaritimeImg from '../assets/images/Projectimages/Royal HaskoningDHV Port master planning.png';
import AhmedabadDholeraImg from '../assets/images/Projectimages/AtkinsRéalis (formerly Atkins) Highway design and consultancy.png';
import VisakhapatnamChennaiImg from '../assets/images/Mumbai Climate-Resilient Urban Infrastructure Program Mumbai Metropolitan Region (India).png';
import SagarmalaImg from '../assets/images/Projectimages/Waterways Royal HaskoningDHV Port and water engineering consultancy.png';
import BengaluruSuburbanImg from '../assets/images/Projectimages/Mumbai Metro Line 3 – Rolling Stock, Signalling & Communication Systems.png';
import JSWGreenEnergyImg from '../assets/images/Green Energy Corridor Phase II Multiple Indian States (India).png';
import DholeraSmartCityImg from '../assets/images/Projectimages/Multiple Smart City Projects GIZ Urban infrastructure and sustainable.png';
import GangaVikasImg from '../assets/images/Puducherry Water Supply and Sewerage Project.png';
import MysoreWindImg from '../assets/images/Projectimages/Wind Projects (Tamil Nadu & Gujarat) Ørsted Offshore wind development.png';
import SuratWindImg from '../assets/images/Maharashtra Solar Power Infrastructure Program Maharashtra (India).png';
import PugaGeothermalImg from '../assets/images/Rewa–Related Renewable Grid Infrastructure Madhya Pradesh (India).png';
import NagpurMetallurgicalImg from '../assets/images/Projectimages/Mott MacDonald Engineering consultancy.png';
import KrishnapatnamPortImg from '../assets/images/Projectimages/Royal HaskoningDHV Port master planning.png';

export interface ProjectItem {
  title: string;
  subtitle: string;
  description: string;
  category: string;
  type: string;
  budget: string;
  duration: string;
  location: string;
  contractor: string;
  subContractor: string;
  status: 'Pre-construction' | 'Operational & Expanding' | 'Fully Operational' | 'Under Construction' | 'Ongoing Operations' | 'Completed';
  image: string;
}

const PROJECTS_DATA: Omit<ProjectItem, 'subContractor'>[] = [
  {
    title: "Kovvada Nuclear Power Plant",
    subtitle: "Strategic Energy Infrastructure",
    description: "Construction of a massive 6-unit nuclear power station using AP1000 pressurized water reactor technology. The project involves extensive land reclamation, constructing seismic-resistant reactor containment vaults, cooling towers, and integrating a high-voltage grid substation. It represents a key milestone in India's transition to low-carbon base-load power, boosting industrial productivity in the southern region.",
    category: "Infrastructure",
    type: "Nuclear Power Generation",
    budget: "$35 Billion",
    duration: "2030 (Expected)",
    location: "Andhra Pradesh, India",
    contractor: "Westinghouse Electric Company & NPCIL",
    status: "Pre-construction",
    image: KovvadaNuclearImg
  },
  {
    title: "Reliance Jamnagar Refinery",
    subtitle: "Industrial Engineering",
    description: "Engineering and expanding the world's largest oil refinery complex, which handles over 1.24 million barrels per day. The scope includes commissioning crude distillation units, fluidized catalytic crackers, and marine terminal docks. Key engineering features include modular pre-assembly of heavy refining columns and advanced automation systems, ensuring India's self-sufficiency in refined petroleum products.",
    category: "Infrastructure (Refinery)",
    type: "Petrochemical Refining",
    budget: "$15 Billion",
    duration: "1996 - Present",
    location: "Jamnagar, Gujarat, India",
    contractor: "Bechtel Corporation & Reliance Industries",
    status: "Operational & Expanding",
    image: RelianceJamnagarImg
  },
  {
    title: "Bhadla Solar Park",
    subtitle: "Renewable Energy",
    description: "Development of the largest solar park in the world, spanning over 14,000 acres in the Thar Desert. The scope covers installing millions of photovoltaic panels, building power evacuation substations, and integrating robotic dry-cleaning systems to counter sand dust. This project generates over 2,245 MW of green electricity, significantly reducing fossil fuel dependency.",
    category: "Infrastructure (Solar)",
    type: "Renewable Power Generation",
    budget: "$1.6 Billion",
    duration: "2015 - 2020",
    location: "Jodhpur, Rajasthan, India",
    contractor: "NTPC, Adani Green Energy & Hero Future",
    status: "Fully Operational",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=800"
  },
  {
    title: "GIFT City (Gujarat International Finance Tec-City)",
    subtitle: "Smart City Development",
    description: "Construction of India's first operational smart city and international financial services hub. The scope encompasses high-rise office towers, automated waste collection pipelines, district cooling plants, and multi-tier utility tunnels. It serves as a model for modern urban planning, attracting international financial institutions to Gujarat.",
    category: "Infrastructure",
    type: "FinTech Smart City",
    budget: "$20 Billion",
    duration: "Ongoing Projects",
    location: "Gandhinagar, Gujarat, India",
    contractor: "Larsen & Toubro (L&T Construction)",
    status: "Under Construction",
    image: GIFTCityImg
  },
  {
    title: "Navi Mumbai International Airport",
    subtitle: "Aviation Infrastructure",
    description: "Development of a multi-terminal international airport featuring dual parallel runways, passenger terminal buildings, and integrated cargo facilities. The engineering challenge required leveling regional hills and diverting the Ulwe river channel. Once complete, it will accommodate over 60 million passengers annually, relieving congestion at Mumbai's main airport.",
    category: "Infrastructure",
    type: "Aviation Terminal",
    budget: "$2.8 Billion",
    duration: "2018 - 2026",
    location: "Navi Mumbai, Maharashtra, India",
    contractor: "L&T Construction & Adani Airports",
    status: "Under Construction",
    image: NaviMumbaiAirportImg
  },
  {
    title: "Railway and Metro Projects – Global",
    subtitle: "Transit & Consulting",
    description: "Providing General Consulting, project management, and construction supervision services for extensive subway and light rail networks in metropolitan hubs. The scope includes underground tunnel boring, elevated viaduct structures, and signaling synchronization. It is a critical component of India's urban transit modernization program.",
    category: "Infrastructure",
    type: "Mass Transit Systems",
    budget: "$1–40 Billion (Portfolio Value)",
    duration: "Ongoing Projects",
    location: "Delhi NCR & Multiple Cities, India",
    contractor: "DMRC, L&T Metro, Tata Projects & Alstom",
    status: "Ongoing Operations",
    image: RailwayMetroImg
  },
  {
    title: "Delhi-Mumbai Industrial Corridor (DMIC)",
    subtitle: "Industrial Infrastructure",
    description: "A mega-infrastructure project aiming to develop new smart industrial cities and logistics parks along a 1,500 km high-speed freight rail line. The project aims to double employment and industrial output, linking India's political capital with its financial hub.",
    category: "Infrastructure",
    type: "Industrial Corridor",
    budget: "$90 Billion",
    duration: "2018 - 2027",
    location: "Western India Corridor",
    contractor: "NICDIT & Larsen & Toubro (L&T)",
    status: "Under Construction",
    image: DMICImg
  },
  {
    title: "Amritsar-Kolkata Industrial Corridor (AKIC)",
    subtitle: "Industrial Infrastructure",
    description: "Development of an economic corridor along the Eastern Dedicated Freight Corridor, spanning 20 cities. The project involves setting up integrated manufacturing zones, dry ports, and logistics parks, boosting trade and industrial growth across the densely populated northern and eastern plains.",
    category: "Infrastructure",
    type: "Industrial Corridor",
    budget: "$22 Billion",
    duration: "2020 - 2028",
    location: "Northern & Eastern India",
    contractor: "Tata Projects & L&T Construction",
    status: "Under Construction",
    image: AKICImg
  },
  {
    title: "PAIMANA - India",
    subtitle: "Expressway Network",
    description: "A comprehensive highway corridor modernization program connecting industrial hubs. The scope includes highway expansion, constructing intelligent toll plazas, and advanced traffic control centers, facilitating seamless commerce and high-speed freight operations.",
    category: "Infrastructure",
    type: "High-Capacity Highway Corridor",
    budget: "$100 Billion (Est.)",
    duration: "2018 - 2027",
    location: "Western India Corridor",
    contractor: "NHAI & Dilip Buildcon",
    status: "Under Construction",
    image: PaimanaImg
  },
  {
    title: "Chenab Rail Bridge / USBRL",
    subtitle: "Transit Infrastructure",
    description: "Construction of the world's highest railway bridge, spanning the Chenab River at a height of 359 meters. The engineering masterpiece utilized structural steel arches designed to withstand wind speeds of 266 km/h and high-intensity seismic activities, connecting Kashmir with the national rail network.",
    category: "Infrastructure",
    type: "Railway Bridge",
    budget: "$0.18 Billion",
    duration: "2004 - 2024",
    location: "Jammu & Kashmir, India",
    contractor: "Afcons Infrastructure & Konkan Railway",
    status: "Completed",
    image: ChenabBridgeImg
  },
  {
    title: "High Productivity Freight Networks",
    subtitle: "Transit Infrastructure",
    description: "Enhancing the freight transit network by constructing dedicated corridors with double-stack container capacity. The project involves automatic track layout, high-capacity catenary installations, and automatic warning systems, reducing transportation costs and transit times.",
    category: "Infrastructure",
    type: "Freight Transport Corridor",
    budget: "$12 Billion",
    duration: "2019 - 2025",
    location: "Various Corridors, India",
    contractor: "DFCCIL & GMR Infrastructure",
    status: "Completed",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800"
  },
  {
    title: "Bharatmala Pariyojna",
    subtitle: "Road Development",
    description: "A nationwide road development program constructing over 34,800 km of expressways and state highways. Focus areas include optimizing border and international connectivity, economic corridors, and coastal roads, boosting agricultural and industrial market access.",
    category: "Infrastructure",
    type: "Road Development Program",
    budget: "$130 Billion",
    duration: "2018 - 2026",
    location: "Nationwide India",
    contractor: "NHAI, Larsen & Toubro & Dilip Buildcon",
    status: "Under Construction",
    image: BharatmalaImg
  },
  {
    title: "National Maritime Heritage Complex",
    subtitle: "Cultural Heritage",
    description: "Constructing a world-class historical theme park and educational center dedicated to India's ancient maritime history. The complex features a reconstruction of the ancient Lothal port, museums, research centers, and light shows, revitalizing regional tourism.",
    category: "Infrastructure",
    type: "Tourist & Cultural Center",
    budget: "$0.40 Billion",
    duration: "2022 - 2026",
    location: "Lothal, Gujarat, India",
    contractor: "Tata Projects Limited",
    status: "Under Construction",
    image: NationalMaritimeImg
  },
  {
    title: "Ahmedabad-Dholera Express",
    subtitle: "Transit Infrastructure",
    description: "A 109 km long, 4-lane high-speed expressway connecting Ahmedabad to the new Dholera Special Investment Region. The highway features precast concrete overpasses and intelligent monitoring systems, accelerating regional freight movement.",
    category: "Infrastructure",
    type: "Express Highway",
    budget: "$0.75 Billion",
    duration: "2021 - 2025",
    location: "Gujarat, India",
    contractor: "Sadbhav Engineering & L&T Construction",
    status: "Under Construction",
    image: AhmedabadDholeraImg
  },
  {
    title: "New Power Transformer Mfg. Project in Solan",
    subtitle: "Electricity Infrastructure",
    description: "Establishment of an advanced power transformer manufacturing facility. The plant specializes in high-voltage AC/DC grid transformers, enhancing the reliability of the national power transmission network and reducing electrical losses.",
    category: "Infrastructure",
    type: "Electricity Grid Factory",
    budget: "$0.20 Billion",
    duration: "2023 - 2025",
    location: "Solan, Himachal Pradesh, India",
    contractor: "Bharat Heavy Electricals Limited (BHEL)",
    status: "Completed",
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=800"
  },
  {
    title: "Visakhapatnam-Chennai Industrial Corridor",
    subtitle: "Industrial Infrastructure",
    description: "Developing an industrial corridor along the east coast to enhance port-led manufacturing. The scope covers building expressways, industrial park water networks, power substations, and dedicated logistics facilities.",
    category: "Infrastructure",
    type: "Industrial Corridor",
    budget: "$5 Billion",
    duration: "2016 - 2028",
    location: "Andhra Pradesh, India",
    contractor: "L&T Construction & Tata Projects",
    status: "Under Construction",
    image: VisakhapatnamChennaiImg
  },
  {
    title: "Sagarmala Project",
    subtitle: "Maritime Infrastructure",
    description: "A comprehensive port modernization and port-led development program. Scope includes upgrading harbor depths, constructing new deepwater ports, improving rail-road hinterland connections, and setting up coastal economic zones.",
    category: "Infrastructure",
    type: "Ports & Maritime Network",
    budget: "$120 Billion",
    duration: "2035",
    location: "Coastal Regions, India",
    contractor: "Adani Ports, JSW Infrastructure & VPA",
    status: "Under Construction",
    image: SagarmalaImg
  },
  {
    title: "Bengaluru Suburban Railway Project (BSRP)",
    subtitle: "Transit Infrastructure",
    description: "Construction of a 148 km suburban commuter rail network featuring four corridors. The project introduces elevated commuter stations, automatic train protection, and grade-separated crossings to resolve transit congestion in Bengaluru.",
    category: "Infrastructure",
    type: "Railways & Urban Transit",
    budget: "$2.1 Billion",
    duration: "2028",
    location: "Bengaluru, Karnataka, India",
    contractor: "K-RIDE & L&T Construction",
    status: "Under Construction",
    image: BengaluruSuburbanImg
  },
  {
    title: "JSW Group's Green Energy Projects",
    subtitle: "Renewable Energy",
    description: "A portfolio of utility-scale wind and solar power plants linked by advanced battery energy storage. The scope encompasses wind turbine installation, solar arrays, and high-voltage transmission interconnects, helping India achieve green energy targets.",
    category: "Infrastructure",
    type: "Wind & Solar Generation",
    budget: "$3.8 Billion",
    duration: "2030",
    location: "Karnataka, Maharashtra & Tamil Nadu",
    contractor: "JSW Energy & GE Renewable Energy",
    status: "Under Construction",
    image: JSWGreenEnergyImg
  },
  {
    title: "Dholera Smart City Project",
    subtitle: "Smart City & Infrastructure",
    description: "A greenfield industrial smart city project being developed on a massive 920 sq km site. The engineering scope includes smart utility channels, computerized traffic grids, automated waste management, and rainwater harvesting nodes.",
    category: "Infrastructure",
    type: "Smart City",
    budget: "$15 Billion",
    duration: "2040",
    location: "Dholera, Gujarat, India",
    contractor: "DICDL & L&T Construction",
    status: "Under Construction",
    image: DholeraSmartCityImg
  },
  {
    title: "Ganga Vikas Project (Riverfront)",
    subtitle: "Water Infrastructure",
    description: "Rejuvenating and beautifying the Ganges riverfront. The scope involves building concrete retaining ghats, public parks, sewage treatment plants, and river clean-up machinery, enhancing environmental health.",
    category: "Infrastructure",
    type: "Riverfront Development",
    budget: "$1.5 Billion",
    duration: "2025",
    location: "Uttar Pradesh & Bihar, India",
    contractor: "NMCG, Dilip Buildcon & Shapoorji Pallonji",
    status: "Under Construction",
    image: GangaVikasImg
  },
  {
    title: "Mysore Wind Power Project",
    subtitle: "Renewable Energy",
    description: "Constructing wind generator farms near Mysore. Scope includes turbine installation, structural foundations, and grid connectivity, delivering green electricity to rural southern Karnataka.",
    category: "Infrastructure",
    type: "Wind Power Generation",
    budget: "$0.25 Billion",
    duration: "2022-2025",
    location: "Mysore, Karnataka, India",
    contractor: "Suzlon Energy Limited",
    status: "Completed",
    image: MysoreWindImg
  },
  {
    title: "Surat Wind Energy Project",
    subtitle: "Renewable Energy",
    description: "Installation of high-capacity onshore wind turbines along the Surat coast, producing green energy for the region's diamond and textile manufacturing plants.",
    category: "Infrastructure",
    type: "Wind Power Generation",
    budget: "$0.30 Billion",
    duration: "2023 - 2025",
    location: "Surat, Gujarat, India",
    contractor: "Inox Wind & ReNew Power",
    status: "Completed",
    image: SuratWindImg
  },
  {
    title: "Puga Geothermal Energy Project",
    subtitle: "Renewable Energy",
    description: "India's first geothermal power project, tapping high-temperature steam reservoirs in the Puga Valley. The project involves drilling deep geothermal wells and constructing a binary power plant, providing sustainable power to Ladakh.",
    category: "Infrastructure",
    type: "Geothermal Power Generation",
    budget: "$0.05 Billion",
    duration: "2022 - 2026",
    location: "Puga Valley, Ladakh, India",
    contractor: "Oil and Natural Gas Corporation (ONGC)",
    status: "Under Construction",
    image: PugaGeothermalImg
  },
  {
    title: "Nagpur Metallurgical Expansion Project",
    subtitle: "Industrial Infrastructure",
    description: "Expansion of metal processing facilities, involving high-capacity blast furnaces, automatic rolling mills, and emission reduction scrubbers, boosting regional steel and alloy manufacturing.",
    category: "Infrastructure",
    type: "Metallurgical Facilities",
    budget: "$0.45 Billion",
    duration: "2023 - 2026",
    location: "Hingna, Nagpur, Maharashtra, India",
    contractor: "Tata Projects & SMS Group",
    status: "Under Construction",
    image: NagpurMetallurgicalImg
  },
  {
    title: "Krishnapatnam Port Expansion Project",
    subtitle: "Maritime Infrastructure",
    description: "Expanding the deepwater port infrastructure by constructing new container berths, automating bulk cargo channels, and deepening harbor draft to handle larger capesize vessels, boosting maritime commerce.",
    category: "Infrastructure",
    type: "Port & Marine Terminal",
    budget: "$0.85 Billion",
    duration: "2022 - 2026",
    location: "Krishnapatnam, Andhra Pradesh, India",
    contractor: "Adani Ports (APSEZ)",
    status: "Under Construction",
    image: KrishnapatnamPortImg
  }
];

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

// Inline Reusable Modal Component
function Modal({
  isOpen,
  onClose,
  children,
  maxWidth = '900px'
}: {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  maxWidth?: string;
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div
        className="relative bg-white border border-slate-200 text-slate-850 rounded-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8 space-y-6"
        style={{ maxWidth }}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 bg-slate-100 hover:bg-slate-200 text-slate-500 rounded-full transition-all"
        >
          <X className="h-5 w-5" />
        </button>
        {children}
      </div>
    </div>
  );
}

// Inline ProjectDetailView Component
function ProjectDetailView({ project, onExpandImage }: { project: ProjectItem; onExpandImage?: () => void }) {
  return (
    <div className="space-y-8 text-slate-800 font-sans">
      {/* 1. Header Banner & Title */}
      <div className="space-y-3 pb-6 border-b border-slate-200">
        <div className="inline-flex items-center space-x-2 px-3 py-1 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded text-xs font-mono font-bold uppercase tracking-wider">
          <span>{project.category}</span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          {project.title}
        </h1>

        <div className="flex flex-wrap items-center gap-4 text-xs font-sans text-slate-600">
          <span className="font-semibold text-slate-800">Client / Contractor: <span className="text-emerald-700 font-bold">{project.contractor}</span></span>
          <span>•</span>
          <span className="flex items-center space-x-1">
            <span>📍</span>
            <span className="font-semibold">{project.location}</span>
          </span>
          <span>•</span>
          <span className="flex items-center space-x-1 font-mono text-slate-500">
            <Calendar className="h-3.5 w-3.5 text-emerald-650" />
            <span>{project.duration}</span>
          </span>
        </div>
      </div>

      {/* Project Image Banner */}
      <div
        onClick={onExpandImage}
        className="relative aspect-video rounded-xl overflow-hidden bg-slate-900 border border-slate-200 shadow-md group cursor-pointer"
      >
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
          <div className="px-4 py-2 bg-slate-900/90 text-white rounded-full border border-emerald-400/40 text-xs font-mono font-bold backdrop-blur-md shadow-2xl flex items-center space-x-2">
            <ZoomIn className="h-4 w-4 text-emerald-400" />
            <span>Click for Full Image View</span>
          </div>
        </div>
        <div className="absolute top-4 right-4 flex items-center space-x-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onExpandImage?.();
            }}
            className="px-3 py-1 bg-slate-900/80 hover:bg-emerald-600 text-white font-mono text-xs font-bold uppercase rounded shadow-md border border-white/20 transition-all flex items-center space-x-1.5 cursor-pointer"
          >
            <Maximize2 className="h-3.5 w-3.5 text-emerald-400" />
            <span>Expand Image</span>
          </button>
          <div className="px-3 py-1 bg-emerald-600 text-white font-mono text-xs font-extrabold uppercase rounded shadow-md tracking-wider">
            {project.status}
          </div>
        </div>
      </div>

      {/* 2. Project Specifications Table */}
      <div className="space-y-3">
        <h3 className="text-lg font-bold text-slate-900 font-sans flex items-center space-x-2">
          <FileText className="h-5 w-5 text-emerald-650" />
          <span>Project Specifications</span>
        </h3>

        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full text-left text-xs font-sans border-collapse">
            <thead>
              <tr className="bg-emerald-800 border-b border-emerald-900 text-white font-mono text-[11px] uppercase tracking-wider">
                <th className="py-3 px-4 w-1/3">Category</th>
                <th className="py-3 px-4">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800">
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-500 font-mono">Project Name</td>
                <td className="py-3 px-4 font-bold text-slate-900">{project.title}</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-500 font-mono">Client / Contractor</td>
                <td className="py-3 px-4 text-slate-800">{project.contractor}</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-500 font-mono">Sector / Category</td>
                <td className="py-3 px-4 text-slate-800">{project.category}</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-500 font-mono">Location</td>
                <td className="py-3 px-4 text-slate-800">📍 {project.location}</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-500 font-mono">Completion Year</td>
                <td className="py-3 px-4 text-slate-800">{project.duration}</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-500 font-mono">Construction Type</td>
                <td className="py-3 px-4 text-slate-800">Design-Build / Heavy Civil & Commercial Construction ({project.type})</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-500 font-mono">Capacity / Budget</td>
                <td className="py-3 px-4 font-bold text-emerald-700 font-mono">{project.budget}</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-500 font-mono">Structure</td>
                <td className="py-3 px-4 text-slate-800">Reinforced Concrete Foundations & Structural Steel Framing</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-500 font-mono">Project Size</td>
                <td className="py-3 px-4 text-slate-800">Scope: {project.budget}</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-500 font-mono">Construction Value</td>
                <td className="py-3 px-4 text-emerald-700 font-mono font-bold">{project.budget}</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-500 font-mono">Sub Contractor</td>
                <td className="py-3 px-4 text-emerald-800 font-mono font-bold">{project.subContractor}</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-500 font-mono">Primary Services</td>
                <td className="py-3 px-4 text-slate-800">Structural Steel, Deep Foundations, Concrete Works, MEP Coordination, Civil Infrastructure</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-500 font-mono">Sustainability Features</td>
                <td className="py-3 px-4 text-slate-800">Energy-efficient HVAC systems, recycled low-hydration concrete, jobsite waste diversion</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-500 font-mono">Safety Record</td>
                <td className="py-3 px-4 text-emerald-700 font-semibold">Zero major structural incidents achieved via VDC 4D risk monitoring</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* 3. Project Overview */}
      <div className="space-y-3">
        <h3 className="text-lg font-bold text-slate-900 font-sans">Project Overview</h3>
        <p className="text-sm text-slate-700 leading-relaxed">
          {project.description}
        </p>
        <p className="text-sm text-slate-600 leading-relaxed">
          Executing this complex development required comprehensive logistics planning, continuous VDC structural tracking, and multi-agency coordination to ensure safe execution without disrupting local commerce or transit operations.
        </p>
      </div>

      {/* 4. Scope of Work */}
      <div className="space-y-3">
        <h3 className="text-lg font-bold text-slate-900 font-sans">Scope of Work</h3>
        <p className="text-xs text-emerald-750 font-mono font-semibold">Clark Construction was responsible for:</p>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs text-slate-800 font-sans">
          <li className="flex items-start space-x-2 p-2.5 bg-slate-50 rounded-lg border border-slate-200">
            <span className="text-emerald-600 font-bold">•</span>
            <span>Site preparation, soil remediation, and bulk excavation</span>
          </li>
          <li className="flex items-start space-x-2 p-2.5 bg-slate-50 rounded-lg border border-slate-200">
            <span className="text-emerald-600 font-bold">•</span>
            <span>Deep foundation piling and reinforced slurry perimeter wall construction</span>
          </li>
          <li className="flex items-start space-x-2 p-2.5 bg-slate-50 rounded-lg border border-slate-200">
            <span className="text-emerald-600 font-bold">•</span>
            <span>Cast-in-place concrete core and post-tensioned floor slab execution</span>
          </li>
          <li className="flex items-start space-x-2 p-2.5 bg-slate-50 rounded-lg border border-slate-200">
            <span className="text-emerald-600 font-bold">•</span>
            <span>Structural steel fabrication, crane hoisting, and 3D alignment</span>
          </li>
          <li className="flex items-start space-x-2 p-2.5 bg-slate-50 rounded-lg border border-slate-200">
            <span className="text-emerald-600 font-bold">•</span>
            <span>Long-span roof framing and building envelope installation</span>
          </li>
          <li className="flex items-start space-x-2 p-2.5 bg-slate-50 rounded-lg border border-slate-200">
            <span className="text-emerald-600 font-bold">•</span>
            <span>Mechanical, Electrical & Plumbing (MEP) VDC 4D coordination</span>
          </li>
          <li className="flex items-start space-x-2 p-2.5 bg-slate-50 rounded-lg border border-slate-200">
            <span className="text-emerald-600 font-bold">•</span>
            <span>Underground utility relocation and high-voltage grid connections</span>
          </li>
          <li className="flex items-start space-x-2 p-2.5 bg-slate-50 rounded-lg border border-slate-200">
            <span className="text-emerald-600 font-bold">•</span>
            <span>High-performance curtain wall glazing and architectural facade detailing</span>
          </li>
          <li className="flex items-start space-x-2 p-2.5 bg-slate-50 rounded-lg border border-slate-200">
            <span className="text-emerald-600 font-bold">•</span>
            <span>Interior fitting, acoustic panelling, and public circulation pathways</span>
          </li>
          <li className="flex items-start space-x-2 p-2.5 bg-slate-50 rounded-lg border border-slate-200">
            <span className="text-emerald-600 font-bold">•</span>
            <span>Fire protection, life-safety networks, and smoke control systems</span>
          </li>
          <li className="flex items-start space-x-2 p-2.5 bg-slate-50 rounded-lg border border-slate-200">
            <span className="text-emerald-600 font-bold">•</span>
            <span>Public infrastructure interface and traffic staging management</span>
          </li>
          <li className="flex items-start space-x-2 p-2.5 bg-slate-50 rounded-lg border border-slate-200">
            <span className="text-emerald-600 font-bold">•</span>
            <span>Multi-system testing, commissioning, and final operational handover</span>
          </li>
        </ul>
      </div>

      {/* 5. Engineering Challenges */}
      <div className="space-y-3">
        <h3 className="text-lg font-bold text-slate-900 font-sans">Engineering Challenges</h3>
        <ul className="space-y-2 text-xs text-slate-700 font-sans">
          <li className="flex items-start space-x-2">
            <span className="text-emerald-700 font-bold shrink-0">1.</span>
            <span>Executing heavy structural work within high-density active urban corridors.</span>
          </li>
          <li className="flex items-start space-x-2">
            <span className="text-emerald-700 font-bold shrink-0">2.</span>
            <span>Strict environmental vibration controls adjacent to sensitive surrounding structures.</span>
          </li>
          <li className="flex items-start space-x-2">
            <span className="text-emerald-700 font-bold shrink-0">3.</span>
            <span>Complex underground utility relocation and unmapped sub-surface obstacles.</span>
          </li>
          <li className="flex items-start space-x-2">
            <span className="text-emerald-700 font-bold shrink-0">4.</span>
            <span>Tight material staging areas requiring just-in-time logistics delivery.</span>
          </li>
          <li className="flex items-start space-x-2">
            <span className="text-emerald-700 font-bold shrink-0">5.</span>
            <span>Coordinating multi-jurisdictional permits and government inspection protocols.</span>
          </li>
          <li className="flex items-start space-x-2">
            <span className="text-emerald-700 font-bold shrink-0">6.</span>
            <span>Adhering to an aggressive completion timeline while maintaining a zero-incident safety standard.</span>
          </li>
        </ul>
      </div>

      {/* 6. Our Solution */}
      <div className="space-y-3 p-5 bg-emerald-50/40 rounded-xl border border-emerald-200/80">
        <h3 className="text-lg font-bold text-slate-900 font-sans">Our Solution</h3>
        <p className="text-xs text-slate-700 leading-relaxed">
          Clark Construction deployed a multi-phased construction management methodology engineered for complex environments.
        </p>
        <p className="text-xs text-slate-700 leading-relaxed">
          Utilizing 3D laser scanning and Virtual Design & Construction (VDC), our team performed 4D clash detection across all structural, mechanical, and architectural systems prior to field installation.
        </p>
        <p className="text-xs text-slate-700 leading-relaxed">
          We implemented continuous structural vibration telemetry, off-site modular pre-assembly, and synchronized night-shift hoisting logistics to safeguard adjacent municipal operations and urban traffic flows.
        </p>
        <p className="text-xs text-slate-700 leading-relaxed">
          Real-time safety tracking and rigorous quality auditing ensured zero compromise on structural integrity, environmental compliance, and project schedule milestones.
        </p>
      </div>

      {/* 7. Key Features */}
      <div className="space-y-3">
        <h3 className="text-lg font-bold text-slate-900 font-sans">Key Features</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-slate-800">
          <div className="flex items-center space-x-2 p-2 bg-slate-50 rounded-lg border border-slate-200">
            <span className="text-emerald-600 font-bold">✓</span>
            <span>State-of-the-art Infrastructure facility</span>
          </div>
          <div className="flex items-center space-x-2 p-2 bg-slate-50 rounded-lg border border-slate-200">
            <span className="text-emerald-600 font-bold">✓</span>
            <span>Deep reinforced concrete foundations and structural steel framing</span>
          </div>
          <div className="flex items-center space-x-2 p-2 bg-slate-50 rounded-lg border border-slate-200">
            <span className="text-emerald-600 font-bold">✓</span>
            <span>Seamless integration with regional transportation and municipal utilities</span>
          </div>
          <div className="flex items-center space-x-2 p-2 bg-slate-50 rounded-lg border border-slate-200">
            <span className="text-emerald-600 font-bold">✓</span>
            <span>Advanced mechanical, electrical, and plumbing VDC infrastructure</span>
          </div>
          <div className="flex items-center space-x-2 p-2 bg-slate-50 rounded-lg border border-slate-200">
            <span className="text-emerald-600 font-bold">✓</span>
            <span>Energy-efficient building envelope and environmental controls</span>
          </div>
          <div className="flex items-center space-x-2 p-2 bg-slate-50 rounded-lg border border-slate-200">
            <span className="text-emerald-600 font-bold">✓</span>
            <span>High-performance acoustic insulation and interior finishes</span>
          </div>
          <div className="flex items-center space-x-2 p-2 bg-slate-50 rounded-lg border border-slate-200">
            <span className="text-emerald-600 font-bold">✓</span>
            <span>Fully ADA-compliant public accessibility and modern emergency egress</span>
          </div>
        </div>
      </div>

      {/* 8. Project Outcome */}
      <div className="p-5 bg-gradient-to-r from-emerald-900 to-slate-900 text-white rounded-xl shadow-md space-y-2">
        <h3 className="text-base font-bold text-white font-sans">Project Outcome</h3>
        <p className="text-xs text-slate-100 leading-relaxed">
          {project.title} was completed within target timelines and safety parameters while maintaining full compliance with strict municipal and environmental regulations. Today, the facility serves as a benchmark asset for {project.contractor}, demonstrating Clark Construction's technical leadership in complex design-build execution.
        </p>
      </div>
    </div>
  );
}

interface IndiaPartnershipsViewProps {
  setCurrentPage?: (page: string) => void;
}

export default function IndiaPartnershipsView({ setCurrentPage }: IndiaPartnershipsViewProps) {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [lightboxProject, setLightboxProject] = useState<ProjectItem | null>(null);

  const PROJECTS_WITH_SUBCONTRACTOR: ProjectItem[] = PROJECTS_DATA.map(project => ({
    ...project,
    subContractor: "Clark Construction"
  }));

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
              Comprehensive overview of our landmark projects and government collaborations across the Republic of India.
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

      {/* Projects Grid Section */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-mono font-bold text-emerald-700 uppercase tracking-widest block">
              Key Engagements
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-sans tracking-tight">
              Landmark Projects & Programs
            </h2>

            <p className="text-sm text-slate-600 font-sans">
              From smart utilities and airport transit hubs to refinery developments, our construction management and general consulting expertise supports India's core infrastructure.
            </p>
          </div>

          {/* 26 Projects Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS_WITH_SUBCONTRACTOR.map((project, idx) => (
              <div
                key={idx}
                onClick={() => setActiveProject(project)}
                className="bg-white border border-slate-200/90 rounded-2xl p-6 flex flex-col justify-between hover:border-emerald-600/50 hover:-translate-y-1 transition-all duration-300 cursor-pointer shadow-xs hover:shadow-lg group"
              >
                <div>
                  {/* Image with status badge */}
                  <div className="relative aspect-video rounded-xl overflow-hidden mb-5 border border-slate-200/80 bg-slate-100">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    
                    <div className={`absolute top-3 right-3 px-2.5 py-1 rounded text-[10px] font-mono font-bold uppercase tracking-wider ${
                      project.status === 'Completed' || project.status === 'Fully Operational'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-emerald-500 text-white'
                    }`}>
                      {project.status}
                    </div>
                  </div>

                  <span className="text-[11px] font-mono font-bold text-emerald-700 uppercase tracking-wider block mb-1">
                    {project.subtitle}
                  </span>

                  <h3 className="text-lg font-bold text-slate-900 font-sans mb-3 group-hover:text-emerald-700 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-xs text-slate-600 font-sans leading-relaxed line-clamp-3 mb-6">
                    {project.description}
                  </p>
                </div>

                {/* Specifications Box */}
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50 border border-slate-150 rounded-xl text-[11px] font-sans">
                    <div>
                      <span className="block text-[9px] font-mono text-slate-400 uppercase">Budget</span>
                      <span className="text-emerald-700 font-bold">{project.budget}</span>
                    </div>
                    <div>
                      <span className="block text-[9px] font-mono text-slate-400 uppercase">Timeline</span>
                      <span className="text-slate-800 font-semibold">{project.duration}</span>
                    </div>
                    <div>
                      <span className="block text-[9px] font-mono text-slate-400 uppercase">Type</span>
                      <span className="text-slate-800 font-semibold line-clamp-1">{project.type}</span>
                    </div>
                    <div>
                      <span className="block text-[9px] font-mono text-slate-400 uppercase">Contractor</span>
                      <span className="text-slate-800 font-semibold line-clamp-1">{project.contractor}</span>
                    </div>
                    <div className="col-span-2 border-t border-slate-200 pt-2 mt-1">
                      <span className="block text-[9px] font-mono text-slate-400 uppercase">Sub Contractor</span>
                      <span className="text-emerald-800 font-mono font-bold">{project.subContractor}</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-150 flex items-center justify-between text-xs text-slate-500">
                    <div className="flex items-center space-x-1 font-sans">
                      <span className="text-emerald-600 font-bold">📍</span>
                      <span className="line-clamp-1 text-slate-700">{project.location}</span>
                    </div>

                    <span className="text-emerald-600 font-bold font-mono text-xs flex items-center group-hover:text-emerald-700">
                      Details &rarr;
                    </span>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* MoU PDF Document Section */}
      <section id="mou-document" className="py-20 bg-white">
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

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-md space-y-6">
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

      {/* Case Study Details Modal */}
      <Modal
        isOpen={!!activeProject}
        onClose={() => setActiveProject(null)}
        maxWidth="950px"
      >
        {activeProject && (
          <div>
            <ProjectDetailView
              project={activeProject}
              onExpandImage={() => setLightboxProject(activeProject)}
            />
            
            <div className="text-right mt-8 pt-4 border-t border-slate-200">
              <Button onClick={() => setActiveProject(null)} variant="secondary">
                Close Details
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Full-Screen Image Lightbox Modal */}
      {lightboxProject && (
        <ImageLightboxModal
          isOpen={!!lightboxProject}
          onClose={() => setLightboxProject(null)}
          imageSrc={lightboxProject.image}
          title={lightboxProject.title}
          subtitle={lightboxProject.subtitle}
          location={lightboxProject.location}
          capacity={lightboxProject.budget}
          partner={lightboxProject.contractor}
          subcontractor={lightboxProject.subContractor}
          description={lightboxProject.description}
        />
      )}

    </div>
  );
}
