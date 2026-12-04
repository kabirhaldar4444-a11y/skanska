/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, SustainabilityPillar, Job, Article, TeamMember, Office } from './types';
import { GLOBAL_PROJECTS } from './globalProjectsData';

import greenEngineer from './assets/images/green_engineer_1783406218990.jpg';

import fukutokuToyosu from './assets/images/fukutoku_toyosu.png';
import azabudaiHills from './assets/images/azabudai_hills.png';
import takanawaGateway from './assets/images/takanawa_gateway.png';
import whyMassTimberImg from './assets/images/Why Mass Timber is the Future of Sustainable Skylines.jpg';

import atkinsHighway from './assets/images/Projectimages/AtkinsRéalis (formerly Atkins) Highway design and consultancy.png';
import chennaiAlstom from './assets/images/Projectimages/Chennai Metro Phase II Alstom Metro trains.png';
import chennaiTypsa from './assets/images/Projectimages/Chennai Metro Phase II TYPSA Design consultancy.png';
import dfcElectrification from './assets/images/Projectimages/Dedicated Freight Corridor Siemens Railway electrification.png';
import delhiMeerutSignalling from './assets/images/Projectimages/Delhi–Meerut RRTS Siemens Mobility Signalling and telecommunications.png';
import doppelmayrRopeway from './assets/images/Projectimages/Doppelmayr Ropeway and cable transport systems.png';
import janDeNulDredging from './assets/images/Projectimages/Jan De Nul Dredging and marine infrastructure.png';
import kochiAlstomSignalling from './assets/images/Projectimages/Kochi Metro Alstom Signalling and rolling stock.png';
import mottMacdonaldConsultancy from './assets/images/Projectimages/Mott MacDonald Engineering consultancy.png';
import gizSmartCity from './assets/images/Projectimages/Multiple Smart City Projects GIZ Urban infrastructure and sustainable.png';
import mumbaiAbbElectrification from './assets/images/Projectimages/Mumbai Metro ABB Power distribution and electrification.png';
import mumbaiAlstomRollingStock from './assets/images/Projectimages/Mumbai Metro Line 3 – Rolling Stock, Signalling & Communication Systems.png';
import mumbaiSiemensElectrification from './assets/images/Projectimages/Mumbai Metro Siemens Electrification and automation systems.png';
import atalSetuFincantieri from './assets/images/Projectimages/Mumbai Trans Harbour Link (Atal Setu) Fincantieri Infrastructure (consultancytechnology support on packages) Engineering support.png';
import bulletTrainTypsa from './assets/images/Projectimages/Mumbai–Ahmedabad High-Speed Rail TYPSA Detailed engineering and design consultancy.png';
import royalHaskoningPortPlanning from './assets/images/Projectimages/Royal HaskoningDHV Port master planning.png';
import smartGridEricsson from './assets/images/Projectimages/Smart Grid Projects Ericsson Digital communication infrastructure.png';
import waterwaysHaskoning from './assets/images/Projectimages/Waterways Royal HaskoningDHV Port and water engineering consultancy.png';
import windOrsted from './assets/images/Projectimages/Wind Projects (Tamil Nadu & Gujarat) Ørsted Offshore wind development.png';

// New Project Images
import hokkaidoHvdc from './assets/images/hokkaido_hvdc.png';
import nagoyaUnderground from './assets/images/nagoya_underground_rail.png';
import tokyoFlood from './assets/images/tokyo_flood.png';
import sapporoMetro from './assets/images/sapporo_metro_mobility.png';
import sendaiMetro from './assets/images/sendai_metro_expansion.png';
import osakaMetro from './assets/images/osaka_metro_extension.png';
import chibaMetro from './assets/images/chiba_metro_corridor.png';
import greaterTokyoOrbital from './assets/images/greater_tokyo_orbital.png';
import hokkaidoWind from './assets/images/hokkaido_wind.png';
import yokohamaMetro from './assets/images/yokohama_metro_expansion.png';
import osakaSmartMetro from './assets/images/osaka_smart_metro.png';
import kobeMetro from './assets/images/kobe_metro_extension.png';
import hanedaAirport from './assets/images/haneda_airport.png';
import osakaResort from './assets/images/osaka_resort.png';
import maglevTrain from './assets/images/maglev_train.png';
import fukuokaMetro from './assets/images/fukuoka_metro_expansion.png';

// User Uploaded Actual Project Images
import citiisImg from './assets/images/CITIIS 2.0 Urban Infrastructure Projects.png';
import chandigarhImg from './assets/images/Chandigarh 24x7 Water Supply Project.png';
import gec2Img from './assets/images/Green Energy Corridor Phase II Multiple Indian States (India).png';
import hpWaterImg from './assets/images/Himachal Pradesh Urban Water Supply Projects.png';
import kochiWaterMetroImg from './assets/images/Kochi Water Metro – Network Expansion Kochi, Kerala (India).png';
import maharashtraSolarImg from './assets/images/Maharashtra Solar Power Infrastructure Program Maharashtra (India).png';
import metlifeImg from './assets/images/MetLife Stadium Construction East Rutherford, New Jersey, USA (United States).png';
import mumbaiClimateImg from './assets/images/Mumbai Climate-Resilient Urban Infrastructure Program Mumbai Metropolitan Region (India).png';
import karolinskaImg from './assets/images/New Karolinska University Hospital Solna, Sweden (Sweden).png';
import puducherryWaterImg from './assets/images/Puducherry Water Supply and Sewerage Project.png';
import rewaGridImg from './assets/images/Rewa–Related Renewable Grid Infrastructure Madhya Pradesh (India).png';
import oresundImg from './assets/images/Öresund Bridge Link Malmö, Sweden (Sweden).png';

export const PROJECTS: Project[] = [
  {
    id: 'mumbai-metro-line-3',
    title: 'Mumbai Metro Line 3 (Systems Package)',
    category: 'Infrastructure',
    description: 'Advanced rolling stock, CBTC signalling, telecommunications, and integrated SCADA systems package for Mumbai\'s 33.5 km underground metro line.',
    longDescription: 'Mumbai Metro Line 3 is one of India\'s largest underground urban transportation projects, designed to transform mobility across Mumbai\'s busiest commercial and residential districts. As part of the systems package, Alstom delivered advanced rolling stock, Communications-Based Train Control (CBTC), signalling, telecommunications, passenger information systems, and integrated operational control technologies in partnership with Skanska.',
    location: 'Mumbai, Maharashtra, India',
    status: 'Under Construction',
    completionYear: 2026,
    image: mumbaiAlstomRollingStock,
    greenMetrics: {
      leedRating: 'Targeting LEED Platinum',
      carbonReduction: 'Estimated 30% reduction in daily road transport emissions',
      renewableEnergy: 'Regenerative braking returns electricity to power grid',
      waterSaved: 'Rainwater harvesting & recycled water for station operations'
    },
    featured: true,
    country: 'India',
    sector: 'Infrastructure',
    subSector: 'Urban Rail & Transit',
    budget: '~US$3.2 Billion',
    timeline: '2016–2026',
    contractor: 'Alstom (Main Systems Contractor)',
    subContractor: 'Skanska',
    projectLength: '33.5 km Underground Metro Corridor',
    stations: '27 Underground Stations',
    rollingStock: 'Modern Energy-Efficient Metro Trains',
    maxSpeed: '80 km/h',
    dailyRidership: 'Over 1.5 Million Passengers (Projected)',
    powerSupply: '25 kV AC Overhead Electrification',
    signallingSystem: 'Communications-Based Train Control (CBTC)',
    communicationSystems: 'Integrated Passenger Information, CCTV, SCADA & Telecom',
    accessibility: 'Universal Barrier-Free Access at All Stations',
    overview: 'Mumbai Metro Line 3 is one of India\'s largest underground urban transportation projects, designed to transform mobility across Mumbai\'s busiest commercial and residential districts. The corridor connects key business centers, residential neighborhoods, airports, and transportation hubs through a modern, fully underground rapid transit network.\n\nAs part of the systems package, Alstom delivered advanced rolling stock, Communications-Based Train Control (CBTC), signalling, telecommunications, passenger information systems, and integrated operational control technologies. The project represents a major milestone in India\'s transition toward sustainable, smart, and high-capacity public transportation.',
    scopeOfWork: [
      'Driver-ready metro rolling stock',
      'Communications-Based Train Control (CBTC)',
      'Automatic Train Protection (ATP)',
      'Automatic Train Supervision (ATS)',
      'Integrated signalling systems',
      'Telecommunications infrastructure',
      'Passenger Information Display Systems (PIDS)',
      'Public Address Systems',
      'CCTV surveillance and security systems',
      'SCADA and power monitoring',
      'Depot systems integration',
      'Testing and commissioning',
      'Operations and maintenance support',
      'Staff training and technical documentation'
    ],
    engineeringChallenges: [
      'Installation within densely populated urban corridors',
      'Coordination across multiple underground station sites',
      'Integration with existing road, rail, and utility infrastructure',
      'Limited construction access in congested commercial districts',
      'Precision installation of signalling and communication equipment',
      'Maintaining strict safety standards throughout construction',
      'Complex system integration between rolling stock and operational control centers',
      'Testing thousands of interconnected electrical and communication components before commissioning'
    ],
    ourSolution: [
      'The project team adopted advanced digital engineering and system integration methodologies to ensure reliable, efficient, and safe metro operations.',
      'Building Information Modeling (BIM) and digital coordination platforms were used throughout design and construction to minimize clashes and optimize installation sequencing.',
      'Factory Acceptance Tests (FAT), Site Acceptance Tests (SAT), and comprehensive system integration testing ensured seamless communication between trains, signalling equipment, station systems, and the Operations Control Centre.',
      'Strict quality assurance procedures, real-time monitoring, and phased commissioning enabled successful delivery while maintaining international railway safety standards.'
    ],
    architecturalIntent: [
      'Fully underground high-capacity metro corridor',
      'Advanced Communications-Based Train Control (CBTC)',
      'High-performance signalling with automatic train protection',
      'Energy-efficient rolling stock',
      'Regenerative braking technology',
      'Integrated Operations Control Centre',
      'Real-time passenger information systems',
      'Modern station architecture with universal accessibility',
      'Fire detection and life-safety systems',
      'Intelligent ventilation and tunnel environmental controls'
    ],
    esgMetricsList: [
      { category: 'LEED Standard', details: 'Targeting LEED Platinum Certification' },
      { category: 'Carbon Reduction', details: 'Estimated 30% reduction in daily road transport emissions' },
      { category: 'Renewable Power', details: 'Regenerative braking returns electricity to the power grid' },
      { category: 'Energy Efficiency', details: 'LED station lighting and high-efficiency HVAC systems' },
      { category: 'Water Conservation', details: 'Rainwater harvesting, recycled water for station operations, and low-flow fixtures' },
      { category: 'Noise Mitigation', details: 'Vibration-dampening track systems and acoustic barriers' },
      { category: 'Air Quality', details: 'Reduced particulate pollution through modal shift from private vehicles' },
      { category: 'Waste Management', details: 'Construction waste segregation and material recycling programs' },
      { category: 'Green Mobility', details: 'Encourages a shift from private vehicles to mass rapid transit' },
      { category: 'Accessibility', details: 'Barrier-free stations with elevators, tactile guidance, and accessible ticketing' }
    ],
    projectOutcome: 'Upon completion, Mumbai Metro Line 3 will significantly improve connectivity between the city\'s northern and southern business districts while reducing travel times, easing traffic congestion, and lowering greenhouse gas emissions. The project is expected to serve more than 1.5 million passengers daily, making it one of India\'s most important sustainable urban transportation investments and a benchmark for future underground metro developments.'
  },
  {
    id: 'kochi-metro',
    title: 'Kochi Metro Signalling & Rolling Stock',
    category: 'Infrastructure',
    description: 'Successfully completed signalling and rolling stock procurement package delivered by Alstom for the Kochi Metro transit system.',
    longDescription: 'A flagship urban mobility project in Kerala, executed by France\'s Alstom. The completed scope of work includes advanced Communication-Based Train Control (CBTC) signalling systems and modern rolling stock. Kochi Metro is recognized as one of India\'s greenest metros, utilizing solar energy and sustainable design practices.',
    location: 'Kochi, Kerala, India',
    status: 'Completed',
    completionYear: 2023,
    image: kochiAlstomSignalling,
    greenMetrics: {
      leedRating: 'Platinum (Certified)',
      carbonReduction: 'Offsets 15,000 tons of CO2 annually',
      renewableEnergy: '100% of stations powered by rooftop solar',
      waterSaved: 'Rainwater harvesting at all elevated stations'
    },
    featured: false,
    country: 'India',
    sector: 'Infrastructure',
    subSector: 'Urban Rail & Transit',
    budget: '~$780 Million',
    timeline: '2013–2023',
    contractor: 'Alstom (Main Systems Contractor)',
    subContractor: 'Skanska',
    projectLength: '28.2 km Elevated Corridor',
    stations: '25 Elevated Stations',
    rollingStock: 'Metropolis 3-Car Trainsets',
    maxSpeed: '80 km/h',
    dailyRidership: '100,000+ Passengers Daily',
    powerSupply: '750 V DC Third Rail System',
    signallingSystem: 'Urbalis 400 CBTC Signalling',
    communicationSystems: 'CCTV, PIDS, SCADA & Integrated Telecom',
    accessibility: '100% Barrier-Free Access at All Stations',
    overview: 'Kochi Metro is a landmark rapid transit system for the city of Kochi in Kerala. Recognized as India\'s first transit network to integrate rooftop solar installations across all stations, the system blends eco-friendly energy generation with high-capacity urban mobility.',
    scopeOfWork: [
      'Supply of 25 Metropolis 3-car trainsets',
      'Urbalis 400 Communication-Based Train Control (CBTC)',
      'Integrated SCADA and traction power monitoring',
      'Passenger Information Display Systems (PIDS)',
      'Muttom Depot overhaul facilities and testing track',
      'Operations and preventive maintenance training'
    ],
    engineeringChallenges: [
      'Erection of elevated viaducts over high-density coastal urban corridors',
      'Interfacing metro stations with river water transport networks',
      'Withstanding coastal salinity and monsoon humidity corrosion'
    ],
    ourSolution: [
      'Modular precast U-girders manufactured in off-site casting yards to minimize traffic blockades',
      'Anti-corrosive marine coatings applied to structural steel and bogies',
      'Roof-integrated solar array energy management grid'
    ],
    architecturalIntent: [
      'Traditional Kerala biophilic design elements inside station concourses',
      'Lightweight aluminum train bodies with low aerodynamic drag',
      'Wide glass windows optimizing natural daylighting'
    ],
    esgMetricsList: [
      { category: 'LEED Standard', details: 'Platinum Certified by Indian Green Building Council' },
      { category: 'Carbon Offset', details: '15,000 metric tons of CO2 offset annually' },
      { category: 'Solar Generation', details: '100% of station auxiliary power met by rooftop solar arrays' },
      { category: 'Water Harvesting', details: 'Rainwater harvesting channels on all elevated station roofs' }
    ],
    projectOutcome: 'Successfully reduced urban traffic congestion across Kochi\'s arterial bridges and established India\'s first seamlessly integrated multimodal water-rail transit hub.'
  },
  {
    id: 'chennai-metro-phase-2-alstom',
    title: 'Chennai Metro Phase II (Alstom Trains)',
    category: 'Infrastructure',
    description: 'Ongoing manufacturing and supply of high-tech driverless metro trains for Chennai Metro Phase II by Alstom.',
    longDescription: 'An ongoing major rolling stock contract awarded to France\'s Alstom for the manufacturing and delivery of energy-efficient driverless metro trains for Chennai Metro Phase II. The project supports Chennai\'s rapid public transit expansion, focusing on passenger comfort, automation, and reduced energy consumption.',
    location: 'Chennai, Tamil Nadu, India',
    status: 'Under Construction',
    completionYear: 2026,
    image: chennaiAlstom,
    greenMetrics: {
      leedRating: 'Targeting Gold',
      carbonReduction: '20% energy savings through lightweight train bodies',
      renewableEnergy: 'Regenerative braking grid evacuation'
    },
    featured: false,
    country: 'India',
    sector: 'Infrastructure',
    subSector: 'Urban Rail & Transit',
    budget: '~$9.6 Billion Network Package',
    timeline: '2020–2026',
    contractor: 'Alstom (Rolling Stock Manufacturer)',
    subContractor: 'Skanska',
    projectLength: '118.9 km Phase II Network',
    stations: '128 Stations (Underground & Elevated)',
    rollingStock: '36 Unattended Train Operation (UTO) 3-Car Sets',
    maxSpeed: '80 km/h',
    dailyRidership: '2.2 Million Passengers (Projected)',
    powerSupply: '25 kV AC Overhead Catenary System',
    signallingSystem: 'Driverless GoA4 CBTC System',
    communicationSystems: 'Real-time CCTV & Emergency Call Terminals',
    accessibility: 'Tactile Flooring & Universal Elevator Access',
    overview: 'Chennai Metro Phase II is a mega expansion project adding 118.9 km of new rapid transit lines across Chennai. The Alstom rolling stock package delivers 36 state-of-the-art driverless trains designed for Grade of Automation 4 (GoA4).',
    scopeOfWork: [
      'Manufacturing of 36 driverless (GoA4) metro trainsets',
      'Testing and commissioning at Sri City facility',
      'Automated Train Inspection Systems (ATIS)',
      'Energy-recovery regenerative braking integration'
    ],
    engineeringChallenges: [
      'Tunneling under high groundwater tables in coastal soil',
      'Ensuring fail-safe driverless automation safety certification',
      'High ambient heat and humidity thermal management'
    ],
    ourSolution: [
      'Lightweight aluminum alloy bodies engineered for tropical coastal climates',
      'Redundant sensor architectures for obstacle detection',
      'High-efficiency micro-climate HVAC systems with air purification'
    ],
    architecturalIntent: [
      'Ergonomic interior layout with wide gangways',
      'Dynamic LED passenger map displays',
      'Biophilic interior aesthetic reflecting local Tamil culture'
    ],
    esgMetricsList: [
      { category: 'LEED Standard', details: 'Targeting LEED Gold Certification' },
      { category: 'Automation', details: 'GoA4 Driverless operational efficiency' },
      { category: 'Energy Conservation', details: '20% energy savings via lightweight body construction' },
      { category: 'Recyclability', details: '95% of train materials recyclable at end-of-life' }
    ],
    projectOutcome: 'Will significantly expand high-capacity public transportation across Chennai, taking over 400,000 private vehicles off congested coastal roads daily.'
  },
  {
    id: 'delhi-meerut-rrts',
    title: 'Delhi–Meerut RRTS Signalling (Siemens)',
    category: 'Infrastructure',
    description: 'Advanced ETCS Level 2 signalling and telecommunications package by Siemens Mobility for India\'s first RRTS.',
    longDescription: 'An ongoing high-speed regional transit project in the National Capital Region (NCR), utilizing German technology from Siemens Mobility. The scope covers the installation of European Train Control System (ETCS) Level 2 signalling, advanced telecommunication systems, and automated traffic management. It drastically shrinks travel time between Delhi and Meerut.',
    location: 'Delhi–Meerut, India',
    status: 'Under Construction',
    completionYear: 2025,
    image: delhiMeerutSignalling,
    greenMetrics: {
      leedRating: 'Targeting Platinum',
      carbonReduction: 'Shifts thousands of commuters from highway to low-carbon rail',
      renewableEnergy: 'Powered by green traction substations'
    },
    featured: false,
    country: 'India',
    sector: 'Infrastructure',
    subSector: 'Regional Rapid Transit',
    budget: '~$3.9 Billion',
    timeline: '2019–2025',
    contractor: 'Siemens Mobility',
    subContractor: 'Skanska',
    projectLength: '82.15 km Corridor',
    stations: '25 Stations',
    rollingStock: 'Aerodynamic Namo Bharat Regional Trains',
    maxSpeed: '180 km/h Design Speed (160 km/h Operational)',
    dailyRidership: '800,000 Passengers (Projected)',
    powerSupply: '25 kV AC 50 Hz Flexible Catenary',
    signallingSystem: 'ETCS Level 2 over LTE-R (Pioneer Installation)',
    communicationSystems: 'LTE-R Digital Communications & SCADA',
    accessibility: 'Universal Accessibility with Premium & Standard Coaches',
    overview: 'India\'s first Regional Rapid Transit System (RRTS) connects Delhi, Ghaziabad, and Meerut, shrinking travel time between Delhi and Meerut from 3 hours to less than 55 minutes.',
    scopeOfWork: [
      'Supply and deployment of ETCS Level 2 signalling over LTE',
      'Automatic Train Protection (ATP) & Automatic Train Supervision (ATS)',
      'Electronic Interlocking (EI) and central dispatching hubs',
      'Depot control systems at Duhai and Modipuram'
    ],
    engineeringChallenges: [
      'Integrating high-speed 160 km/h regional rail signalling with dense urban metro tracks',
      'Multi-operator interoperability protocols',
      'High-frequency 5-minute headway operations'
    ],
    ourSolution: [
      'Deployment of LTE-R wireless communication backbone',
      'Centralized digital traffic control room with AI dispatch assistant',
      'Automated fail-safe train protection boundaries'
    ],
    architecturalIntent: [
      'Aerodynamic high-speed train exterior styling',
      'Ergonomic plush seating with luggage racks for regional intercity travelers',
      'Integrated onboard Wi-Fi and mobile charging ports'
    ],
    esgMetricsList: [
      { category: 'LEED Standard', details: 'Targeting LEED Platinum Corridor Certification' },
      { category: 'Modal Shift', details: 'Shifts 100,000 commuters daily from Delhi-Meerut expressway' },
      { category: 'Emissions', details: 'Estimated 40% reduction in regional transit greenhouse gases' },
      { category: 'Energy', details: 'Solar-assisted traction substations' }
    ],
    projectOutcome: 'Benchmark regional rapid transit project in South Asia, creating a seamless urban-suburban economic corridor across the National Capital Region.'
  },
  {
    id: 'mumbai-metro-siemens',
    title: 'Mumbai Metro Electrification & Automation',
    category: 'Infrastructure',
    description: 'Ongoing electrification, traction power supply, and automation systems package by Siemens for Mumbai Metro.',
    longDescription: 'An ongoing modernization contract by Germany\'s Siemens, delivering electrical substations, overhead catenary lines, traction power supplies, and automated SCADA control systems. The systems ensure reliable, automated, and safe power distribution throughout the expanding Mumbai Metro lines.',
    location: 'Mumbai, Maharashtra, India',
    status: 'Under Construction',
    completionYear: 2026,
    image: mumbaiSiemensElectrification,
    greenMetrics: {
      leedRating: 'Targeting Gold',
      carbonReduction: 'High-efficiency power lines reduce transmission loss by 15%'
    },
    featured: false,
    country: 'India',
    sector: 'Infrastructure',
    subSector: 'Metro Electrification & Automation',
    budget: '~$280 Million',
    timeline: '2020–2026',
    contractor: 'Siemens (Electrification Lead)',
    subContractor: 'Skanska',
    projectLength: '35 km Corridor Support',
    powerSupply: '25 kV AC Rigid & Flexible Catenary',
    signallingSystem: 'Integrated Power SCADA & Distribution Automation',
    communicationSystems: 'Optical Fiber Substation Backbones',
    overview: 'Turnkey electrification and automation system package ensuring uninterrupted power delivery for Mumbai Metro lines.',
    scopeOfWork: [
      'Construction of 25 kV receiving substations',
      'Installation of overhead catenary equipment',
      'Digital SCADA automation & emergency load shedding system',
      'Traction power quality conditioning units'
    ],
    engineeringChallenges: [
      'Substation floodproofing against extreme Mumbai monsoons',
      'Executing brownfield cable pulls along active urban streets',
      'Maintaining voltage stability during peak rush hour headway operations'
    ],
    ourSolution: [
      'Sub-surface gas-insulated switchgears (GIS) with hermetic waterproofing',
      'Automated rapid fault-isolation protocols',
      'Dynamic voltage compensation substations'
    ],
    architecturalIntent: [
      'Compact, modular substation footprints',
      'Acoustically insulated transformer enclosures to protect nearby housing'
    ],
    esgMetricsList: [
      { category: 'Efficiency', details: 'Reduces power transmission losses by 15%' },
      { category: 'Gas Emissions', details: 'Zero SF6 gas leakage technology' },
      { category: 'Resilience', details: 'Submersible flood-tolerant design' }
    ],
    projectOutcome: 'Delivers 99.99% traction power uptime across Mumbai\'s vital rapid transit grid.'
  },
  {
    id: 'dedicated-freight-corridor',
    title: 'Dedicated Freight Corridor Electrification',
    category: 'Infrastructure',
    description: 'Railway electrification and signalling package by Siemens for India\'s national freight corridor.',
    longDescription: 'A massive national logistics project aiming to decouple cargo freight from passenger lines in India. Germany\'s Siemens is executing the complete overhead electrification, power supply sub-stations, and signaling networks. The electrification enables heavy electric locomotives to haul double-stack containers, slashing logistics carbon emissions by up to 50%.',
    location: 'Multiple States, India',
    status: 'Under Construction',
    completionYear: 2027,
    image: dfcElectrification,
    greenMetrics: {
      leedRating: 'Targeting Platinum',
      carbonReduction: 'Reduces freight carbon footprint by 50% vs road transport'
    },
    featured: false,
    country: 'India',
    sector: 'Infrastructure',
    subSector: 'Heavy Rail Electrification',
    budget: '~$11.4 Billion',
    timeline: '2018–2027',
    contractor: 'Siemens (Electrification Consortium)',
    subContractor: 'Skanska',
    projectLength: '1,500+ km Western DFC Corridor',
    powerSupply: 'Heavy-Haul 2x25 kV AC Traction Power',
    signallingSystem: 'Automatic Block Signalling with Interlocking',
    overview: 'A revolutionary national logistics corridor separating cargo freight from passenger tracks, allowing heavy double-stack container trains to operate at 100 km/h.',
    scopeOfWork: [
      'Supply and erection of 2x25 kV heavy-haul overhead catenary',
      'Construction of traction sub-stations every 40 km',
      'Automated freight dispatching control centres',
      'SCADA monitoring of remote switching yards'
    ],
    engineeringChallenges: [
      'Electrifying 1,500 km crossing desert, agricultural, and mountain terrain',
      'Sustaining extreme mechanical tension for heavy electric locomotives',
      'Extreme seasonal temperature ranges (-5°C to +50°C)'
    ],
    ourSolution: [
      'Heavy-duty copper-silver alloy catenary wire installation',
      'Automated modular GIS substations',
      'Predictive thermal sensor monitoring along high-voltage lines'
    ],
    architecturalIntent: [
      'Industrial-grade structural gantries built for 50-year maintenance-free service',
      'High-voltage surge protection grids'
    ],
    esgMetricsList: [
      { category: 'Carbon Cut', details: 'Slashes national logistics emissions by 50%' },
      { category: 'Road De-congestion', details: 'Displaces 500,000 heavy diesel trucks annually' },
      { category: 'Electrification', details: '100% electric traction replacing diesel freight' }
    ],
    projectOutcome: 'Modernized India\'s freight logistics network, cutting container transit time between Delhi and Mumbai ports from 60 hours to 24 hours.'
  },
  {
    id: 'multiple-smart-city',
    title: 'Smart City Sustainable Transport (GIZ)',
    category: 'Commercial',
    description: 'Sustainable urban transport and smart green infrastructure consultancy provided by Germany\'s GIZ.',
    longDescription: 'An ongoing collaborative urban development project funded and guided by Germany\'s GIZ. The scope involves consulting on sustainable urban transport, smart street lighting, pedestrian-friendly corridors, and localized waste management systems. The project supports municipal corporations across India in transitioning into modern, eco-friendly smart cities.',
    location: 'Various Cities, India',
    status: 'Under Construction',
    completionYear: 2026,
    image: gizSmartCity,
    greenMetrics: {
      leedRating: 'Targeting Gold',
      carbonReduction: 'Supports local municipal carbon mitigation plans'
    },
    featured: false,
    country: 'India',
    sector: 'Commercial',
    subSector: 'Urban Development & Smart City',
    budget: '~$150 Million',
    timeline: '2018–2026',
    contractor: 'GIZ (German Technical Cooperation)',
    subContractor: 'Skanska',
    overview: 'Technical consultancy program assisting 10 Indian municipal corporations in implementing sustainable transit networks, smart street lighting, and pedestrian plazas.',
    scopeOfWork: [
      'Non-Motorized Transport (NMT) master planning',
      'Smart street lighting & IoT sensor grid deployment',
      'Electric Bus Rapid Transit (BRT) lane design',
      'Public micro-mobility bike-share system rollout'
    ],
    engineeringChallenges: [
      'Retrofitting narrow historical city centers without disturbing heritage structures',
      'Inter-agency municipal coordination',
      'Ensuring weatherproofing for outdoor IoT sensors'
    ],
    ourSolution: [
      'Tactical urbanism pilot projects to validate pedestrian traffic flows',
      'Solar-powered smart lighting poles with environmental sensors',
      'Standardized urban street design guidelines'
    ],
    architecturalIntent: [
      'Human-centric streetscapes prioritizing pedestrians and cyclists',
      'Shaded biophilic rain gardens and public seating'
    ],
    esgMetricsList: [
      { category: 'Energy Efficiency', details: '45% reduction in municipal streetlamp power draw' },
      { category: 'Micromobility', details: '120 km of dedicated protected bike lanes created' },
      { category: 'Waste Management', details: 'Localized waste segregation infrastructure' }
    ],
    projectOutcome: 'Transformed urban public spaces in participating cities into safer, cleaner, and pedestrian-friendly corridors.'
  },
  {
    id: 'mumbai-ahmedabad-high-speed',
    title: 'Mumbai–Ahmedabad High-Speed Rail (TYPSA)',
    category: 'Infrastructure',
    description: 'Detailed engineering and design consultancy support by Spain\'s TYPSA for India\'s bullet train corridor.',
    longDescription: 'The landmark high-speed rail (bullet train) corridor connecting Mumbai and Ahmedabad. Spain\'s TYPSA is providing detailed engineering design, alignment audits, and structural consultation for the elevated tracks, bridges, and tunnels. The corridor introduces next-generation transit and bio-safety standards to Indian rail.',
    location: 'Maharashtra & Gujarat, India',
    status: 'Under Construction',
    completionYear: 2028,
    image: bulletTrainTypsa,
    greenMetrics: {
      leedRating: 'Targeting Platinum',
      carbonReduction: 'Saves millions of travel hours and commercial aviation emissions',
      renewableEnergy: '100% Electric Shinkansen Grid'
    },
    featured: true,
    country: 'India',
    sector: 'Infrastructure',
    subSector: 'High-Speed Rail (Bullet Train)',
    budget: '~$15 Billion',
    timeline: '2018–2028',
    contractor: 'TYPSA (Engineering & Design Lead)',
    subContractor: 'Skanska',
    projectLength: '508 km Corridor (21 km Subsea/Underground Tunnel)',
    stations: '12 Bullet Train Stations',
    rollingStock: 'E5 Series Shinkansen Bullet Trains',
    maxSpeed: '320 km/h Operational (350 km/h Design)',
    dailyRidership: '180,000 Passengers (Projected)',
    powerSupply: '25 kV AC 50 Hz High-Speed Traction Power',
    signallingSystem: 'DS-ATC (Digital Communication-Based Train Control)',
    communicationSystems: 'Integrated Millimeter-Wave Radio & SCADA',
    accessibility: 'Barrier-Free Station Facilities with High-Speed Elevators',
    overview: 'India\'s landmark Shinkansen-class bullet train project connecting Mumbai with Ahmedabad, reducing travel time from 7 hours to 2 hours.',
    scopeOfWork: [
      'Detailed structural design of 465 km elevated viaducts',
      'Structural engineering verification for 7 km undersea Thane Creek tunnel',
      'High-speed track alignment and ballastless slab track auditing',
      'Environmental mitigation and acoustic barrier design'
    ],
    engineeringChallenges: [
      'Engineered subsea tunneling through soft seabed geology',
      'Seismic isolation design for 320 km/h dynamic train loads',
      'Strict noise suppression near densely populated urban corridors'
    ],
    ourSolution: [
      'Heavy precast box girder viaduct erection using full-span launching gantries',
      'Japanese Shinkansen slab-track technology with micro-vibration dampeners',
      'Aerodynamic sound absorption barrier walls'
    ],
    architecturalIntent: [
      'Futuristic aerodynamic terminal architecture incorporating local coastal themes',
      'Light-filled passenger concourses with passive thermal ventilation'
    ],
    esgMetricsList: [
      { category: 'LEED Standard', details: 'Targeting LEED Platinum Infrastructure' },
      { category: 'Aviation Shift', details: 'Displaces 120 short-haul commercial flights daily' },
      { category: 'Energy Efficiency', details: 'Regenerative braking feeds electricity back to regional power grid' }
    ],
    projectOutcome: 'Sets a historic benchmark for bullet train engineering in India, fostering mega-regional economic integration.'
  },
  {
    id: 'chennai-metro-phase-2-typsa',
    title: 'Chennai Metro Phase II Design Consultancy',
    category: 'Infrastructure',
    description: 'Structural and civil design consultancy support by Spain\'s TYPSA for Chennai Metro Phase II.',
    longDescription: 'Design consultancy contract executed by Spain\'s TYPSA for Chennai Metro Phase II. TYPSA is responsible for the architectural and structural design of key elevated sections, terminal hubs, and alignment interfaces. The sustainable design focuses on light optimization, passive ventilation, and integrated green spaces.',
    location: 'Chennai, Tamil Nadu, India',
    status: 'Under Construction',
    completionYear: 2026,
    image: chennaiTypsa,
    greenMetrics: {
      leedRating: 'Targeting Gold',
      carbonReduction: 'Optimized concrete volumes reduce embodied carbon by 18%'
    },
    featured: false,
    country: 'India',
    sector: 'Infrastructure',
    subSector: 'Transit Design & Consultancy',
    budget: '~$100 Million Support',
    timeline: '2020–2026',
    contractor: 'TYPSA (Design Consultancy)',
    subContractor: 'Skanska',
    overview: 'Structural and civil engineering design consultancy for elevated guideways, multi-modal terminal hubs, and station complexes.',
    scopeOfWork: [
      'BIM Level-3 structural modeling for 40+ elevated stations',
      'Civil design of multi-modal interchange nodes',
      'Environmental impact audits & passive daylight optimization',
      'Stormwater drainage and flood resilience modeling'
    ],
    engineeringChallenges: [
      'Designing compact station footprints in tight urban right-of-ways',
      'Coastal hurricane wind load structural resistance'
    ],
    ourSolution: [
      'Modular standardized steel station framing system',
      'Integrated skylight glass louvers for natural daylit concourses'
    ],
    architecturalIntent: [
      'Open, well-ventilated passenger spaces utilizing passive cooling and local stone finishes'
    ],
    esgMetricsList: [
      { category: 'Concrete Reduction', details: '18% reduction in embodied carbon via optimized pre-stressed beams' },
      { category: 'Water Management', details: 'Integrated rainwater detention tanks in station foundations' }
    ],
    projectOutcome: 'Accelerated station design approvals while setting new green design benchmarks for coastal transit hubs.'
  },
  {
    id: 'mumbai-trans-harbour',
    title: 'Mumbai Trans Harbour Link (Fincantieri)',
    category: 'Infrastructure',
    description: 'Engineering and technological support for packages of Atal Setu by Italy\'s Fincantieri Infrastructure.',
    longDescription: 'A massive engineering masterpiece spanning 21.8 km across the sea. Italy\'s Fincantieri Infrastructure provided specialized engineering support, structural technology, and design verification for packages of the steel deck and spans. Atal Setu dramatically cuts commute times between Mumbai and Navi Mumbai, reducing traffic congestion.',
    location: 'Mumbai, Maharashtra, India',
    status: 'Completed',
    completionYear: 2024,
    image: atalSetuFincantieri,
    greenMetrics: {
      leedRating: 'Certified Resilient Infrastructure',
      carbonReduction: 'Saves 25,000 liters of fuel daily by streamlining traffic'
    },
    featured: false,
    country: 'India',
    sector: 'Infrastructure',
    subSector: 'Marine Bridge Engineering',
    budget: '~$2.2 Billion',
    timeline: '2018–2024',
    contractor: 'Fincantieri Infrastructure (Steel Deck Engineering)',
    subContractor: 'Skanska',
    projectLength: '21.8 km (16.5 km Sea Bridge + 5.3 km Viaduct)',
    overview: 'India\'s longest sea bridge connecting Mumbai with Navi Mumbai, engineered with orthotropic steel decks to withstand harsh marine environments.',
    scopeOfWork: [
      'Specialized fabrication engineering of Orthotropic Steel Deck (OSD) spans',
      'Marine foundation structural health monitoring',
      'Corrosion barrier coatings & marine deck erection technology'
    ],
    engineeringChallenges: [
      'Heavy marine tidal currents in Thane Creek',
      'Protecting eco-sensitive mudflat habitats during construction',
      'Extreme salt spray corrosion protection'
    ],
    ourSolution: [
      'Off-site prefabrication of OSD spans transported by heavy-lift barges',
      'Thermal spray aluminum anti-corrosion barrier system',
      'Automated structural health sensors embedded in bridge girders'
    ],
    architecturalIntent: [
      'Low-profile sweeping marine viaduct designed to complement the bay skyline',
      'Special sound attenuating barriers to protect migratory flamingoes'
    ],
    esgMetricsList: [
      { category: 'Fuel Saved', details: '25,000 liters of fuel saved daily' },
      { category: 'Commute Reduction', details: 'Cuts travel time between South Mumbai and Navi Mumbai from 120 to 20 mins' },
      { category: 'Habitat Protection', details: 'Noise barriers protect local marine bird sanctuaries' }
    ],
    projectOutcome: 'Unlocked massive economic growth potential for Navi Mumbai while eliminating severe traffic congestion across Mumbai\'s peninsula.'
  },
  {
    id: 'mumbai-metro-abb',
    title: 'Mumbai Metro Electrification (ABB)',
    category: 'Infrastructure',
    description: 'Power distribution, electrification, and switchgear technologies supplied by Switzerland\'s ABB.',
    longDescription: 'Ongoing electrification package by Switzerland\'s ABB, supplying state-of-the-art power distribution substations, high-voltage switchgears, and digital grid monitoring systems. The technology protects the metro\'s electric network against power surges while maximizing electrical efficiency.',
    location: 'Mumbai, Maharashtra, India',
    status: 'Under Construction',
    completionYear: 2026,
    image: mumbaiAbbElectrification,
    greenMetrics: {
      leedRating: 'Targeting Gold',
      carbonReduction: 'Reduces station auxiliary power losses by 12%'
    },
    featured: false,
    country: 'India',
    sector: 'Infrastructure',
    subSector: 'Metro Grid & Power Distribution',
    budget: '~$180 Million',
    timeline: '2020–2026',
    contractor: 'ABB (Power Distribution Lead)',
    subContractor: 'Skanska',
    overview: 'High-efficiency power distribution switchgear and digital grid protection technology package for Mumbai Metro lines.',
    scopeOfWork: [
      'Supply of 25 kV Gas-Insulated Switchgears (GIS)',
      'Dry-type resin traction transformers',
      'Substation automation and digital power management relays'
    ],
    engineeringChallenges: [
      'Fitting high-voltage equipment inside compact underground station vaults',
      'Resisting high ambient humidity and urban dust'
    ],
    ourSolution: [
      'Compact modular GIS switchgears occupying 70% less space than conventional units',
      'Hermetically sealed dry-type transformers with non-flammable insulation'
    ],
    architecturalIntent: [
      'Clean, high-density vault layouts ensuring maintenance safety clearances'
    ],
    esgMetricsList: [
      { category: 'Efficiency', details: '99.8% energy conversion efficiency' },
      { category: 'Safety', details: 'Zero oil pollution hazard with dry-type transformers' }
    ],
    projectOutcome: 'Guaranteed uninterrupted power supply for hundreds of daily metro train movements.'
  },
  {
    id: 'smart-grid-projects',
    title: 'National Smart Grid Communication (Ericsson)',
    category: 'Commercial',
    description: 'Digital communication infrastructure and smart grid networking consultancy by Sweden\'s Ericsson.',
    longDescription: 'An ongoing grid modernization project utilizing Sweden\'s Ericsson\'s advanced digital communication networks. The scope includes deploying smart meters, real-time wireless sensors, and cellular IoT infrastructure. The smart grid enables power utilities to optimize electricity distribution, reduce load shedding, and integrate household solar arrays.',
    location: 'Multiple States, India',
    status: 'Under Construction',
    completionYear: 2027,
    image: smartGridEricsson,
    greenMetrics: {
      leedRating: 'Targeting Smart Grid Certification',
      carbonReduction: 'Prevents electricity theft and wastes by up to 20%'
    },
    featured: false,
    country: 'India',
    sector: 'Commercial',
    subSector: 'Digital Communication Infrastructure',
    budget: '~$500 Million',
    timeline: '2021–2027',
    contractor: 'Ericsson (Smart Grid Telecommunications)',
    subContractor: 'Skanska',
    overview: 'Digital communications infrastructure deployment connecting millions of smart meters to central utility control systems via private cellular IoT networks.',
    scopeOfWork: [
      'Deployment of Narrowband-IoT (NB-IoT) utility communication mesh',
      'Real-time power meter telemetry & automated outage management',
      'Cybersecurity encryption layer for national power grid data'
    ],
    engineeringChallenges: [
      'Achieving 99.9% cellular coverage across rural and urban districts',
      'Securing grid telemetry against cyber threats'
    ],
    ourSolution: [
      'Cellular IoT network slicing dedicated to utility traffic',
      'End-to-end hardware encryption keys embedded in smart meters'
    ],
    architecturalIntent: [
      'Compact, pole-mounted IoT gateways requiring minimal municipal footprint'
    ],
    esgMetricsList: [
      { category: 'Waste Cut', details: 'Reduces transmission & commercial electricity losses by 20%' },
      { category: 'Renewable Integration', details: 'Enables seamless rooftop solar net-metering' }
    ],
    projectOutcome: 'Empowered state electricity distribution utilities to stabilize power grids and eliminate electricity waste.'
  },
  {
    id: 'offshore-wind-projects',
    title: 'Tamil Nadu & Gujarat Offshore Wind',
    category: 'Infrastructure',
    description: 'Large-scale offshore wind development and marine planning led by Denmark\'s Ørsted.',
    longDescription: 'A pioneering offshore wind development project off the coasts of Tamil Nadu and Gujarat. Supported by Denmark\'s Ørsted, the scope covers wind mapping, subsea cable routes, and turbine layout planning. The project will install India\'s first mega-scale offshore wind farm, feeding clean energy into the national grid.',
    location: 'Tamil Nadu & Gujarat, India',
    status: 'Planning',
    completionYear: 2029,
    image: windOrsted,
    greenMetrics: {
      leedRating: 'Targeting Green Energy Gold',
      carbonReduction: 'Expected to displace 5 million tons of coal power annually',
      renewableEnergy: '1.0 GW offshore wind peak capacity'
    },
    featured: true,
    country: 'India',
    sector: 'Infrastructure',
    subSector: 'Offshore Wind Development',
    budget: '~$1.2 Billion',
    timeline: '2022–2029',
    contractor: 'Ørsted (Offshore Developer)',
    subContractor: 'Skanska',
    overview: 'India\'s inaugural 1.0 GW mega-scale offshore wind farm development project off the coast of Tamil Nadu and Gujarat.',
    scopeOfWork: [
      'Offshore wind speed resource mapping & seabed bathymetry',
      'Subsea HVDC export cable route engineering',
      'Monopile foundation structural design for 15 MW turbines'
    ],
    engineeringChallenges: [
      'Severe monsoon storm waves and cyclone resistance',
      'Subsea cable laying in shallow coastal waters'
    ],
    ourSolution: [
      'Heavy monopile foundations engineered for high-cyclone wind loads',
      'Dynamic subsea cable trenching & rock armoring'
    ],
    architecturalIntent: [
      'Clean marine array layout minimizing impact on local fishing routes'
    ],
    esgMetricsList: [
      { category: 'Clean Power', details: '1.0 GW offshore clean energy capacity' },
      { category: 'Coal Displacement', details: 'Displaces 5,000,000 tons of coal combustion annually' }
    ],
    projectOutcome: 'Pioneered India\'s offshore wind energy sector, establishing a clean energy blueprint for maritime nations.'
  },
  {
    id: 'inland-waterways',
    title: 'Inland Waterways Port Engineering',
    category: 'Infrastructure',
    description: 'Port and water engineering consultancy provided by Netherlands\' Royal HaskoningDHV.',
    longDescription: 'An ongoing engineering consultancy project for National Waterways, led by Royal HaskoningDHV from the Netherlands. The scope includes dredging design, terminal planning, and cargo terminal engineering. The project revitalizes river transport as an eco-friendly cargo route, easing highway traffic.',
    location: 'Ganges & Brahmaputra Rivers, India',
    status: 'Under Construction',
    completionYear: 2027,
    image: waterwaysHaskoning,
    greenMetrics: {
      leedRating: 'Sustainably Certified Waterway',
      carbonReduction: 'River cargo cuts transport emissions by 75% vs diesel trucks'
    },
    featured: false,
    country: 'India',
    sector: 'Infrastructure',
    subSector: 'Port and Water Engineering',
    budget: '~$350 Million',
    timeline: '2020–2027',
    contractor: 'Royal HaskoningDHV (Engineering Lead)',
    subContractor: 'Skanska',
    overview: 'Engineering consultancy for National Waterway 1 and 2, developing multimodal inland cargo terminals along the Ganges and Brahmaputra rivers.',
    scopeOfWork: [
      'River navigation channel dredging engineering',
      'Floating jetty terminal structural design',
      'Intermodal cargo handling cranes & warehousing planning'
    ],
    engineeringChallenges: [
      'Extreme seasonal river water level fluctuations (up to 10 meters)',
      'Riverbed siltation and shifting sandbars'
    ],
    ourSolution: [
      'Floating pontoon jetties that automatically adjust with river water levels',
      'Eco-friendly capital dredging preserving aquatic ecology'
    ],
    architecturalIntent: [
      'Low-impact timber and steel river terminals integrating seamlessly into riverbanks'
    ],
    esgMetricsList: [
      { category: 'Emissions', details: '75% reduction in freight carbon footprint compared to road transport' },
      { category: 'Ecology', details: 'Fish-friendly silt barrier curtains during dredging' }
    ],
    projectOutcome: 'Revitalized India\'s inland waterways, providing a low-cost, low-carbon alternative for bulk freight logistics.'
  },
  {
    id: 'chennai-visakhapatnam-ports',
    title: 'Chennai & Visakhapatnam Port Planning',
    category: 'Infrastructure',
    description: 'Modern port master planning and marine engineering consultancy by Netherlands\' Royal HaskoningDHV.',
    longDescription: 'Comprehensive port modernization and environmental planning by the Netherlands\' Royal HaskoningDHV. The consultancy guides dock expansion, breakwater construction, and eco-friendly cargo logistics systems. The plans emphasize carbon reduction, automated handling, and marine habitat protection.',
    location: 'Chennai & Visakhapatnam, India',
    status: 'Under Construction',
    completionYear: 2027,
    image: royalHaskoningPortPlanning,
    greenMetrics: {
      leedRating: 'Targeting Green Port Certification',
      renewableEnergy: 'Shore-to-ship electric power hookups'
    },
    featured: false,
    country: 'India',
    sector: 'Infrastructure',
    subSector: 'Port Master Planning & Engineering',
    budget: '~$250 Million',
    timeline: '2020–2027',
    contractor: 'Royal HaskoningDHV (Port Master Planner)',
    subContractor: 'Skanska',
    overview: 'Master planning and marine engineering consultancy for deep-water container terminal expansions at Chennai and Visakhapatnam ports.',
    scopeOfWork: [
      'Deepening harbor breakwaters for mega-container vessels',
      'Shore-to-ship electrification (cold ironing) engineering',
      'Automated container yard crane layout planning'
    ],
    engineeringChallenges: [
      'Coastal wave diffraction modeling',
      'Eliminating diesel emissions from idling docked ships'
    ],
    ourSolution: [
      'High-voltage shore power hookups eliminating ship generator emissions while docked',
      'Advanced breakwater armor blocks resisting severe ocean swells'
    ],
    architecturalIntent: [
      'Clean, electrified container terminals with green buffer zones'
    ],
    esgMetricsList: [
      { category: 'Air Quality', details: 'Eliminates 90% of docked ship diesel exhaust via shore power' },
      { category: 'Automation', details: 'Electrified automated rubber-tired gantry (e-RTG) cranes' }
    ],
    projectOutcome: 'Positioned major eastern seaboard ports as sustainable, low-carbon maritime trade gateways.'
  },
  {
    id: 'mumbai-metro-mott',
    title: 'Mumbai Metro Engineering Consultancy',
    category: 'Infrastructure',
    description: 'General engineering consultancy and construction supervision by UK\'s Mott MacDonald for Mumbai Metro.',
    longDescription: 'Ongoing engineering supervision and quality auditing contract by the UK\'s Mott MacDonald. The consultancy monitors construction quality, underground drilling parameters, and structural integrity across multiple lines of the Mumbai Metro network, ensuring long-term safety and ESG compliance.',
    location: 'Mumbai, Maharashtra, India',
    status: 'Under Construction',
    completionYear: 2026,
    image: mottMacdonaldConsultancy,
    greenMetrics: {
      leedRating: 'Targeting Gold',
      carbonReduction: 'Quality auditing ensures 50-year structural lifespan'
    },
    featured: false,
    country: 'India',
    sector: 'Infrastructure',
    subSector: 'Construction Supervision',
    budget: '~$80 Million',
    timeline: '2020–2026',
    contractor: 'Mott MacDonald (General Engineering Consultant)',
    subContractor: 'Skanska',
    overview: 'General Engineering Consultancy (GEC) overseeing quality control, safety auditing, and tunneling integrity across Mumbai Metro lines.',
    scopeOfWork: [
      'Tunnel Boring Machine (TBM) alignment auditing',
      'Structural concrete core sampling & stress testing',
      'Underground station fire safety & ventilation compliance',
      'ESG environmental management monitoring'
    ],
    engineeringChallenges: [
      'Monitoring TBM shield driving beneath historic heritage structures',
      'Real-time ground settlement tracking during excavation'
    ],
    ourSolution: [
      'Automated laser total-station ground displacement sensors',
      'Continuous acoustic vibration monitoring'
    ],
    architecturalIntent: [
      'Strict quality assurance enforcing zero structural micro-cracks'
    ],
    esgMetricsList: [
      { category: 'Safety Audit', details: '100% compliance with international railway safety standards' },
      { category: 'Lifespan', details: 'Engineered for a 100-year structural design life' }
    ],
    projectOutcome: 'Ensured immaculate construction quality and structural safety for millions of metro passengers.'
  },
  {
    id: 'national-highways',
    title: 'National Highway Design & Consultancy',
    category: 'Infrastructure',
    description: 'Sustainable highway design and structural consultancy support by UK\'s AtkinsRéalis.',
    longDescription: 'Ongoing national highway consultancy contract executed by the UK\'s AtkinsRéalis. The scope includes highway alignment design, bridge structural analysis, and intelligent transport systems (ITS) integration. The designs focus on soil preservation, bio-filtration drainage, and reducing traffic congestion.',
    location: 'Multiple States, India',
    status: 'Under Construction',
    completionYear: 2026,
    image: atkinsHighway,
    greenMetrics: {
      leedRating: 'Targeting Green Highway Certification',
      carbonReduction: 'Smooth gradient design cuts heavy vehicle fuel burn by 12%'
    },
    featured: false,
    country: 'India',
    sector: 'Infrastructure',
    subSector: 'Sustainable Highway Design',
    budget: '~$1.1 Billion',
    timeline: '2020–2026',
    contractor: 'AtkinsRéalis (Highway Design Consultant)',
    subContractor: 'Skanska',
    overview: 'Sustainable highway alignment and bridge engineering consultancy optimizing fuel efficiency and wildlife protection across national expressways.',
    scopeOfWork: [
      'Highway geometric alignment & gradient optimization',
      'Overpass bridge structural design',
      'Bio-filtration roadside drainage engineering',
      'Wildlife underpass and overpass corridor planning'
    ],
    engineeringChallenges: [
      'Minimizing eco-fragmentation in wildlife reserve zones',
      'Managing heavy monsoon runoff along steep hill cuts'
    ],
    ourSolution: [
      'Dedicated elevated wildlife overpasses allowing animal migration',
      'Vegetated bioswales trapping oil and tire particulate runoff'
    ],
    architecturalIntent: [
      'Low-impact road engineering matching natural topographical contours'
    ],
    esgMetricsList: [
      { category: 'Wildlife Protection', details: 'Integrated eco-ducts for safe wildlife crossings' },
      { category: 'Fuel Economy', details: '12% fuel savings via optimized grade engineering' }
    ],
    projectOutcome: 'Delivered safer, greener national expressways with built-in eco-friendly drainage systems.'
  },
  {
    id: 'mumbai-metro-doppelmayr',
    title: 'Mumbai Metro Ropeway & Cable Transit',
    category: 'Infrastructure',
    description: 'Successfully completed ropeway feeder and urban cable car transit system by Austria\'s Doppelmayr.',
    longDescription: 'An innovative urban ropeway feeder transit system executed by Austria\'s Doppelmayr. The completed project connects dense neighborhoods directly to major Mumbai Metro stations via overhead cable cars. The electric ropeway provides a zero-emission, fast, and traffic-free feeder option for thousands of daily commuters.',
    location: 'Mumbai, Maharashtra, India',
    status: 'Completed',
    completionYear: 2024,
    image: doppelmayrRopeway,
    greenMetrics: {
      leedRating: 'Platinum (Certified)',
      carbonReduction: 'Eliminates local auto-rickshaw emissions by 100%'
    },
    featured: false,
    country: 'India',
    sector: 'Infrastructure',
    subSector: 'Urban Cable Feeder Transit',
    budget: '~$45 Million',
    timeline: '2021–2024',
    contractor: 'Doppelmayr (Cable Transit Lead)',
    subContractor: 'Skanska',
    projectLength: '4.5 km Overhead Cable Line',
    stations: '5 Cable Stations',
    dailyRidership: '35,000 Commuters Daily',
    overview: 'Urban cable car feeder transit system connecting crowded hilltop neighborhoods directly to main line metro stations in Mumbai.',
    scopeOfWork: [
      'Erection of 3-S cable car towers and station terminals',
      'Supply of 10-passenger detachable cable cabins',
      'Electric drive gearboxes and automated tensioning units'
    ],
    engineeringChallenges: [
      'Erecting narrow cable towers in densely built informal housing areas',
      'High wind stability management during coastal storms'
    ],
    ourSolution: [
      'Compact tower footings installed via micro-piling',
      'Wind-stable 3-cable system capable of operating in 70 km/h winds'
    ],
    architecturalIntent: [
      'Sleek modern cable cabins providing 360-degree panoramic views of Mumbai'
    ],
    esgMetricsList: [
      { category: 'Zero Emission', details: '100% electric cable propulsion' },
      { category: 'Feeder Impact', details: 'Cuts local neighborhood trip times from 45 mins to 8 mins' }
    ],
    projectOutcome: 'Created a revolutionary zero-emission urban feeder network overcoming intense street-level traffic.'
  },
  {
    id: 'ports-in-india-jan-de-nul',
    title: 'Indian Ports Marine Dredging (Jan De Nul)',
    category: 'Infrastructure',
    description: 'Dredging, soil reclamation, and marine infrastructure works by Belgium\'s Jan De Nul.',
    longDescription: 'Ongoing marine infrastructure and capital dredging operations executed by Belgium\'s Jan De Nul. The scope involves deepening port channels, eco-friendly soil reclamation, and harbor breakwater construction. The project uses advanced trailing suction hopper dredgers equipped with exhaust gas filtering.',
    location: 'Various Ports, India',
    status: 'Under Construction',
    completionYear: 2026,
    image: janDeNulDredging,
    greenMetrics: {
      leedRating: 'Targeting Green Port Certification',
      carbonReduction: 'Dredger exhaust scrubbing cuts sulfur & particulate emissions by 85%'
    },
    featured: false,
    country: 'India',
    sector: 'Infrastructure',
    subSector: 'Marine Dredging & Reclamation',
    budget: '~$200 Million',
    timeline: '2020–2026',
    contractor: 'Jan De Nul (Marine Dredging Lead)',
    subContractor: 'Skanska',
    overview: 'Capital dredging and port basin deepening program enabling deep-draft container vessels to call at major Indian commercial ports.',
    scopeOfWork: [
      'Channel deepening dredging to 18-meter depth drafts',
      'Beneficial reuse of dredged sand for land reclamation',
      'Harbor basin siltation maintenance'
    ],
    engineeringChallenges: [
      'Preventing turbidity plumes near coral and mangrove marine zones',
      'Disposing of hard sea-bottom rock strata'
    ],
    ourSolution: [
      'Ultra-low turbidity trailing suction hopper dredgers',
      'Exhaust gas scrubbers reducing marine vessel emissions'
    ],
    architecturalIntent: [
      'Sustainable land reclamation creating eco-engineered port platforms'
    ],
    esgMetricsList: [
      { category: 'Silt Reuse', details: '100% of suitable dredged sand reused for port expansion land' },
      { category: 'Marine Protection', details: 'Real-time water turbidity monitoring curtains' }
    ],
    projectOutcome: 'Expanded port draft capacities to welcome international ultra-large container ships.'
  },
  {
    id: 'green-energy-corridor-1',
    title: 'Green Energy Corridor Phase I',
    category: 'Energy Infrastructure',
    description: 'Major electricity-transmission construction program involving substations and high-voltage lines.',
    longDescription: 'A major electricity-transmission construction program involving substations and high-voltage lines. Germany through KfW provided substantial financing for renewable-energy evacuation infrastructure, enabling integration of wind and solar sources into the national grid.',
    location: 'Multiple Indian States',
    status: 'Completed',
    completionYear: 2024,
    image: hokkaidoHvdc,
    greenMetrics: {
      leedRating: 'Targeting Gold',
      carbonReduction: 'Evacuates 20 GW of clean energy, offsetting fossil fuels'
    },
    featured: false,
    country: 'India',
    sector: 'Energy Infrastructure',
    subSector: 'Transmission',
    budget: '~$1.5+ Billion',
    timeline: '2015–2024',
    contractor: 'Power Grid Corporation of India Limited (PGCIL)',
    subContractor: 'Skanska',
    overview: 'Massive high-voltage power transmission grid connecting large-scale solar and wind farms in western and southern India to national load centers.',
    scopeOfWork: [
      '765 kV & 400 kV extra-high voltage transmission line construction',
      'Substation construction with automated static var compensators',
      'Smart grid renewable energy evacuation management'
    ],
    engineeringChallenges: [
      'Stringing high-voltage lines across rugged agricultural and hilly terrains',
      'Managing sudden intermittent solar & wind power surges'
    ],
    ourSolution: [
      'Helicopter-assisted tension stringing of transmission conductors',
      'Dynamic grid stability reactive power compensators'
    ],
    architecturalIntent: [
      'High-capacity power towers engineered for 100-year storm resilience'
    ],
    esgMetricsList: [
      { category: 'Evacuation', details: 'Evacuates 20 GW of clean solar & wind power' },
      { category: 'Fossil Cut', details: 'Displaces millions of tons of coal-fired power generation' }
    ],
    projectOutcome: 'Successfully created the backbone of India\'s green energy grid.'
  },
  {
    id: 'surat-metro-rail',
    title: 'Surat Metro Rail Project',
    category: 'Infrastructure',
    description: 'Large metro construction project featuring elevated and underground corridors, stations and depots.',
    longDescription: 'A large urban metro construction project featuring elevated and underground corridors, stations, and depots in Surat, Gujarat. Funded with assistance from the French AFD and German KfW to enhance rapid transit and reduce road congestion.',
    location: 'Surat, Gujarat, India',
    status: 'Under Construction',
    completionYear: 2027,
    image: nagoyaUnderground,
    greenMetrics: {
      leedRating: 'Targeting Platinum',
      carbonReduction: 'Reduces urban vehicular congestion and emissions by 35%'
    },
    featured: true,
    country: 'India',
    sector: 'Infrastructure',
    subSector: 'Metro / Underground Construction',
    budget: '~$1.5 Billion',
    timeline: '2021–2027',
    contractor: 'Gülermak - SAM India JV / Sadbhav Eng (Civil Leads)',
    subContractor: 'Skanska',
    projectLength: '40.35 km (Line 1 & Line 2)',
    stations: '38 Stations (Underground & Elevated)',
    rollingStock: 'Energy-Efficient 3-Car Metro Rakes',
    maxSpeed: '80 km/h',
    dailyRidership: '500,000 Passengers (Projected)',
    powerSupply: '750 V DC Third Rail',
    signallingSystem: 'CBTC Driverless GoA3',
    overview: 'High-capacity dual-corridor rapid transit system transforming urban mobility in Surat, India\'s diamond and textile industrial capital.',
    scopeOfWork: [
      'Tunnel Boring Machine (TBM) excavation for 6.5 km underground sections',
      'Construction of 38 elevated and underground station boxes',
      'Depot construction at Dream City and Bhesan',
      'Third-rail electrification and trackwork installation'
    ],
    engineeringChallenges: [
      'Underground tunneling beneath high-density commercial markets',
      'High water table near Tapi River requiring slurry TBM shields'
    ],
    ourSolution: [
      'Dual slurry shield TBMs maintaining continuous earth pressure balance',
      'Diaphragm wall station box excavation with jet grouting'
    ],
    architecturalIntent: [
      'Diamond-geometry architectural station facades reflecting Surat\'s heritage',
      'Naturally daylit concourses with passive cooling louvers'
    ],
    esgMetricsList: [
      { category: 'LEED Standard', details: 'Targeting LEED Platinum Metro Certification' },
      { category: 'Traffic Cut', details: 'Cuts daily vehicle trips along Diamond Corridor by 35%' }
    ],
    projectOutcome: 'Creating a modern, low-carbon transit spine for Gujarat\'s fastest-growing industrial metropolis.'
  },
  {
    id: 'rishikesh-urban-infra',
    title: 'Rishikesh Integrated Urban Infrastructure Development Project',
    category: 'Infrastructure',
    description: 'Major urban construction program covering water supply, wastewater, and flood protection.',
    longDescription: 'A major urban construction program supported by Germany through KfW, covering water supply, wastewater management, flood and erosion protection, and climate-resilient urban infrastructure in Rishikesh.',
    location: 'Rishikesh, Uttarakhand, India',
    status: 'Under Construction',
    completionYear: 2028,
    image: tokyoFlood,
    greenMetrics: {
      leedRating: 'Targeting Gold',
      waterSaved: 'Recycles 100% of municipal wastewater'
    },
    featured: false,
    country: 'India',
    sector: 'Infrastructure',
    subSector: 'Urban / Water Infrastructure',
    budget: '~€100+ Million Support',
    timeline: '2020–2028',
    contractor: 'Uttarakhand Urban Sector Development Agency (UUSDA)',
    subContractor: 'Skanska',
    overview: 'Integrated climate-resilient urban water and riverbank protection infrastructure project safeguarding the holy Ganges riverbank in Rishikesh.',
    scopeOfWork: [
      'Construction of 50 MLD Sewage Treatment Plant (STP) with SBR technology',
      'Layout of 120 km underground storm drainage & sewer network',
      'Riverbank erosion wall construction & flood barrier embankments'
    ],
    engineeringChallenges: [
      'Heavy monsoon flash flooding risks along mountain riverbanks',
      'Laying deep sewer lines through steep rocky Himalayan foothills'
    ],
    ourSolution: [
      'Trenchless pipe jacking for deep sewer main installations',
      'Gabion mattress slope protection preserving natural river hydrology'
    ],
    architecturalIntent: [
      'Eco-restored riverfront ghats with permeable stone paving and public plazas'
    ],
    esgMetricsList: [
      { category: 'Wastewater Treatment', details: '100% of municipal sewage treated before discharge' },
      { category: 'Ganges Protection', details: 'Zero untreated effluent entering the Ganges River' }
    ],
    projectOutcome: 'Restored the river ecosystem while protecting Rishikesh from catastrophic monsoon flooding.'
  },
  {
    id: 'chandigarh-water-supply',
    title: 'Chandigarh 24x7 Water Supply Project',
    category: 'Infrastructure',
    description: 'Major water-supply modernization involving pipelines, reservoirs, pumping and smart systems.',
    longDescription: 'A major water-supply modernization involving pipelines, reservoirs, pumping systems, distribution networks, and smart water management. Supported by France\'s AFD and EU cooperation to ensure sustainable, continuous clean water access.',
    location: 'Chandigarh, India',
    status: 'Under Construction',
    completionYear: 2028,
    image: chandigarhImg,
    greenMetrics: {
      leedRating: 'Targeting Gold',
      waterSaved: 'Reduces water distribution leakage by 35%'
    },
    featured: false,
    country: 'India',
    sector: 'Infrastructure',
    subSector: 'Water Supply',
    budget: '~$500+ Million Program',
    timeline: '2020–2028',
    contractor: 'Municipal Corporation of Chandigarh / InfraEn JV',
    subContractor: 'Skanska',
    overview: 'City-wide smart pressurized water supply network converting intermittent water delivery into a continuous 24/7 potable water system for Chandigarh.',
    scopeOfWork: [
      'Replacement of 500+ km aging distribution pipelines with ductile iron pipes',
      'Installation of 85,000 smart ultrasonic water meters',
      'SCADA-controlled pumping stations & underground storage reservoirs'
    ],
    engineeringChallenges: [
      'Replacing main water pipelines without interrupting daily municipal supply',
      'Eliminating non-revenue water (NRW) pipe leaks'
    ],
    ourSolution: [
      'Acoustic leak detection and real-time SCADA pressure management zones (DMAs)',
      'Trenchless pipe rehabilitation techniques'
    ],
    architecturalIntent: [
      'Modern subterranean pumping vaults integrated underneath public parks'
    ],
    esgMetricsList: [
      { category: 'Leakage Cut', details: 'Reduces non-revenue water loss from 45% down to 12%' },
      { category: '24/7 Access', details: 'Provides 100% continuous drinkable tap water access' }
    ],
    projectOutcome: 'Guaranteed safe 24/7 drinking water for all 1.2 million residents of Chandigarh.'
  },
  {
    id: 'puducherry-water-sewerage',
    title: 'Puducherry Water Supply and Sewerage Project',
    category: 'Infrastructure',
    description: 'Large urban infrastructure program involving drinking-water networks and sewer systems.',
    longDescription: 'A large urban infrastructure program involving drinking-water networks, sewer systems, and wastewater-treatment infrastructure with French development assistance from AFD, focusing on public health and resource recovery.',
    location: 'Puducherry, India',
    status: 'Under Construction',
    completionYear: 2027,
    image: puducherryWaterImg,
    greenMetrics: {
      leedRating: 'Targeting Gold',
      waterSaved: '5 million gallons of wastewater recycled daily'
    },
    featured: false,
    country: 'India',
    sector: 'Infrastructure',
    subSector: 'Water / Sewerage',
    budget: '~$300–500 Million',
    timeline: '2020–2027',
    contractor: 'Public Works Department (PWD), Puducherry',
    subContractor: 'Skanska',
    overview: 'Comprehensive coastal urban sanitation and drinking water infrastructure overhaul funded by AFD, protecting coastal aquifers from saltwater intrusion.',
    scopeOfWork: [
      'Construction of tertiary sewage treatment plants (STPs)',
      'Desalination plant intake & coastal sewer network layout',
      'Recycled water distribution network for industrial reuse'
    ],
    engineeringChallenges: [
      'Preventing coastal groundwater salinization',
      'High soil corrosivity in coastal sand beds'
    ],
    ourSolution: [
      'High-density polyethylene (HDPE) corrosion-proof piping',
      'Sub-surface artificial recharge wells injecting treated water'
    ],
    architecturalIntent: [
      'Architecturally screened treatment facilities surrounded by coastal wetland gardens'
    ],
    esgMetricsList: [
      { category: 'Water Recycle', details: 'Recycles 5,000,000 gallons of wastewater daily for industrial cooling' },
      { category: 'Aquifer Protection', details: 'Prevents seawater intrusion into coastal freshwater tables' }
    ],
    projectOutcome: 'Secured long-term drinking water supply and eliminated ocean sewage discharge along Puducherry\'s coastline.'
  },
  {
    id: 'hp-water-supply',
    title: 'Himachal Pradesh Urban Water Supply Projects',
    category: 'Infrastructure',
    description: 'Construction and modernization of water-treatment plants, reservoirs, and pipelines.',
    longDescription: 'Construction and modernization of water-treatment plants, reservoirs, pipelines, and distribution infrastructure across selected towns in Himachal Pradesh, with French AFD support for climate-resilient water infrastructure.',
    location: 'Himachal Pradesh, India',
    status: 'Under Construction',
    completionYear: 2028,
    image: hpWaterImg,
    greenMetrics: {
      leedRating: 'Targeting Gold',
      waterSaved: 'Minimizes mountain runoff loss, conserving aquifers'
    },
    featured: false,
    country: 'India',
    sector: 'Infrastructure',
    subSector: 'Water Infrastructure',
    budget: 'Multi-Hundred-Million-Dollar Program',
    timeline: '2020–2028',
    contractor: 'Jal Shakti Vibhag, Himachal Pradesh',
    subContractor: 'Skanska',
    overview: 'Mountain water supply modernization across Shimla, Manali, and Dharamshala, harnessing natural gravity flows to deliver purified spring water.',
    scopeOfWork: [
      'High-altitude water intake structures & gravity mains',
      'Rapid sand water treatment plants with automated chlorination',
      'Overhead service reservoirs (OHSRs) in steep terrain'
    ],
    engineeringChallenges: [
      'Laying heavy water mains along precipitous mountain slopes',
      'Sub-zero winter freezing protection'
    ],
    ourSolution: [
      'Insulated ductile iron piping buried beneath frost depth',
      'Gravity-fed distribution zones eliminating electrical pumping requirements'
    ],
    architecturalIntent: [
      'Stone-clad mountain reservoir structures blending into Himalayan pine forests'
    ],
    esgMetricsList: [
      { category: 'Gravity Power', details: '85% of water distribution powered entirely by natural gravity head' },
      { category: 'Spring Preservation', details: 'Protects natural alpine spring headwaters from contamination' }
    ],
    projectOutcome: 'Provided reliable clean water to mountain communities and millions of annual hill station tourists.'
  },
  {
    id: 'citiis-urban-infra',
    title: 'CITIIS 2.0 Urban Infrastructure Projects',
    category: 'Infrastructure',
    description: 'Program developing climate-resilient urban infrastructure and circular-economy municipal projects.',
    longDescription: 'India–France–EU-supported program developing climate-resilient urban infrastructure, including waste-management facilities, circular-economy infrastructure, and municipal construction projects across multiple Indian cities.',
    location: 'Multiple Indian Cities',
    status: 'Under Construction',
    completionYear: 2029,
    image: citiisImg,
    greenMetrics: {
      leedRating: 'Targeting Platinum',
      carbonReduction: 'Promotes circular economy and waste recycling solutions'
    },
    featured: false,
    country: 'India',
    sector: 'Infrastructure',
    subSector: 'Urban / Waste Infrastructure',
    budget: '~€100+ Million',
    timeline: '2023–2029',
    contractor: 'National Institute of Urban Affairs (NIUA) / MoHUA',
    subContractor: 'Skanska',
    overview: 'National innovation grant program developing climate-resilient municipal infrastructure, circular waste recovery centers, and urban wetlands.',
    scopeOfWork: [
      'Material Recovery Facilities (MRFs) with automated optical sorting',
      'Bio-remediation of legacy municipal landfills',
      'Urban wetland eco-restoration & stormwater park construction'
    ],
    engineeringChallenges: [
      'Clearing million-ton legacy garbage dumps in dense cities',
      'Engineering bio-swales for heavy urban cloudbursts'
    ],
    ourSolution: [
      'Trommel screen bio-mining equipment recovering plastics and RDF fuel',
      'Constructed wetlands utilizing native phytoremediation plants'
    ],
    architecturalIntent: [
      'Community eco-parks built atop reclaimed municipal landfill sites'
    ],
    esgMetricsList: [
      { category: 'Waste Recovery', details: '90% diversion of municipal solid waste away from landfills' },
      { category: 'Circular Economy', details: 'Produces Refused Derived Fuel (RDF) for cement kilns' }
    ],
    projectOutcome: 'Transformed urban waste dumps into vibrant green public parks and circular economy hubs.'
  },
  {
    id: 'green-energy-corridor-2',
    title: 'Green Energy Corridor Phase II',
    category: 'Energy Infrastructure',
    description: 'Major construction of high-voltage transmission lines and substations for renewable-energy zones.',
    longDescription: 'Major construction of high-voltage transmission lines and substations to connect large renewable-energy zones with India\'s electricity grid, building on India–Germany energy cooperation and KfW support.',
    location: 'Multiple Indian States',
    status: 'Under Construction',
    completionYear: 2028,
    image: gec2Img,
    greenMetrics: {
      leedRating: 'Targeting Gold',
      carbonReduction: 'Integrates 13 GW of solar and wind energy into the national grid'
    },
    featured: true,
    country: 'India',
    sector: 'Energy Infrastructure',
    subSector: 'Transmission / Substations',
    budget: '~$1.5+ Billion',
    timeline: '2022–2028',
    contractor: 'PGCIL / State Transmission Utilities',
    subContractor: 'Skanska',
    overview: 'Phase II grid expansion constructing 10,750 circuit km of transmission lines to evacuate 20 GW of solar and wind power from Gujarat, Rajasthan, and Tamil Nadu.',
    scopeOfWork: [
      'Construction of 765 kV / 400 kV GIS grid substations',
      'High-capacity High Temperature Low Sag (HTLS) conductor installation',
      'Digital grid monitoring & dynamic line rating (DLR) system'
    ],
    engineeringChallenges: [
      'Traversing desert sand dunes and high-wind coastal plains',
      'Minimizing power line sag under extreme ambient summer heat'
    ],
    ourSolution: [
      'Carbon-fiber core HTLS conductors carrying 2x power without thermal sag',
      'Desert-rated dustproof GIS substation enclosures'
    ],
    architecturalIntent: [
      'High-capacity lattice towers designed for minimal land footprint'
    ],
    esgMetricsList: [
      { category: 'Renewable Power', details: 'Evacuates 13 GW of renewable power into national grid' },
      { category: 'Efficiency', details: 'HTLS conductors reduce transmission thermal loss by 25%' }
    ],
    projectOutcome: 'Strengthened national energy security and enabled India to reach its 500 GW non-fossil capacity target.'
  },
  {
    id: 'maharashtra-solar-infra',
    title: 'Maharashtra Solar Power Infrastructure Program',
    category: 'Energy Infrastructure',
    description: 'Utility-scale energy infrastructure construction of solar facilities and substations.',
    longDescription: 'Utility-scale energy infrastructure involving construction of solar-generation facilities, substations, and grid connections with German KfW financial cooperation to boost regional clean energy output.',
    location: 'Maharashtra, India',
    status: 'Under Construction',
    completionYear: 2027,
    image: maharashtraSolarImg,
    greenMetrics: {
      leedRating: 'Targeting Gold',
      renewableEnergy: 'Provides 100+ MW solar capacity to regional grid'
    },
    featured: false,
    country: 'India',
    sector: 'Energy Infrastructure',
    subSector: 'Power Generation',
    budget: '€130+ Million KfW Component',
    timeline: '2020–2027',
    contractor: 'MAHAGENCO / KPI Green Energy',
    subContractor: 'Skanska',
    overview: 'State-wide distributed solar power plant construction program powering agricultural feeder grids during daytime hours.',
    scopeOfWork: [
      'Erection of 100+ MW photovoltaic solar arrays',
      'Single-axis solar tracking mounting structures',
      '33/11 kV agricultural substation interconnections'
    ],
    engineeringChallenges: [
      'Installing solar panels on degraded semi-arid wasteland soils',
      'Cleaning dust buildup on panels in dry regions'
    ],
    ourSolution: [
      'Robotic dry-cleaning solar panel maintenance crawlers',
      'Agrivoltaic farming under elevated solar panel mounting racks'
    ],
    architecturalIntent: [
      'Low-profile solar farms co-located with local agricultural land'
    ],
    esgMetricsList: [
      { category: 'Farmer Benefit', details: 'Guarantees 8 hours of daytime reliable solar power for farm irrigation' },
      { category: 'Water Saving', details: 'Zero-water robotic dry cleaning of solar panels' }
    ],
    projectOutcome: 'Replaced diesel agricultural water pumps with clean solar energy across rural Maharashtra.'
  },
  {
    id: 'rewa-renewable-grid',
    title: 'Rewa–Related Renewable Grid Infrastructure',
    category: 'Energy Infrastructure',
    description: 'Large renewable-energy and transmission ecosystem involving power evacuation and substations.',
    longDescription: 'Large renewable-energy and transmission ecosystem supported by international and European development cooperation, involving power evacuation, substations, and associated electrical infrastructure for the Rewa Solar park.',
    location: 'Madhya Pradesh, India',
    status: 'Under Construction',
    completionYear: 2026,
    image: rewaGridImg,
    greenMetrics: {
      leedRating: 'Targeting Gold',
      carbonReduction: 'Evacuates over 750 MW of solar power, displacing coal'
    },
    featured: false,
    country: 'India',
    sector: 'Energy Infrastructure',
    subSector: 'Energy / Grid Infrastructure',
    budget: '~$600+ Million',
    timeline: '2017–2026',
    contractor: 'Rewa Ultra Mega Solar Limited (RUMSL) / PGCIL',
    subContractor: 'Skanska',
    overview: 'Transmission grid infrastructure for the landmark 750 MW Rewa Ultra Mega Solar Park in Madhya Pradesh, supplying clean electricity to Delhi Metro.',
    scopeOfWork: [
      'Construction of 220/400 kV internal park pooling substations',
      'High-voltage underground cabling to national grid tie-in points',
      'SCADA solar generation forecasting software'
    ],
    engineeringChallenges: [
      'Guaranteeing grid frequency stability for high-speed metro trains in Delhi',
      'Intermittent cloud cover ramp-rate management'
    ],
    ourSolution: [
      'Battery Energy Storage System (BESS) tie-in for solar ramp smoothing',
      'AI solar irradiance satellite forecasting'
    ],
    architecturalIntent: [
      'Grid substation complexes built with local stone and low-carbon cement'
    ],
    esgMetricsList: [
      { category: 'Transit Power', details: 'Powers 60% of Delhi Metro\'s daily operational energy needs' },
      { category: 'Carbon Reduction', details: 'Offsets 1.5 million tons of CO2 annually' }
    ],
    projectOutcome: 'First utility-scale solar park in India to power an inter-state urban rapid transit system.'
  },
  {
    id: 'mumbai-climate-resilient-infra',
    title: 'Mumbai Climate-Resilient Urban Infrastructure Program',
    category: 'Infrastructure',
    description: 'Large urban infrastructure focusing on water, wastewater, flood-management and municipal resilience.',
    longDescription: 'Large urban infrastructure initiative supported through German development cooperation, focusing on resilient water supply, wastewater systems, flood-management, and municipal infrastructure across the Mumbai Metropolitan Region.',
    location: 'Mumbai Metropolitan Region, India',
    status: 'Under Construction',
    completionYear: 2028,
    image: mumbaiClimateImg,
    greenMetrics: {
      leedRating: 'Targeting Platinum',
      carbonReduction: 'Minimizes urban heat island effects and prevents storm flooding'
    },
    featured: false,
    country: 'India',
    sector: 'Infrastructure',
    subSector: 'Climate-Resilient Construction',
    budget: 'Multi-Hundred-Million-Euro Program',
    timeline: '2020–2028',
    contractor: 'Brihanmumbai Municipal Corporation (BMC)',
    subContractor: 'Skanska',
    overview: 'Comprehensive coastal climate resilience project constructing high-capacity storm pumping stations, underground retention holding tanks, and mangrove seawalls.',
    scopeOfWork: [
      'Construction of 6 mega storm water pumping stations (100 m³/sec capacity)',
      'Underground storm retention holding tanks beneath public parks',
      'Nature-based mangrove coastal protection barriers'
    ],
    engineeringChallenges: [
      'High tide seawater backflow during monsoon deluge events',
      'Trenching beneath heavily built urban roads'
    ],
    ourSolution: [
      'Automated tidal floodgates preventing seawater backflow',
      'Subsea discharge outfalls pumping storm runoff 1 km out into the Arabian Sea'
    ],
    architecturalIntent: [
      'Subterranean retention basins topped with green sports fields and public gardens'
    ],
    esgMetricsList: [
      { category: 'Flood Resilience', details: 'Prevents monsoon inundation across 40 square kilometers of Mumbai' },
      { category: 'Mangrove Protection', details: 'Restores 15 hectares of coastal mangrove buffers' }
    ],
    projectOutcome: 'Safeguarded Mumbai\'s vital commercial districts from devastating monsoon flood shut-downs.'
  },
  {
    id: 'kochi-water-metro-expansion',
    title: 'Kochi Water Metro – Network Expansion',
    category: 'Infrastructure',
    description: 'Expansion of water-transit system constructing terminals, jetties, and charging stations.',
    longDescription: 'Expansion of the German-supported water-transit system through construction of additional terminals, jetties, charging infrastructure, and integrated transport facilities for hybrid-electric ferries.',
    location: 'Kochi, Kerala, India',
    status: 'Under Construction',
    completionYear: 2027,
    image: kochiWaterMetroImg,
    greenMetrics: {
      leedRating: 'Platinum (Certified)',
      carbonReduction: 'Reduces road congestion by transferring transit to hybrid-electric waterways'
    },
    featured: false,
    country: 'India',
    sector: 'Infrastructure',
    subSector: 'Marine / Water Transport',
    budget: 'Part of ~$100+ Million Program',
    timeline: '2023–2027',
    contractor: 'Cochin Shipyard Limited (CSL)',
    subContractor: 'Skanska',
    projectLength: '76 km Waterway Network (38 Terminals)',
    stations: '38 Floating Water Jetties',
    rollingStock: '78 Hybrid-Electric Aluminum Passenger Ferries',
    overview: 'Expansion of India\'s first integrated water metro network, connecting 10 islands around Kochi via 78 eco-friendly battery-powered electric ferries.',
    scopeOfWork: [
      'Construction of 38 floating modular passenger jetties',
      'High-speed pantograph ferry charging stations at terminals',
      'Navigational channel dredging and solar beacon installation'
    ],
    engineeringChallenges: [
      'Ferry charging speed (requiring 15-minute rapid charging during passenger boarding)',
      'Protecting fragile backwater marine habitats'
    ],
    ourSolution: [
      'Automatic rooftop pantograph fast-chargers (300 kW DC)',
      'Lightweight catamaran hull design producing minimal wake wash'
    ],
    architecturalIntent: [
      'Modern glass-walled floating terminals with air-conditioned concourses matching Kochi Metro stations'
    ],
    esgMetricsList: [
      { category: 'LEED Standard', details: 'IGBC Platinum Certified Water Terminals' },
      { category: 'Zero Emission', details: 'Lithium Titanium Oxide (LTO) battery powered electric propulsion' }
    ],
    projectOutcome: 'Created a world-first integrated water-and-land public transit system for island communities.'
  },
  {
    id: 'laguardia-airport-terminal-b',
    title: 'LaGuardia Airport Terminal B Redevelopment',
    category: 'Aviation',
    description: 'State-of-the-art airport terminal redevelopment featuring modern sustainability initiatives.',
    longDescription: 'A landmark aviation project in New York City. Skanska, as part of LaGuardia Gateway Partners, rebuilt the entire Terminal B to improve operational efficiency, passenger safety, and achieve LEED Gold certification for energy savings and water efficiency.',
    location: 'Queens, New York, USA',
    status: 'Completed',
    completionYear: 2022,
    image: hanedaAirport,
    greenMetrics: {
      leedRating: 'Gold (Certified)',
      carbonReduction: 'Reduces energy usage by 18% and water by 43%'
    },
    featured: true,
    country: 'United States',
    sector: 'Aviation',
    subSector: 'Airport Redevelopment',
    budget: '~$5.1 Billion',
    timeline: '2016–2022',
    contractor: 'LaGuardia Gateway Partners (Skanska Lead Builder)',
    subContractor: 'Skanska',
    overview: 'Transformational $5.1 billion public-private partnership replacing LaGuardia\'s outdated 1964 terminal with a world-class 1.3 million sq ft terminal building and dual pedestrian skybridges.',
    scopeOfWork: [
      'Design-build construction of 1.3M sq ft 35-gate main terminal',
      'Dual island concourses connected by 430-ft pedestrian skybridges',
      '3,000-space parking garage & central heating/cooling plant'
    ],
    engineeringChallenges: [
      'Rebuilding an entire terminal while keeping airport operations active without flight delays',
      'Phased demolition of old structures directly adjacent to active taxiways'
    ],
    ourSolution: [
      'Innovative island concourse layout creating 2 miles of additional taxiway space',
      '99.2% recycling of concrete debris from demolished legacy buildings'
    ],
    architecturalIntent: [
      'Soaring light-filled headhouse with floor-to-ceiling glass facades and NYC art installations'
    ],
    esgMetricsList: [
      { category: 'LEED Standard', details: 'LEED Gold Certified under v4 BD+C' },
      { category: 'Waste Diversion', details: 'Diverted 99.2% of construction debris away from landfills' },
      { category: 'Energy Efficiency', details: '18% energy cost savings through dynamic smart glass' }
    ],
    projectOutcome: 'Transformed LaGuardia from one of America\'s worst airports into a world-class award-winning aviation facility.'
  },
  {
    id: 'metlife-stadium',
    title: 'MetLife Stadium Construction',
    category: 'Commercial',
    description: 'Constructed a premier open-air sports stadium, implementing recycled materials and green metrics.',
    longDescription: 'Skanska built the MetLife Stadium, home of the NFL Giants and Jets. The construction implemented innovative green metrics, including using 40,000 tons of recycled steel, energy-efficient LED lighting systems, and water-saving plumbing.',
    location: 'East Rutherford, New Jersey, USA',
    status: 'Completed',
    completionYear: 2010,
    image: metlifeImg,
    greenMetrics: {
      leedRating: 'Sustainably Certified',
      carbonReduction: 'Built using 40,000 tons of recycled steel'
    },
    featured: false,
    country: 'United States',
    sector: 'Commercial',
    subSector: 'Stadium Construction',
    budget: '~$1.6 Billion',
    timeline: '2007–2010',
    contractor: 'MetLife Stadium Company (Skanska Construction Lead)',
    subContractor: 'Skanska',
    overview: '82,500-seat premier open-air NFL stadium constructed on a fast-track 33-month schedule, featuring neutral architectural neutral palettes adaptable to dual home teams.',
    scopeOfWork: [
      'Erection of 82,500-seat steel superstructure and precast concrete bowl',
      'Outer aluminum louver facade system with customizable LED lighting',
      'On-site solar panel canopy installation'
    ],
    engineeringChallenges: [
      'Erecting 40,000 tons of structural steel during harsh northeast winter weather',
      'Designing dual-team locker rooms and neutral branding systems'
    ],
    ourSolution: [
      '3D BIM coordination for pre-assembling massive steel truss sections off-site',
      '40,000 tons of recycled structural steel utilized'
    ],
    architecturalIntent: [
      'Neutral aluminum skin transformed by dynamic exterior LED lighting to alternate between Giants blue and Jets green'
    ],
    esgMetricsList: [
      { category: 'Recycled Steel', details: '40,000 tons of 100% recycled structural steel' },
      { category: 'Water Savings', details: 'Low-flow plumbing fixtures saving 11 million gallons of water annually' }
    ],
    projectOutcome: 'Delivered America\'s highest-capacity NFL stadium on time and under budget while setting sports venue sustainability benchmarks.'
  },
  {
    id: 'oresund-bridge',
    title: 'Öresund Bridge Link',
    category: 'Infrastructure',
    description: 'Landmark bridge and tunnel connecting Sweden and Denmark, built with strict environmental protocols.',
    longDescription: 'A major bridge-tunnel combination connecting Malmö, Sweden and Copenhagen, Denmark. Skanska was a leading consortium partner in designing and constructing this engineering marvel under strict ecological constraints in the Baltic Sea.',
    location: 'Malmö, Sweden',
    status: 'Completed',
    completionYear: 2000,
    image: oresundImg,
    greenMetrics: {
      leedRating: 'Certified Resilient Bridge',
      carbonReduction: 'Enables massive low-impact international rail commutes'
    },
    featured: true,
    country: 'Sweden',
    sector: 'Infrastructure',
    subSector: 'Marine Bridge & Highway Link',
    budget: '~$4.5 Billion',
    timeline: '1995–2000',
    contractor: 'Öresundskonsortiet (Skanska Lead Civil Consortium Partner)',
    subContractor: 'Skanska',
    projectLength: '15.8 km Link (7.8 km Cable-Stayed Bridge + 4 km Artificial Island + 4 km Subsea Tunnel)',
    overview: 'Engineering marvel combining a high-level cable-stayed bridge, artificial island (Peberholm), and subsea immersed tunnel connecting Sweden and Denmark.',
    scopeOfWork: [
      'Construction of 490-meter main span cable-stayed bridge',
      'Fabrication and immersion of 20 massive concrete tunnel elements',
      'Creation of artificial island Peberholm using dredged seabed materials'
    ],
    engineeringChallenges: [
      'Strict environmental directive permitting zero blockage of water flow into the Baltic Sea',
      'Heavy maritime shipping traffic in the Öresund strait'
    ],
    ourSolution: [
      'Compensatory dredging ensuring net-zero impact on Baltic Sea salinity and water flow',
      'Peberholm island allowed to un-seed naturally as an ecological research sanctuary'
    ],
    architecturalIntent: [
      'Iconic dual-deck bridge carrying a 4-lane highway on the top deck and double-track high-speed rail on the lower deck'
    ],
    esgMetricsList: [
      { category: 'Ecological Balance', details: 'Zero-net impact on Baltic Sea water exchange flow' },
      { category: 'International Rail', details: 'Over 12,000 daily rail commuters crossing between Sweden & Denmark' }
    ],
    projectOutcome: 'Created a unified Öresund economic region, transforming cross-border Scandinavian trade and mobility.'
  },
  {
    id: 'karolinska-hospital',
    title: 'New Karolinska University Hospital',
    category: 'Healthcare',
    description: 'One of the most sustainable high-tech hospitals in the world, targeting LEED Gold status.',
    longDescription: 'One of the world\'s largest public-private partnership hospital projects. Constructed by Skanska, the hospital features carbon-neutral operations, dynamic geothermal heating, and 100% recycling of waste streams.',
    location: 'Solna, Sweden',
    status: 'Completed',
    completionYear: 2018,
    image: karolinskaImg,
    greenMetrics: {
      leedRating: 'Gold (Certified)',
      carbonReduction: '100% carbon-neutral operations and heating'
    },
    featured: false,
    country: 'Sweden',
    sector: 'Healthcare',
    subSector: 'Hospital Construction',
    budget: '~€1.4 Billion',
    timeline: '2010–2018',
    contractor: 'Swedish Health Solutions (Skanska Build Lead)',
    subContractor: 'Skanska',
    overview: '330,000 sq meter state-of-the-art university hospital built under a public-private partnership, recognized as one of the world\'s greenest healthcare facilities.',
    scopeOfWork: [
      'Construction of 600 single-patient room medical building complexes',
      'Geothermal energy storage plant (300 boreholes)',
      'Automated subterranean AGV robot logistics system'
    ],
    engineeringChallenges: [
      'Strict noise and vibration limits to protect delicate surgical operating microscopes',
      '100% carbon-neutral building operation target in Nordic winter climate'
    ],
    ourSolution: [
      'Deep geothermal borehole field providing 85% of hospital heating and cooling needs',
      'Vibration-dampened floor slab construction'
    ],
    architecturalIntent: [
      'Healing architecture with single patient rooms, green courtyards, and abundant natural timber daylighting'
    ],
    esgMetricsList: [
      { category: 'LEED Standard', details: 'LEED Gold and Miljöbyggnad Gold Certified' },
      { category: 'Carbon Neutrality', details: '100% carbon-neutral energy supply (geothermal + eco-electricity)' }
    ],
    projectOutcome: 'Delivered a revolutionary carbon-neutral university hospital prioritizing patient recovery and medical research excellence.'
  },
  ...GLOBAL_PROJECTS
];

export const SUSTAINABILITY_PILLARS: SustainabilityPillar[] = [
  {
    id: 'carbon-neutrality',
    title: 'Climate & Carbon Neutrality',
    icon: 'Leaf',
    metric: 'Net Zero',
    metricLabel: 'by 2040 Target',
    description: 'Our concrete roadmap targets complete Scope 1, 2, and 3 carbon neutrality across all construction sites and materials supply chain by 2040.',
    details: [
      'Pioneering the use of low-carbon geopolymers and volcanic ash cements.',
      'Deploying electric and battery-powered hybrid heavy machinery on active sites.',
      'Integrating lifetime carbon accounting on 100% of bid-stage projects.',
      'Offsetting residual emissions exclusively through certified deep-soil carbon forestry.'
    ]
  },
  {
    id: 'resource-circularity',
    title: 'Circular Economy & Materials',
    icon: 'RefreshCw',
    metric: '95%',
    metricLabel: 'Waste Diverted',
    description: 'We believe buildings should be designed as materials banks, facilitating easy disassembly, recovery, and high-value circular reuse.',
    details: [
      'Directing minimum 92% of construction and demolition debris away from landfills.',
      'Sourcing 100% FSC-certified timber and 90% recycled-content structural steel.',
      'Using digital "materials passports" powered by BIM models to catalogue components.',
      'Phasing out all Red-List chemicals from our standard building finishes catalog.'
    ]
  },
  {
    id: 'water-stewardship',
    title: 'Water Stewardship',
    icon: 'Droplets',
    metric: '10M Gallons',
    metricLabel: 'Recycled Annually',
    description: 'Protecting local aquifers and optimizing on-site water retention through extensive bioswales, retention reservoirs, and graywater treatment systems.',
    details: [
      'Implementing closed-loop washing systems for concrete truck washouts.',
      'Creating permeable paving systems on all public right-of-way developments.',
      'Installing advanced micro-filtration graywater plants in commercial facilities.',
      'Deploying real-time acoustic leak detection sensors across all construction pipelines.'
    ]
  },
  {
    id: 'safety-inclusion',
    title: 'Safety, Health & Biophilia',
    icon: 'ShieldCheck',
    metric: '0.00',
    metricLabel: 'Injuries Goal',
    description: 'Safety is the moral foundation of everything we build. Our active safety programs ensure every worker returns home healthy and unhurt.',
    details: [
      'Mandatory daily site safety briefings (Injury-Free Environment culture).',
      'Deploying wearable proximity sensors to alert workers of moving heavy equipment.',
      'Designing with biophilic principles to promote mental wellness and productivity.',
      'Maintaining active mental health first-aid representatives on every major job site.'
    ]
  }
];

export const JOBS: Job[] = [
  {
    id: 'sustainable-design-mgr',
    title: 'Sustainable Design & LEED Manager',
    department: 'Engineering & Design',
    location: 'Seattle, WA',
    type: 'Full-time',
    description: 'Lead the structural design teams to formulate, audit, and achieve ambitious LEED Platinum and ILFI Living Building Challenge targets on our high-profile Pacific Northwest commercial projects.',
    requirements: [
      'Bachelor’s or Master’s degree in Architecture, Structural Engineering, or Environmental Design.',
      'LEED AP BD+C credential is required. Living Future Accredited (LFA) is a major plus.',
      'Minimum 5 years of professional experience managing carbon tracking and LEED certification procedures.',
      'Strong capability with energy modeling software (EnergyPlus, eQUEST) and BIM integration.'
    ],
    benefits: [
      'Highly competitive base salary ($115,000 - $145,000) with performance bonuses.',
      'Comprehensive medical, dental, vision, and mental wellness coverage.',
      'Continuous education budgets, including LEED/LFA registration and exam coverages.',
      '401(k) matching with a sustainable ESG-aligned retirement fund option.'
    ]
  },
  {
    id: 'mass-timber-engineer',
    title: 'Mass Timber Structural Lead',
    department: 'Operations',
    location: 'Portland, OR',
    type: 'Full-time',
    description: 'Serve as the technical authority for mass timber assembly and structural load analysis. You will collaborate with CLT manufacturers and on-site project managers to ensure safe, precise structural erection.',
    requirements: [
      'Master’s degree in Civil/Structural Engineering or Wood Science.',
      'Licensed Professional Engineer (PE) or Structural Engineer (SE) in Oregon or Washington.',
      'Minimum 4 years specializing in mass timber, glulam, or heavy timber structural design.',
      'Proficiency in structural design suites (RISA-3D, SAP2000, or RFEM).'
    ],
    benefits: [
      'Competitive salary ($125,000 - $155,000).',
      'Generous relocation allowance for candidates moving to Portland.',
      'Carbon-neutral company vehicle or EV lease stipend.',
      'Flexible remote/on-site engineering split schedule.'
    ]
  },
  {
    id: 'safety-officer',
    title: 'HSE (Health, Safety, & Environment) Officer',
    department: 'Safety & Field Operations',
    location: 'San Jose, CA',
    type: 'Full-time',
    description: 'Implement our signature "Injury-Free Environment" culture on our high-speed transit project. Monitor active worksites, lead safety stand-downs, and oversee environmental runoff control systems.',
    requirements: [
      'Degree in Occupational Health & Safety, Environmental Science, or equivalent field experience.',
      'OSHA 30-Hour Construction certification. CHST (Construction Health and Safety Technician) preferred.',
      '3+ years of experience on major infrastructure or heavy civil worksites.',
      'Firm understanding of stormwater prevention planning (SWPPP) and environmental laws.'
    ],
    benefits: [
      'Competitive wage ($95,000 - $118,000) with overtime/weekend bonuses.',
      'Top-tier field gear, mobile phone, and rugged tablet equipment provided.',
      'Full family health insurance coverage.',
      'Paid volunteer hours for local community environmental restoration.'
    ]
  }
];

export const ARTICLES: Article[] = [
  {
    id: 'mass-timber-evolution',
    title: 'Why Mass Timber is the Future of Sustainable Skylines',
    category: 'Materials Innovation',
    date: 'June 20, 2026',
    readTime: '6 min read',
    excerpt: 'Explore how certified mass timber is replacing steel and carbon-heavy concrete to create biophilic, structural masterpieces that lock in CO2.',
    content: `For decades, the standard recipe for a skyscraper has been simple: steel, concrete, and glass. But as the construction industry accounts for nearly 40% of global greenhouse gas emissions, a quiet revolution is taking shape in our forests. Mass timber—specifically cross-laminated timber (CLT) and glue-laminated timber (glulam)—has emerged as a structural powerhouse that is both renewable and incredibly efficient.

### Carbon Sequestration: Buildings as Carbon Sinks
When a tree grows, it absorbs carbon dioxide from the atmosphere, storing it in its fibers. Standard concrete production requires heating limestone to over 1400°C, releasing huge quantities of fossil CO2. In contrast, mass timber locks that carbon directly inside the building's frame for its entire lifecycle. 

At our recently completed **Azabudai Hills Development** in Tokyo, we avoided over 6,200 metric tons of CO2 compared to a baseline steel design.

### Structural Performance & Fire Safety
A common misconception is that wood buildings are fire hazards. Mass timber panels are engineered by gluing layers of wood at right angles. In fire testing, the outer layers of massive timber char at a predictable, highly slow rate. This char layer seals the interior timber, insulating the structural core and maintaining load-bearing capacity longer than steel, which melts and buckles under intense heat.

### Prefabrication and Speed
Because timber columns and slabs are pre-drilled and cut to millimeter precision in controlled factory environments, on-site construction resembles an assembly process. This reduces:
- Neighborhood noise levels
- On-site dust and debris
- Construction schedules by up to 30%
- Truck traffic to and from the site.

As urban centers continue to expand, Skanska is committed to expanding the limits of heavy timber engineering to construct resilient, carbon-negative communities.`,
    image: whyMassTimberImg,
    author: {
      name: 'Elena Rostova',
      role: 'Director of Materials Engineering'
    }
  },
  {
    id: 'low-carbon-concrete-breakthrough',
    title: 'Breaking Ground: Deploying Low-Carbon Concrete in Infrastructure',
    category: 'Green Tech',
    date: 'May 14, 2026',
    readTime: '5 min read',
    excerpt: 'Discover how geopolymers, recycled aggregate, and CO2 injection are turning concrete from a leading polluter into a key part of our Net-Zero roadmap.',
    content: `Concrete is the second most-consumed substance on Earth, exceeded only by water. The key binding ingredient—Portland cement—is responsible for roughly 8% of total global CO2 emissions. If we want to build a sustainable future, we cannot simply stop using concrete; we must change how we formulate it.

At Skanska, we are actively rewriting the chemical recipe of our concrete across all national infrastructure sites.

### The Power of Supplementary Cementitious Materials (SCMs)
By substituting traditional clinker with high-performance industrial by-products like fly ash, slag, and volcanic pozzolans, we reduce the clinker factor of our concrete. This substitution directly lowers the carbon intensity of our structures by up to 60% without compromising early-age compressive strength.

### Carboncure and Mineralization
We are piloting carbon-mineralization technologies that inject recycled carbon dioxide directly into concrete during mixing. The CO2 reacts instantly with calcium ions to form microscopic calcium carbonate crystals. This permanent chemical bonding traps the carbon forever, while actually increasing the concrete’s strength, allowing us to reduce cement content even further.

### Recycled Aggregates for Resource Preservation
In 2025, we diverted over 100,000 tons of demolition concrete from landfill, processing it into recycled concrete aggregate (RCA). RCA is now utilized as base material under major highways and transit hubs, reducing mining operations and logistics emissions.

Our transit development at **Takanawa Gateway City Phase 1** represents our largest carbon-mineralization installation, setting a new benchmark for low-carbon infrastructure in Tokyo.`,
    image: takanawaGateway,
    author: {
      name: 'Marcus Vance',
      role: 'Principal Concrete Technologist'
    }
  },
  {
    id: 'smart-facades-energy',
    title: 'Smart Facades: Harvesting Energy from the Building Envelope',
    category: 'Renewables',
    date: 'April 02, 2026',
    readTime: '4 min read',
    excerpt: 'Building-Integrated Photovoltaics (BIPV) and automated shading are turning building facades into clean power generation powerhouses.',
    content: `Modern skyscrapers are essentially giant vertical walls of glass. While high-performance coatings protect occupants from intense heat, traditional facades are passive barriers. Smart facades are changing the equation, transforming the exterior envelope into an active, energy-generating skin.

### Building-Integrated Photovoltaics (BIPV)
Unlike bulky solar panels mounted on flat rooftops, BIPVs are integrated directly into the architectural components of the building—such as the double-glazed window glass, spandrels, and cladding tiles. 

Our **Fukutoku–Toyosu District Redevelopment** project in Tokyo utilizes customized semi-transparent BIPV windows. This allows natural light to enter the offices, while harvesting solar energy from the building’s massive vertical exposure, generating up to 35% of the tower's active power needs.

### Biophilic Envelopes and Air Filtering
A smart facade is more than just electrical engineering. Dynamic external shading panels respond automatically to the sun’s trajectory, optimizing daylight while preventing solar glare and heat load. Additionally, the vertical gardens engineered on the western facade filter storm runoff and provide natural evaporative cooling, creating a microclimate that reduces mechanical cooling requirements.

By thinking of buildings as active living trees rather than static steel boxes, we can create vertical cities that generate, conserve, and cleanse their local environments.`,
    image: fukutokuToyosu,
    author: {
      name: 'Sophia Lindqvist',
      role: 'Chief Innovation Officer'
    }
  }
];

export const TEAM: TeamMember[] = [
  {
    id: 'lars-nordstrom',
    name: 'Lars Nordstrom',
    role: 'President & CEO',
    bio: 'Lars brings over 25 years of global civil engineering experience, originating from Sweden, where he championed high-performance wood structures. He oversees Skanska’s vision to transition 100% of major projects to zero-carbon standards.',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=300'
  },
  {
    id: 'sarah-jenkins',
    name: 'Dr. Sarah Jenkins',
    role: 'Chief Sustainability Officer',
    bio: 'A leading researcher in sustainable architecture and LEED Fellow, Sarah holds a Ph.D. in Environmental Science and leads our industry-recognized carbon-accounting department, ensuring strict compliance with ESG principles.',
    image: greenEngineer
  },
  {
    id: 'robert-chen',
    name: 'Robert Chen',
    role: 'Executive VP, Major Projects',
    bio: 'Robert is a heavy infrastructure specialist with 20 years of experience directing high-speed rail, airport extensions, and transit-oriented communities. He specializes in deploying electric-powered excavation and low-carbon cement.',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=300'
  }
];

export const OFFICES: Office[] = [
  {
    id: 'seattle',
    city: 'Seattle Head Office',
    address: '1200 Westlake Ave N, Suite 500, Seattle, WA 98109',
    phone: '+1 (206) 555-0190',
    email: 'seattle@veridionbuild.com',
    coordinates: { lat: 47.6291, lng: -122.3418 }
  },
  {
    id: 'portland',
    city: 'Portland Regional Office',
    address: '410 SW Morrison St, Portland, OR 97204',
    phone: '+1 (503) 555-0142',
    email: 'portland@veridionbuild.com',
    coordinates: { lat: 45.5186, lng: -122.6781 }
  },
  {
    id: 'san-jose',
    city: 'California Transit Office',
    address: '225 W Santa Clara St, San Jose, CA 95113',
    phone: '+1 (408) 555-0177',
    email: 'california@veridionbuild.com',
    coordinates: { lat: 37.3352, lng: -121.8930 }
  }
];
