/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project } from './types';

import gilletteStadiumImg from './assets/images/global_projects/gillette-stadium.jpg';
import krogerFieldImg from './assets/images/global_projects/kroger-field.jpg';
import fifthThirdArenaImg from './assets/images/global_projects/fifth-third-arena.webp';
import petrocelliSurgicalImg from './assets/images/global_projects/petrocelli-surgical-pavilion.jpg';
import seaport121Img from './assets/images/global_projects/121-seaport.webp';
import seaport101Img from './assets/images/global_projects/101-seaport.jpg';
import watermarkSeaportImg from './assets/images/global_projects/watermark-seaport.webp';
import secondStreet150Img from './assets/images/global_projects/150-second-street.jpg';
import stone34Img from './assets/images/global_projects/stone34.jpg';
import fairview400Img from './assets/images/global_projects/400-fairview.jpg';
import twoPlusUImg from './assets/images/global_projects/2-plus-u.jpg';
import theEightImg from './assets/images/global_projects/the-eight.jpg';
import postOak3009Img from './assets/images/global_projects/3009-post-oak.webp';
import bankOfAmericaHoustonImg from './assets/images/global_projects/bank-of-america-tower-houston.jpg';
import wilshire9000Img from './assets/images/global_projects/9000-wilshire.jpg';

import gherkinImg from './assets/images/global_projects/30-st-mary-axe.jpg';
import oneNewStreetSquareImg from './assets/images/global_projects/one-new-street-square.webp';
import outernetLondonImg from './assets/images/global_projects/outernet-london.jpg';
import stBartsRoyalLondonImg from './assets/images/global_projects/st-barts-royal-london-hospitals.jpg';
import walsallManorImg from './assets/images/global_projects/walsall-manor-hospital.jpg';
import coventryHospitalImg from './assets/images/global_projects/university-hospital-coventry.jpg';
import paddingtonElizabethImg from './assets/images/global_projects/paddington-elizabeth-line-station.jpg';
import bondStreetElizabethImg from './assets/images/global_projects/bond-street-western-ticket-hall.jpg';
import m25UpgradeImg from './assets/images/global_projects/m25-junctions-23-25.jpg';
import stechfordAstonBridgeImg from './assets/images/global_projects/stechford-aston-railway-bridge.jpg';

import highCoastBridgeImg from './assets/images/global_projects/high-coast-bridge.jpg';
import hallandsasTunnelsImg from './assets/images/global_projects/hallandsas-railway-tunnels.jpg';
import malmoLiveImg from './assets/images/global_projects/malmo-live.webp';

import powerhouseBrattorkaiaImg from './assets/images/global_projects/powerhouse-brattorkaia.jpg';
import powerhouseKjorboImg from './assets/images/global_projects/powerhouse-kjorbo.jpg';
import hoyblokkaOsloImg from './assets/images/global_projects/hoyblokka-oslo.jpg';

import generationParkImg from './assets/images/global_projects/generation-park-warsaw.jpg';
import atrium2Img from './assets/images/global_projects/atrium-2-warsaw.jpg';
import sparkBuildingCImg from './assets/images/global_projects/spark-building-c-warsaw.jpg';
import grunwaldzkiCenterImg from './assets/images/global_projects/grunwaldzki-center-wroclaw.jpg';
import greenTowersImg from './assets/images/global_projects/green-towers-wroclaw.jpg';
import greenDayImg from './assets/images/global_projects/green-day-wroclaw.jpg';
import dominikanskiImg from './assets/images/global_projects/dominikanski-wroclaw.jpg';
import green2DayImg from './assets/images/global_projects/green2day-wroclaw.jpg';
import nowyTargImg from './assets/images/global_projects/nowy-targ-wroclaw.jpg';
import high5iveImg from './assets/images/global_projects/high5ive-krakow.jpg';
import silesiaBusinessParkImg from './assets/images/global_projects/silesia-business-park-katowice.jpg';

import visionaryPragueImg from './assets/images/global_projects/visionary-prague.webp';
import parkviewPragueImg from './assets/images/global_projects/parkview-prague.jpg';
import riverviewPragueImg from './assets/images/global_projects/riverview-prague.jpg';

import greenHouseBudapestImg from './assets/images/global_projects/green-house-budapest.jpg';
import millParkBudapestImg from './assets/images/global_projects/mill-park-budapest.jpg';
import nordicLightTrioImg from './assets/images/global_projects/nordic-light-trio-budapest.jpg';

import equilibriumBucharestImg from './assets/images/global_projects/equilibrium-bucharest.jpg';

export const GLOBAL_PROJECTS: Project[] = [
  {
    id: 'gillette-stadium',
    title: 'Gillette Stadium',
    category: 'Commercial',
    description: 'Built the New England Patriots’ open-air stadium, designed for approximately 68,000 spectators.',
    longDescription: 'Constructed by Skanska in Foxborough, Massachusetts, Gillette Stadium is a premier open-air NFL and MLS venue designed for approximately 68,000 spectators. Delivered on an accelerated schedule, the project integrated large-span steel trusses, precast concrete seating bowls, and comprehensive hospitality suites.',
    location: 'Foxborough, Massachusetts, USA',
    status: 'Completed',
    completionYear: 2002,
    image: gilletteStadiumImg,
    greenMetrics: {
      leedRating: 'High-Efficiency Venue Design',
      carbonReduction: 'Locally fabricated structural steel & precast concrete',
      waterSaved: 'On-site wastewater treatment and water recycling plant'
    },
    featured: false,
    country: 'United States',
    sector: 'Commercial',
    subSector: 'Sports & Entertainment Venue',
    budget: '~$325 Million',
    timeline: '2000–2002',
    contractor: 'Skanska USA Building (Construction Manager)',
    subContractor: 'HOK Sport / Regional Specialty Trades',
    overview: 'Gillette Stadium replaced the aging Foxboro Stadium as the flagship home of the New England Patriots and New England Revolution. Designed for approximately 68,000 spectators, the 1.9-million-square-foot facility features an iconic open-air bowl, club lounges, and luxury suites.',
    scopeOfWork: [
      'Construction of the 68,000-seat open-air concrete and steel bowl',
      'Erection of long-span steel roof trusses and signature lighthouse entry',
      'Fit-out of luxury suites, press boxes, and team operations facilities',
      'Site infrastructure, parking plazas, and on-site water reclamation integration'
    ],
    engineeringChallenges: [
      'Maintaining an aggressive 24-month construction schedule through harsh New England winters',
      'Managing site logistics adjacent to an operating legacy stadium during NFL game seasons'
    ],
    ourSolution: [
      'Concurrent precast seating bowl erection and structural steel sequencing',
      'Off-site prefabrication of mechanical modules and suite assemblies to compress on-site labor'
    ],
    architecturalIntent: [
      'Signature brick-and-steel New England architectural vernacular',
      'Unobstructed sightlines across lower, club, and upper seating tiers'
    ],
    esgMetricsList: [
      { category: 'Water Stewardship', details: 'On-site wastewater treatment and greywater reuse system supporting stadium operations' },
      { category: 'Material Sourcing', details: 'Regional precast concrete and high-recycled-content structural steel' }
    ],
    projectOutcome: 'Delivered in time for the 2002 NFL season, establishing a lasting sports and entertainment anchor for the New England region.'
  },
  {
    id: 'kroger-field',
    title: 'Kroger Field expansion and renovation',
    category: 'Education',
    description: 'Upgraded the University of Kentucky’s existing 61,000-seat football stadium, improving its appearance and game-day operations.',
    longDescription: 'Skanska served as construction manager for the comprehensive expansion and renovation of the University of Kentucky’s 61,000-seat football stadium in Lexington. The program modernized the exterior facade, added premium club spaces and recruiting facilities, and upgraded concourses while maintaining full season readiness.',
    location: 'Lexington, Kentucky, USA',
    status: 'Completed',
    completionYear: 2015,
    image: krogerFieldImg,
    greenMetrics: {
      leedRating: 'LEED Silver (Certified)',
      carbonReduction: 'First LEED-certified competition sports venue in the SEC',
      waterSaved: 'Low-flow stadium plumbing and stormwater controls'
    },
    featured: false,
    country: 'United States',
    sector: 'Education',
    subSector: 'Collegiate Athletic Infrastructure',
    budget: '~$110 Million',
    timeline: '2013–2015',
    contractor: 'Skanska USA Building / Congleton-Hacker',
    subContractor: 'RossTarrant Architects / HNTB',
    overview: 'A landmark modernization of the University of Kentucky’s 61,000-seat Kroger Field (formerly Commonwealth Stadium), delivering 191,545 sq ft of new construction and 292,664 sq ft of renovations across seating, suites, concourses, and team operations.',
    scopeOfWork: [
      'Architectural curved precast concrete exterior facade wrap',
      'Construction of luxury suites, loge boxes, and premium club lounges',
      'Renovation of press box, locker rooms, and player recruiting suite',
      'Upgraded concourse circulation, concessions, and stadium bowl improvements'
    ],
    engineeringChallenges: [
      'Executing heavy structural and facade renovations around active college football seasons',
      'Integrating modern MEP and broadcast infrastructure into a 1970s concrete stadium frame'
    ],
    ourSolution: [
      'Phased off-season construction sprints with prefabricated architectural precast panels',
      '3D BIM clash detection for new suite steel and vertical circulation cores'
    ],
    architecturalIntent: [
      'Cohesive limestone-toned precast facade reflecting University of Kentucky campus identity',
      'Open-view club lounges enhancing fan and alumni engagement'
    ],
    esgMetricsList: [
      { category: 'LEED Standard', details: 'LEED Silver Certified — first LEED-certified SEC competition sports venue' },
      { category: 'Energy & Water', details: 'High-efficiency LED lighting and low-flow water fixtures throughout renovated concourses' }
    ],
    projectOutcome: 'Elevated game-day operations, fan amenities, and sustainability performance for University of Kentucky Athletics without disrupting home schedules.'
  },
  {
    id: 'fifth-third-arena',
    title: 'Fifth Third Arena renovation',
    category: 'Education',
    description: 'Renovated the university basketball arena ahead of schedule while incorporating $14 million of additional work.',
    longDescription: 'Skanska managed the transformative renovation of the University of Cincinnati’s Fifth Third Arena. The team completed the 12,000-seat collegiate basketball venue ahead of schedule while seamlessly absorbing $14 million in additional scope enhancements.',
    location: 'Cincinnati, Ohio, USA',
    status: 'Completed',
    completionYear: 2018,
    image: fifthThirdArenaImg,
    greenMetrics: {
      leedRating: 'LEED Gold Targeting Campus Standard',
      carbonReduction: 'Structural shell reuse avoided demolition carbon',
      waterSaved: 'High-efficiency arena plumbing fixtures'
    },
    featured: false,
    country: 'United States',
    sector: 'Education',
    subSector: 'Collegiate Arena Modernization',
    budget: '~$87 Million',
    timeline: '2017–2018',
    contractor: 'Skanska USA Building / Megen Construction JV',
    subContractor: 'Populous / Moody Engineering',
    overview: 'Complete interior and concourse overhaul of the University of Cincinnati’s flagship basketball and volleyball arena, creating a 360-degree lower bowl, upper concourse ribbon, new club seating, and expanded locker rooms.',
    scopeOfWork: [
      'Demolition and reconstruction of seating bowl to create a 360-degree fan experience',
      'New upper-level concourse, suites, and Bearcats club lounges',
      'Upgraded scoreboard rigging, acoustics, and sports broadcast lighting',
      'Integration of $14 million in owner-requested athletic facility enhancements'
    ],
    engineeringChallenges: [
      'Compressing a full arena rebuild into a tight 20-month off-campus sports window',
      'Working inside an existing structural roof shell on a congested urban campus'
    ],
    ourSolution: [
      'Pull-planning and lean scheduling that absorbed $14M in extra scope while finishing early',
      'Retaining the primary roof structure to reduce waste, cost, and schedule risk'
    ],
    architecturalIntent: [
      'Intimate, high-energy 360-degree seating bowl bringing fans closer to the court',
      'Campus-facing glass lobbies and Bearcat athletic heritage displays'
    ],
    esgMetricsList: [
      { category: 'Adaptive Reuse', details: 'Preserved existing structural shell and foundations, dramatically reducing embodied carbon' },
      { category: 'Energy Efficiency', details: 'All-LED arena sports lighting and upgraded variable-air-volume HVAC' }
    ],
    projectOutcome: 'Delivered ahead of schedule for the 2018–19 basketball season with $14 million in added upgrades seamlessly integrated.'
  },
  {
    id: 'petrocelli-surgical-pavilion',
    title: 'Petrocelli Surgical Pavilion',
    category: 'Healthcare',
    description: 'Completed a pavilion for Northwell Health at North Shore University Hospital, expanding facilities for cardiac surgery, neurosurgery and transplantation.',
    longDescription: 'Skanska constructed the state-of-the-art Petrocelli Surgical Pavilion for Northwell Health at North Shore University Hospital in Manhasset, New York. The seven-story, 288,000-square-foot tower dramatically expands capacity for cardiac surgery, neurosurgery, transplant care, and intensive care.',
    location: 'Manhasset, New York, USA',
    status: 'Completed',
    completionYear: 2024,
    image: petrocelliSurgicalImg,
    greenMetrics: {
      leedRating: 'High-Efficiency Clinical Facility',
      carbonReduction: 'High-performance curtain wall & energy-recovery HVAC',
      waterSaved: 'Low-flow clinical water management systems'
    },
    featured: false,
    country: 'United States',
    sector: 'Healthcare',
    subSector: 'Surgical & Critical Care Pavilion',
    budget: '~$560 Million',
    timeline: '2020–2024',
    contractor: 'Skanska USA Building',
    subContractor: 'CannonDesign / Shen Milsom & Wilke',
    overview: 'A 288,000-square-foot, seven-story surgical pavilion featuring 18 operating rooms—including advanced hybrid and neurosurgical suites—and 132 intensive care beds serving Long Island and the greater New York region.',
    scopeOfWork: [
      'Construction of 18 state-of-the-art operating rooms and hybrid surgical suites',
      'Build-out of 132 private intensive care and critical care patient rooms',
      'Structural steel erection and high-performance glass facade over active hospital campus',
      'Integration of medical gases, imaging shielding, and emergency backup power plants'
    ],
    engineeringChallenges: [
      'Constructing a complex surgical tower directly connected to an active Level I Trauma Center',
      'Maintaining strict infection control (ICRA), vibration limits, and zero utility interruptions'
    ],
    ourSolution: [
      'Modular MEP corridor racks prefabricated off-site for rapid, clean installation',
      'Continuous acoustic, dust, and vibration telemetry protecting nearby live operating rooms'
    ],
    architecturalIntent: [
      'Daylit clinical corridors and private ICU rooms engineered for patient healing',
      'Seamless vertical and bridge connectivity to the existing hospital campus'
    ],
    esgMetricsList: [
      { category: 'Indoor Air Quality', details: 'Hospital-grade HEPA air filtration and low-VOC clinical interior finishes' },
      { category: 'Thermal Envelope', details: 'Triple-glazed curtain wall minimizing heating and cooling loads' }
    ],
    projectOutcome: 'Expanded North Shore University Hospital’s surgical and critical care capacity, establishing a regional center of excellence for cardiac, neuro, and transplant surgery.'
  },
  {
    id: '121-seaport',
    title: '121 Seaport',
    category: 'Commercial',
    description: 'Developed and built a 17-story elliptical office building. The 400,300-square-foot property includes 58,000 square feet of retail.',
    longDescription: 'Developed and constructed by Skanska, 121 Seaport is a landmark 17-story elliptical office and retail tower in Boston’s Seaport District. Covering 400,300 square feet including 58,000 square feet of ground-floor retail, the building achieved LEED Platinum certification through chilled-beam HVAC and smart envelope engineering.',
    location: 'Boston, Massachusetts, USA',
    status: 'Completed',
    completionYear: 2018,
    image: seaport121Img,
    greenMetrics: {
      leedRating: 'LEED Platinum (Certified)',
      carbonReduction: 'Active chilled beams & high-efficiency curtain wall cut HVAC loads',
      waterSaved: 'Rainwater harvesting & low-flow fixtures save ~40% potable water'
    },
    featured: false,
    country: 'United States',
    sector: 'Commercial',
    subSector: 'High-Performance Office & Retail',
    budget: '~$455 Million',
    timeline: '2015–2018',
    contractor: 'Skanska USA Commercial Development & USA Building',
    subContractor: 'CBT Architects / The Green Engineer',
    overview: '121 Seaport’s distinctive 17-story elliptical floor plate maximizes perimeter daylighting while reducing wind shear and solar heat gain across its 400,300 sq ft of Class A office and 58,000 sq ft of retail.',
    scopeOfWork: [
      'Development and construction of a 17-story elliptical steel-and-glass tower',
      '58,000 sq ft two-level retail podium and landscaped Harbor Way promenade',
      'Installation of active chilled-beam mechanical systems and rooftop amenity terrace',
      'Below-grade parking and resilient coastal flood-elevation infrastructure'
    ],
    engineeringChallenges: [
      'Executing complex curved curtain-wall geometry on an elliptical structural footprint',
      'Building in coastal marine soils with climate-resilient flood protection measures'
    ],
    ourSolution: [
      'Parametric BIM modeling to fabricate curved facade mullions and offset structural steel',
      'Elevated critical mechanical systems above projected sea-level storm surge thresholds'
    ],
    architecturalIntent: [
      'Aerodynamic elliptical silhouette offering 360-degree harbor and skyline views',
      'Column-free cornerless floor plates maximizing workplace flexibility'
    ],
    esgMetricsList: [
      { category: 'LEED Standard', details: 'LEED Platinum Certified (BD+C: Core & Shell)' },
      { category: 'Energy Performance', details: 'Active chilled-beam system with energy-recovery wheels' },
      { category: 'Urban Connectivity', details: 'Direct access to Harbor Way pedestrian greenway and Silver Line transit' }
    ],
    projectOutcome: 'Became one of Boston Seaport’s signature sustainable office landmarks and achieved full commercial lease-up prior to sale.'
  },
  {
    id: '101-seaport',
    title: '101 Seaport',
    category: 'Commercial',
    description: 'Developed and built PwC’s New England headquarters, a LEED Platinum, 17-story office building covering 459,000 square feet.',
    longDescription: 'Developed and built by Skanska, 101 Seaport serves as PwC’s New England headquarters in Boston. The 17-story, 459,000-square-foot Class A office and retail tower earned LEED Platinum certification and helped anchor the transformation of Seaport Square.',
    location: 'Boston, Massachusetts, USA',
    status: 'Completed',
    completionYear: 2016,
    image: seaport101Img,
    greenMetrics: {
      leedRating: 'LEED Platinum (Certified)',
      carbonReduction: '30%+ energy savings above baseline code',
      waterSaved: '35%+ indoor water use reduction via high-efficiency fixtures'
    },
    featured: false,
    country: 'United States',
    sector: 'Commercial',
    subSector: 'Corporate Headquarters',
    budget: '~$450 Million',
    timeline: '2013–2016',
    contractor: 'Skanska USA Commercial Development & USA Building',
    subContractor: 'CBT Architects / McNamara Salvia',
    overview: 'A 17-story, 459,000-square-foot mixed-use corporate tower housing PwC’s New England headquarters along with street-level retail and Harbor Way public realm improvements.',
    scopeOfWork: [
      'Full development and construction of 17-story commercial office tower (459,000 sq ft)',
      'Custom collaborative headquarters build-out for PwC',
      'Street-level retail storefronts and public plaza landscaping',
      'High-efficiency chilled-water and daylight-harvesting controls'
    ],
    engineeringChallenges: [
      'Deep foundation slurry-wall excavation in filled coastal land near Boston Harbor',
      'Integrating high-density occupant trading and collaboration floors with LEED Platinum targets'
    ],
    ourSolution: [
      'Slurry-wall foundation system tied into bedrock with marine groundwater monitoring',
      'Underfloor air distribution and daylight-dimming lighting sensors throughout office floors'
    ],
    architecturalIntent: [
      'Sculpted glass facade paired with warm stone podium activating Seaport Boulevard',
      '20,000+ sq ft of landscaped public outdoor plaza'
    ],
    esgMetricsList: [
      { category: 'LEED Standard', details: 'LEED Platinum Certified' },
      { category: 'Green Transit', details: 'Bike storage, shower facilities, and direct proximity to MBTA Silver Line' }
    ],
    projectOutcome: 'Delivered PwC’s flagship regional headquarters on schedule, catalyzing sustainable commercial growth across Boston’s Seaport District.'
  },
  {
    id: 'watermark-seaport',
    title: 'Watermark Seaport',
    category: 'Commercial',
    description: 'Delivered housing with Twining Properties in the Seaport District, pairing an apartment tower with a separate loft building.',
    longDescription: 'Developed by Skanska in partnership with Twining Properties, Watermark Seaport introduced 346 modern residential units and ground-floor retail to Boston’s Seaport District. The project pairs a 17-story residential tower with a complementary 6-story loft building.',
    location: 'Boston, Massachusetts, USA',
    status: 'Completed',
    completionYear: 2016,
    image: watermarkSeaportImg,
    greenMetrics: {
      leedRating: 'LEED Gold (Certified)',
      carbonReduction: 'High-efficiency VRF residential HVAC & Energy Star appliances',
      waterSaved: 'Low-flow fixtures and drought-tolerant terrace landscaping'
    },
    featured: false,
    country: 'United States',
    sector: 'Commercial',
    subSector: 'Mixed-Use Residential',
    budget: '~$200 Million',
    timeline: '2014–2016',
    contractor: 'Skanska USA Commercial Development / Twining Properties',
    subContractor: 'ADD Inc. (Stantec) / Copley Wolff',
    overview: 'Watermark Seaport delivers 346 apartments and ~25,000 sq ft of street-level retail across two distinct residential buildings: a sleek 17-story tower and an industrial-inspired 6-story loft structure connected by public courtyards.',
    scopeOfWork: [
      'Construction of a 17-story high-rise apartment tower and adjacent 6-story loft building',
      'Ground-floor retail spaces, resident innovation labs, and rooftop sky-deck amenities',
      'Public pedestrian greenway linking residential housing to Seaport offices'
    ],
    engineeringChallenges: [
      'Coordinating two distinct structural systems (high-rise tower and mid-rise loft) over shared podium foundations',
      'Tight urban staging amid simultaneous Seaport District infrastructure builds'
    ],
    ourSolution: [
      'Unified below-grade structural podium with phased vertical construction sequencing',
      'Prefabricated unitized window-wall facade accelerating building dry-in'
    ],
    architecturalIntent: [
      'Contrasting glass-and-metal tower balanced with brick-and-industrial loft aesthetic',
      'Walkable neighborhood integration with retail and landscaped courtyards'
    ],
    esgMetricsList: [
      { category: 'LEED Standard', details: 'LEED Gold Certified Multifamily Development' },
      { category: 'Urban Mobility', details: 'EV charging bays, Hubway bike integration, and walkability focus' }
    ],
    projectOutcome: 'Created a vibrant 24/7 residential community in Boston’s Seaport District, achieving rapid lease-up and LEED Gold certification.'
  },
  {
    id: '150-second-street',
    title: '150 Second Street',
    category: 'Commercial',
    description: 'Developed and built flexible life-science facilities for the biotechnology and research cluster in Kendall Square.',
    longDescription: 'Developed and constructed by Skanska in Cambridge, Massachusetts, 150 Second Street provides 123,000 square feet of flexible laboratory and office space in the heart of the Kendall Square life-science cluster. It became New England’s first speculative commercial laboratory building to achieve LEED Platinum certification.',
    location: 'Cambridge, Massachusetts, USA',
    status: 'Completed',
    completionYear: 2012,
    image: secondStreet150Img,
    greenMetrics: {
      leedRating: 'LEED Platinum (Certified)',
      carbonReduction: 'Heat-recovery chillers & high-efficiency lab fume hoods',
      waterSaved: '30%+ water use reduction via ultra-low-flow fixtures'
    },
    featured: false,
    country: 'United States',
    sector: 'Commercial',
    subSector: 'Life Sciences & Biotechnology Lab',
    budget: '~$95 Million',
    timeline: '2011–2012',
    contractor: 'Skanska USA Commercial Development & USA Building',
    subContractor: 'Elkus Manfredi Architects',
    overview: 'A three-story, 123,200-square-foot purpose-built life-science building engineered with heavy structural floor capacities, high floor-to-floor heights, and modular MEP risers for biotech tenants.',
    scopeOfWork: [
      'Development and construction of a 123,200 sq ft core-and-shell biotech laboratory',
      'High-capacity rooftop mechanical penthouse for lab air-handling and exhaust',
      'Flexible lab-ready utility infrastructure supporting genetics and oncology R&D'
    ],
    engineeringChallenges: [
      'Achieving LEED Platinum energy performance despite high air-change rates required by wet laboratories',
      'Delivering flexible structural vibration performance on a compact urban parcel'
    ],
    ourSolution: [
      'Enthalpy wheel energy recovery systems recapturing exhaust heat from lab air streams',
      'Variable-air-volume fume hood controls paired with daylighting louvers'
    ],
    architecturalIntent: [
      'Modern terracotta and glass curtain wall harmonizing with East Cambridge industrial heritage',
      'Large flexible floor plates adaptable to multi-tenant R&D suites'
    ],
    esgMetricsList: [
      { category: 'LEED Standard', details: 'LEED v3 Platinum Certified — New England’s first speculative LEED Platinum lab' },
      { category: 'Energy Recovery', details: 'High-efficiency lab air-handling reducing fan and thermal energy intensity' }
    ],
    projectOutcome: 'Rapidly leased to leading genomics and therapeutics pioneers (including Foundation Medicine and bluebird bio), validating sustainable spec lab development.'
  },
  {
    id: 'stone34',
    title: 'Stone34',
    category: 'Commercial',
    description: 'Developed and built an office property beside a major running trail, the first project in Seattle’s Deep Green Pilot Program.',
    longDescription: 'Developed and built by Skanska, Stone34 is a pioneering 130,000-square-foot commercial office and retail building along Seattle’s Burke-Gilman Trail. As the inaugural project in Seattle’s Living Building / Deep Green Pilot Program, it dramatically cut energy and water consumption well below regional baselines.',
    location: 'Seattle, Washington, USA',
    status: 'Completed',
    completionYear: 2014,
    image: stone34Img,
    greenMetrics: {
      leedRating: 'LEED Platinum & Seattle Deep Green Pilot',
      carbonReduction: '75%+ energy reduction vs. national average office building',
      waterSaved: 'Rainwater cistern captures ~75% of annual water demand'
    },
    featured: false,
    country: 'United States',
    sector: 'Commercial',
    subSector: 'Deep Green Office Development',
    budget: '~$55 Million',
    timeline: '2012–2014',
    contractor: 'Skanska USA Commercial Development & USA Building',
    subContractor: 'LMN Architects / DCI Engineers',
    overview: 'Five-story, 130,000-square-foot headquarters-grade building in Seattle’s Wallingford/Fremont corridor featuring rainwater harvesting, hydronic thermal exchange, and direct bike-commuter integration with the Burke-Gilman Trail.',
    scopeOfWork: [
      'Construction of five-story structural concrete and timber-accented office building',
      'Installation of a 50,000-gallon rainwater cistern for non-potable plumbing and irrigation',
      'Hydronic heating/cooling plant with energy-recovery radiant ceilings',
      'Edible rooftop and plaza landscaping plus bike locker/shower hub'
    ],
    engineeringChallenges: [
      'Meeting Seattle’s strict Deep Green Pilot Program targets for 75% energy and water cuts',
      'Managing high-volume urban trail pedestrian/cyclist safety along the construction frontage'
    ],
    ourSolution: [
      'Automated natural ventilation louvers coupled with radiant hydronic slabs',
      'Graywater and rainwater treatment loop eliminating potable water use for toilets and landscaping'
    ],
    architecturalIntent: [
      'Biophilic courtyard terraced toward the Burke-Gilman Trail with edible plant species',
      'Operable facade shading fins tuned to Lake Union solar angles'
    ],
    esgMetricsList: [
      { category: 'Deep Green Pilot', details: 'First completed project under Seattle’s Deep Green Pilot Program' },
      { category: 'LEED Standard', details: 'LEED Platinum Certified' },
      { category: 'Water Self-Sufficiency', details: '75% reduction in potable water via 50,000-gallon rainwater cistern' }
    ],
    projectOutcome: 'Became Brooks Running’s global headquarters and a nationally recognized benchmark for ultra-low-energy commercial development.'
  },
  {
    id: '400-fairview',
    title: '400 Fairview',
    category: 'Commercial',
    description: 'Developed and built a 14-story South Lake Union property with 321,900 square feet of offices and 17,100 square feet of street-level retail.',
    longDescription: 'Developed and built by Skanska in Seattle’s South Lake Union innovation district, 400 Fairview is a 14-story, LEED Gold mixed-use building comprising 321,900 square feet of office space and 17,100 square feet of curated local retail in a vibrant market hall.',
    location: 'Seattle, Washington, USA',
    status: 'Completed',
    completionYear: 2015,
    image: fairview400Img,
    greenMetrics: {
      leedRating: 'LEED Gold (Certified)',
      carbonReduction: 'High-efficiency VRF climate zones & daylight harvesting',
      waterSaved: 'Rainwater-fed landscaping & low-flow water fixtures'
    },
    featured: false,
    country: 'United States',
    sector: 'Commercial',
    subSector: 'Mixed-Use Office & Market Hall',
    budget: '~$160 Million',
    timeline: '2013–2015',
    contractor: 'Skanska USA Commercial Development & USA Building',
    subContractor: 'SkB Architects / Magnusson Klemencic Associates',
    overview: 'A 14-story architectural anchor in South Lake Union delivering 321,900 sq ft of collaborative workspace and 17,100 sq ft of ground-floor retail market stalls, rooftop terraces, and end-of-trip commuter amenities.',
    scopeOfWork: [
      'Core-and-shell construction of 14-story steel-and-glass office tower',
      '17,100 sq ft artisan market hall retail podium along Fairview Avenue',
      'Landscaped rooftop amenity deck overlooking Lake Union',
      'Four-level subterranean parking and bicycle commuter hub'
    ],
    engineeringChallenges: [
      'Deep shoring and excavation in dense South Lake Union utility corridors',
      'Integrating diverse restaurant kitchen exhaust and retail utilities within a Class A office podium'
    ],
    ourSolution: [
      'Modular MEP riser zoning separating retail culinary ventilation from high-efficiency office HVAC',
      '3D BIM coordination accelerating steel and curtain-wall installation'
    ],
    architecturalIntent: [
      'Stepped massing with outdoor sky terraces and warm timber interior accents',
      'Transparent ground-floor market hall activating neighborhood street life'
    ],
    esgMetricsList: [
      { category: 'LEED Standard', details: 'LEED Gold Certified (BD+C: Core & Shell)' },
      { category: 'Active Commuting', details: '160+ secure bike stalls, repair station, and streetcar adjacency' }
    ],
    projectOutcome: 'Secured Tommy Bahama’s global headquarters as anchor tenant and became one of South Lake Union’s premier commercial assets.'
  },
  {
    id: '2-plus-u',
    title: '2+U',
    category: 'Commercial',
    description: 'Developed and built a downtown office tower with public space connecting surrounding neighborhoods to the waterfront.',
    longDescription: 'Developed and built by Skanska at Second Avenue and University Street in downtown Seattle, 2+U is a 38-story, 686,000-square-foot Class A office tower uniquely elevated 85 feet above the street to create an open-air urban village linking downtown to the Seattle waterfront.',
    location: 'Seattle, Washington, USA',
    status: 'Completed',
    completionYear: 2019,
    image: twoPlusUImg,
    greenMetrics: {
      leedRating: 'LEED Platinum (Certified)',
      carbonReduction: 'DOAS HVAC + energy recovery reducing energy use ~35%',
      waterSaved: 'Low-flow fixtures & stormwater bio-filtration plazas'
    },
    featured: false,
    country: 'United States',
    sector: 'Commercial',
    subSector: 'High-Rise Urban Office & Civic Plaza',
    budget: '~$450 Million',
    timeline: '2016–2019',
    contractor: 'Skanska USA Commercial Development & USA Building',
    subContractor: 'Pickard Chilton / Kendall/Heaton Associates',
    overview: 'Lifted on dramatic V-shaped columns 85 feet above street level, 2+U creates a 24,000-square-foot covered public arts plaza and amphitheater bridging Seattle’s central business district to the newly revitalized waterfront.',
    scopeOfWork: [
      'Construction of a 38-story, 686,000 sq ft LEED Platinum office tower',
      'Engineering of dramatic 85-foot clear-span elevated structural transfer podium',
      '24,000 sq ft public plaza, retail pavilions, and cultural performance amphitheater',
      'Dedicated outdoor air system (DOAS) and smart building telemetry'
    ],
    engineeringChallenges: [
      'Supporting 38 stories of tower weight on sculpted perimeter V-columns to preserve an open public plaza below',
      'Deep seismic bracing and urban excavation next to historic downtown buildings'
    ],
    ourSolution: [
      'Custom high-strength concrete and composite steel-plate shear wall core paired with monumental V-struts',
      'Off-site steel node fabrication verified via laser scanning prior to crane erection'
    ],
    architecturalIntent: [
      'Lifted urban village concept maximizing daylight, pedestrian permeability, and waterfront views',
      'Biophilic outdoor terraces carved into upper tower floors'
    ],
    esgMetricsList: [
      { category: 'LEED Standard', details: 'LEED Platinum Certified' },
      { category: 'Civic Connectivity', details: '24,000 sq ft weather-protected pedestrian commons connecting downtown to the waterfront' }
    ],
    projectOutcome: 'Reshaped downtown Seattle’s skyline and civic realm while attracting major technology tenants including Dropbox and Indeed.'
  },
  {
    id: 'the-eight',
    title: 'The Eight',
    category: 'Commercial',
    description: 'Developed and built a downtown office tower, Skanska’s sixth commercial development in the greater Seattle area.',
    longDescription: 'Completed in 2024, The Eight is a 25-story, 540,000-square-foot Class A office and retail tower in downtown Bellevue, Washington—marking Skanska’s sixth commercial development in the greater Seattle region. Built with low-carbon concrete and targeting LEED Platinum, it sets a new standard for Pacific Northwest sustainable skyscrapers.',
    location: 'Bellevue, Washington, USA',
    status: 'Completed',
    completionYear: 2024,
    image: theEightImg,
    greenMetrics: {
      leedRating: 'LEED Platinum & Fitwel Certified',
      carbonReduction: 'Low-carbon concrete mix cuts structural embodied carbon',
      renewableEnergy: '100% fossil-fuel-free all-electric building heating'
    },
    featured: false,
    country: 'United States',
    sector: 'Commercial',
    subSector: 'All-Electric High-Rise Office',
    budget: '~$500 Million',
    timeline: '2021–2024',
    contractor: 'Skanska USA Commercial Development & USA Building',
    subContractor: 'Pickard Chilton',
    overview: 'Standing 25 stories tall at NE 8th Street in downtown Bellevue, The Eight delivers ~540,000 sq ft of high-performance workplace, a standalone mass-timber-accented retail pavilion, and 7,000 sq ft of landscaped public plazas.',
    scopeOfWork: [
      'Construction of 25-story office tower and 11,000 sq ft standalone retail pavilion',
      'All-electric heat-pump central plant eliminating on-site fossil fuel combustion',
      'Deployment of Embodied Carbon in Construction Calculator (EC3) low-carbon concrete mixes',
      'Private outdoor balconies on multiple levels and top-floor rooftop deck'
    ],
    engineeringChallenges: [
      'Eliminating natural gas heating in a 540,000 sq ft tower while maintaining rapid winter warm-up performance',
      'Reducing concrete embodied carbon without slowing high-rise floor-cycle curing times'
    ],
    ourSolution: [
      'Heat-recovery chiller and heat-pump architecture coupled with triple-pane low-iron glazing',
      'Custom EC3-verified low-carbon concrete formulations optimized with supplementary cementitious materials'
    ],
    architecturalIntent: [
      'Sculpted faceted glass facade maximizing daylight penetration across deep floor plates',
      'Warm mass-timber interior ceiling accents and seamless connection to Bellevue’s Grand Connection'
    ],
    esgMetricsList: [
      { category: 'All-Electric', details: '100% fossil-fuel-free operational heating and domestic hot water' },
      { category: 'LEED & Wellness', details: 'LEED Platinum, WiredScore Platinum, and Fitwel 3-Star certified' }
    ],
    projectOutcome: 'Anchored Bellevue’s booming technology corridor with one of the lowest-carbon, healthiest commercial office towers in the Pacific Northwest.'
  },
  {
    id: '3009-post-oak',
    title: '3009 Post Oak',
    category: 'Commercial',
    description: 'Developed and built a 20-story, 302,500-square-foot office building in Houston’s Galleria district.',
    longDescription: 'Developed and built by Skanska in Houston’s Uptown/Galleria district, 3009 Post Oak (also known as West Memorial Place / Post Oak commercial tower) is a 20-story, 302,500-square-foot Class A office building achieving LEED Platinum certification with high-efficiency glazing and stormwater detention.',
    location: 'Houston, Texas, USA',
    status: 'Completed',
    completionYear: 2013,
    image: postOak3009Img,
    greenMetrics: {
      leedRating: 'LEED Platinum (Certified)',
      carbonReduction: 'Solar-reflective curtain wall cuts cooling demand in Texas heat',
      waterSaved: '35%+ indoor water savings & native drought-tolerant landscaping'
    },
    featured: false,
    country: 'United States',
    sector: 'Commercial',
    subSector: 'High-Rise Office Tower',
    budget: '~$115 Million',
    timeline: '2011–2013',
    contractor: 'Skanska USA Commercial Development & USA Building',
    subContractor: 'Gensler / Walter P Moore',
    overview: 'A 20-story, 302,500-square-foot Class A office building positioned along Post Oak Boulevard in Houston’s Galleria district, featuring an integrated parking podium, green roof terraces, and floor-to-ceiling views.',
    scopeOfWork: [
      'Construction of 20-story office tower with 302,500 sq ft of leasable Class A space',
      'Integrated multi-level structured parking podium wrapped in architectural screening',
      'High-efficiency HVAC and automated daylighting controls'
    ],
    engineeringChallenges: [
      'Mitigating intense Gulf Coast solar heat gain across an all-glass office facade',
      'Designing storm-resilient site drainage in Houston’s flat coastal plain'
    ],
    ourSolution: [
      'Low-emissivity double-pane insulated glazing paired with exterior solar fin shading',
      'Subsurface stormwater detention vault preventing peak runoff surges'
    ],
    architecturalIntent: [
      'Clean contemporary glass-and-precast tower framing Post Oak Boulevard',
      'Column-free 25,000 sq ft typical office floor plates'
    ],
    esgMetricsList: [
      { category: 'LEED Standard', details: 'LEED Platinum Certified' },
      { category: 'Energy Efficiency', details: 'Energy Star rated building envelope and chilled-water cooling systems' }
    ],
    projectOutcome: 'Delivered ahead of lease demand in Uptown Houston and subsequently sold to institutional investors as a trophy LEED Platinum asset.'
  },
  {
    id: 'bank-of-america-tower-houston',
    title: 'Bank of America Tower',
    category: 'Commercial',
    description: 'The 35-story, 780,000-square-foot tower includes the Understory retail and gathering space, with five pedestrian tunnel connections.',
    longDescription: 'Developed and constructed by Skanska in downtown Houston, the 35-story, 780,000-square-foot Bank of America Tower (originally Capitol Tower) is one of Texas’s most sustainable skyscrapers. It features the 35,000-square-foot Understory culinary and gathering hub, five downtown tunnel connections, and LEED Platinum certification.',
    location: 'Houston, Texas, USA',
    status: 'Completed',
    completionYear: 2019,
    image: bankOfAmericaHoustonImg,
    greenMetrics: {
      leedRating: 'LEED v4 Platinum (Certified)',
      carbonReduction: '32%+ energy savings via underfloor air & daylighting',
      waterSaved: '35,000-gallon rainwater cistern for irrigation & cooling towers'
    },
    featured: false,
    country: 'United States',
    sector: 'Commercial',
    subSector: 'Downtown Skyscraper & Civic Hub',
    budget: '~$370 Million',
    timeline: '2016–2019',
    contractor: 'Skanska USA Commercial Development & USA Building',
    subContractor: 'Gensler / Walter P Moore',
    overview: 'A 35-story, 780,000-square-foot Class A skyscraper integrating an expansive 35,000-square-foot subterranean-to-street retail atrium ("Understory") connected directly to five branches of Houston’s downtown pedestrian tunnel network.',
    scopeOfWork: [
      'Construction of 35-story Class A office tower with 12-story structured parking podium',
      'Excavation and build-out of Understory culinary hall and 5 pedestrian tunnel links',
      'Sky-lobby amenities, fitness center, conference center, and green roof terrace',
      'Rainwater harvesting system and Energy Recovery Ventilators (ERV)'
    ],
    engineeringChallenges: [
      'Excavating and tying five active downtown pedestrian tunnel connections into a new high-rise foundation',
      'Surviving Hurricane Harvey flood events mid-construction with zero structural damage'
    ],
    ourSolution: [
      'Subsurface flood-gate barriers and elevated critical switchgear protecting against 500-year flood levels',
      '35,000-gallon rainwater capture tank integrated directly into cooling-tower make-up water'
    ],
    architecturalIntent: [
      'Sculpted glass facade crowned with an illuminated beacon on the Houston skyline',
      'Monumental 40-foot-tall Understory atrium bringing natural daylight 35 feet underground'
    ],
    esgMetricsList: [
      { category: 'LEED Standard', details: 'First LEED v4 Platinum Core & Shell tower in Houston' },
      { category: 'Water Resilience', details: '35,000-gallon rainwater cistern reduces municipal water demand by ~45%' }
    ],
    projectOutcome: 'Redefined downtown Houston’s commercial core as an architectural, culinary, and sustainability landmark.'
  },
  {
    id: '9000-wilshire',
    title: '9000 Wilshire',
    category: 'Commercial',
    description: 'Developed and built Skanska’s first Los Angeles-market office project, designed to take advantage of year-round daylight.',
    longDescription: 'Completed in 2023, 9000 Wilshire in Beverly Hills marks Skanska’s first commercial office development in the Greater Los Angeles market. The four-story, 51,000-square-foot boutique building maximizes Southern California’s year-round daylight with expansive glass facades, landscaped terraces, and LEED Gold performance.',
    location: 'Beverly Hills, California, USA',
    status: 'Completed',
    completionYear: 2023,
    image: wilshire9000Img,
    greenMetrics: {
      leedRating: 'LEED Gold & Fitwel Certified',
      carbonReduction: 'High-efficiency HVAC & solar-ready rooftop design',
      waterSaved: 'Drought-tolerant California native terrace landscaping'
    },
    featured: false,
    country: 'United States',
    sector: 'Commercial',
    subSector: 'Boutique Creative Office',
    budget: '~$75 Million',
    timeline: '2020–2023',
    contractor: 'Skanska USA Commercial Development & USA Building',
    subContractor: 'Neil M. Denari Architects (NMDA)',
    overview: 'A four-story, 51,000-square-foot architectural boutique office building on Wilshire Boulevard, featuring floor-to-ceiling glazing, private outdoor terraces on every floor, and subterranean parking.',
    scopeOfWork: [
      'Construction of a 4-story architectural steel-and-glass office building',
      'Multi-level subterranean parking garage in dense Wilshire Boulevard corridor',
      'Wrap-around landscaped balconies and rooftop terrace spaces',
      'Smart building access, EV charging infrastructure, and indoor-outdoor workspaces'
    ],
    engineeringChallenges: [
      'Excavating deep subterranean parking along busy Wilshire Boulevard with zero lane closures',
      'Fabricating precision cantilevered balcony steel and bespoke white architectural cladding'
    ],
    ourSolution: [
      'Precision BIM shop drawings for custom curved and angled facade panels',
      'Zero-lot-line shoring and night-hour material deliveries minimizing Beverly Hills traffic impact'
    ],
    architecturalIntent: [
      'Sculptural white-and-glass facade capturing Southern California daylight from three exposures',
      'Seamless indoor-outdoor terrace integration designed for post-pandemic creative tenants'
    ],
    esgMetricsList: [
      { category: 'LEED & Wellness', details: 'LEED Gold and Fitwel certified workplace environment' },
      { category: 'Clean Mobility', details: 'EV charging stations and bicycle commuter facilities' }
    ],
    projectOutcome: 'Marked Skanska’s successful entry into the Los Angeles commercial market and achieved full occupancy and institutional sale.'
  },
  {
    id: '30-st-mary-axe',
    title: '30 St Mary Axe (The Gherkin)',
    category: 'Commercial',
    description: 'Constructed the office tower on the former Baltic Exchange site. Work included piling, structural engineering, steel decking and building services.',
    longDescription: 'Constructed by Skanska UK on the historic Baltic Exchange site in the City of London, 30 St Mary Axe—universally known as The Gherkin—is one of the world’s most iconic sustainable skyscrapers. Skanska delivered piling, structural engineering, steel decking, and building services for the 41-story diagrid tower.',
    location: 'London, United Kingdom',
    status: 'Completed',
    completionYear: 2004,
    image: gherkinImg,
    greenMetrics: {
      leedRating: 'BREEAM & Pioneering Bioclimatic Design',
      carbonReduction: 'Spiral lightwells & natural ventilation cut energy use ~50%',
      waterSaved: 'Water-efficient building services & rain collection'
    },
    featured: false,
    country: 'United Kingdom',
    sector: 'Commercial',
    subSector: 'Iconic High-Rise Office Tower',
    budget: '£138 Million (Construction Contract)',
    timeline: '2001–2004',
    contractor: 'Skanska UK',
    subContractor: 'Foster + Partners / Arup / Cementation Skanska',
    overview: 'Standing 180 meters (41 stories) tall in the City of London, 30 St Mary Axe features a revolutionary aerodynamic steel diagrid exoskeleton and six spiraling internal atria that act as natural ventilation lungs.',
    scopeOfWork: [
      'Deep rotary-bored piling on the historic Baltic Exchange footprint (Cementation Skanska)',
      'Erection of 10,000+ tonnes of curved structural steel diagrid framing',
      'Composite steel decking and central core construction',
      'Integrated mechanical, electrical, and smart facade building services'
    ],
    engineeringChallenges: [
      'Erecting a double-curved diagrid steel exoskeleton with zero internal corner columns',
      'Deep foundation piling through archaeological layers and London Underground proximity'
    ],
    ourSolution: [
      '2D-only curved steel nodes machined to millimeter tolerances for self-supporting diagrid rings',
      'Double-skin ventilated glass facade with automated blinds responding to solar sensors'
    ],
    architecturalIntent: [
      'Aerodynamic tapering form reducing downdraft winds on the public plaza below',
      'Crowning glass dome sky-lounge offering 360-degree panoramas of London'
    ],
    esgMetricsList: [
      { category: 'Bioclimatic Energy', details: 'Natural spiral atrium ventilation consumes ~50% less energy than conventional towers' },
      { category: 'Daylighting', details: 'Curved diamond glazing maximizes natural daylight across all 41 floors' }
    ],
    projectOutcome: 'Won the RIBA Stirling Prize and became an enduring global icon of sustainable high-rise engineering.'
  },
  {
    id: 'one-new-street-square',
    title: 'One New Street Square',
    category: 'Commercial',
    description: 'Built 25,500 m² of offices and supporting space for Land Securities near Farringdon station, with terraces on upper floors.',
    longDescription: 'Constructed by Skanska UK for Landsec (Land Securities) near Farringdon station in Midtown London, One New Street Square provides 25,500 m² of Grade A office and retail space across 13 stories, featuring stepped upper-floor roof terraces and BREEAM Excellent certification.',
    location: 'London, United Kingdom',
    status: 'Completed',
    completionYear: 2016,
    image: oneNewStreetSquareImg,
    greenMetrics: {
      leedRating: 'BREEAM Excellent (Certified)',
      carbonReduction: 'High-performance facade & CHP low-carbon energy',
      waterSaved: 'Rainwater harvesting & low-flow sanitaryware'
    },
    featured: false,
    country: 'United Kingdom',
    sector: 'Commercial',
    subSector: 'Grade A Urban Office',
    budget: '~£130 Million',
    timeline: '2014–2016',
    contractor: 'Skanska UK',
    subContractor: 'Robin Partington & Partners / Waterman Group',
    overview: 'A 13-story, 25,500 m² office development on Shoe Lane / New Street Square featuring stepped south-facing landscaped terraces on the upper floors and full-height glazing overlooking St Paul’s Cathedral.',
    scopeOfWork: [
      'Demolition of existing structure and deep basement foundation works',
      'Steel-frame superstructure construction across 13 stories (25,500 m²)',
      'Installation of unitized glass-and-limestone facade and stepped sky terraces',
      'MEP fit-out, commuter cycle hub, and BREEAM commissioning'
    ],
    engineeringChallenges: [
      'Building on a tightly constrained Midtown London site surrounded by occupied office towers',
      'Protecting protected St Paul’s Cathedral viewing corridors while maximizing floor space'
    ],
    ourSolution: [
      'Just-in-time logistics and off-site prefabricated MEP risers minimizing street deliveries',
      'Stepped terrace geometry aligning cleanly with City of London protected view corridors'
    ],
    architecturalIntent: [
      'Crisp Portland-stone-inspired fins paired with floor-to-ceiling low-iron glass',
      'Accessible green roof terraces providing tenant biodiversity and outdoor workspace'
    ],
    esgMetricsList: [
      { category: 'BREEAM Standard', details: 'BREEAM Excellent Certified' },
      { category: 'Biodiversity', details: 'Vegetated biodiverse roof terraces supporting urban pollinators' }
    ],
    projectOutcome: 'Pre-let in full to Deloitte prior to completion, establishing a flagship sustainable workplace near Farringdon Crossrail.'
  },
  {
    id: 'outernet-london',
    title: 'Outernet London',
    category: 'Commercial',
    description: 'Completed an immersive entertainment venue in the historic Denmark Street music district.',
    longDescription: 'Delivered by Skanska UK at St Giles Circus next to Tottenham Court Road, Outernet London is a groundbreaking immersive entertainment, live music, and mixed-use development preserving the historic character of Denmark Street ("Tin Pan Alley") while introducing the world’s largest high-resolution wrap-around LED atrium.',
    location: 'London, United Kingdom',
    status: 'Completed',
    completionYear: 2021,
    image: outernetLondonImg,
    greenMetrics: {
      leedRating: 'BREEAM Excellent (Certified)',
      carbonReduction: 'Energy-efficient LED media arrays & urban heritage reuse',
      waterSaved: 'Water-efficient civic venue and hotel systems'
    },
    featured: false,
    country: 'United Kingdom',
    sector: 'Commercial',
    subSector: 'Immersive Entertainment & Heritage Mixed-Use',
    budget: '~£250 Million (Construction Package)',
    timeline: '2016–2021',
    contractor: 'Skanska UK',
    subContractor: 'Orms / Cementation Skanska',
    overview: 'Situated above Tottenham Court Road Elizabeth line station, Outernet London combines the cavernous 2,000-capacity "HERE at Outernet" subterranean music venue, The Now Building digital media atrium, boutique hotel rooms, and restored Denmark Street recording studios.',
    scopeOfWork: [
      'Deep basement box excavation directly adjacent to London Underground and Crossrail tunnels',
      'Construction of a 2,000-capacity subterranean live music and events venue',
      'Structural steel support for four-story wrap-around 8K LED media screens',
      'Careful restoration and integration of Grade II-listed Denmark Street buildings'
    ],
    engineeringChallenges: [
      'Excavating four basement levels within meters of active Central, Northern, and Elizabeth line tunnels',
      'Acoustic isolation of a 2,000-seat music venue beneath luxury hotel suites and offices'
    ],
    ourSolution: [
      'Box-in-box acoustic isolation springs and double-slab structural separations',
      'Real-time ground movement monitoring safeguarding adjacent Underground running tunnels'
    ],
    architecturalIntent: [
      'High-tech digital streetscape celebrating London’s historic Denmark Street music legacy',
      'Seamless public pedestrian porosity between Oxford Street and Soho'
    ],
    esgMetricsList: [
      { category: 'Heritage Preservation', details: 'Restored historic 17th- and 19th-century Tin Pan Alley music townhouses' },
      { category: 'BREEAM Standard', details: 'BREEAM Excellent sustainable commercial & cultural performance' }
    ],
    projectOutcome: 'Became one of London’s most visited cultural destinations, welcoming millions of annual visitors to Denmark Street.'
  },
  {
    id: 'st-barts-royal-london-hospitals',
    title: 'St Bartholomew’s Hospital and The Royal London Hospital redevelopment',
    category: 'Healthcare',
    description: 'Modernised St Bartholomew’s and built The Royal London Hospital in Whitechapel under one Barts Health programme.',
    longDescription: 'In one of the UK’s largest healthcare redevelopment programmes, Skanska modernised historic St Bartholomew’s Hospital in Smithfield and constructed the brand-new Royal London Hospital in Whitechapel under a unified Barts Health NHS Trust programme completed in 2016.',
    location: 'London, United Kingdom',
    status: 'Completed',
    completionYear: 2016,
    image: stBartsRoyalLondonImg,
    greenMetrics: {
      leedRating: 'NEAT Excellent (NHS Environmental Assessment)',
      carbonReduction: 'Combined heat and power (CHP) energy centers',
      waterSaved: 'Hospital-wide water-saving clinical fixtures'
    },
    featured: false,
    country: 'United Kingdom',
    sector: 'Healthcare',
    subSector: 'Major Acute & Teaching Hospitals',
    budget: '~£1.1 Billion (Combined Programme)',
    timeline: '2006–2016',
    contractor: 'Skanska UK (Capital & Facilities Partner)',
    subContractor: 'HOK / Skanska Rashleigh Weatherfoil',
    overview: 'A decade-long dual-site hospital transformation delivering the 17-story Royal London Hospital with rooftop helipad in Whitechapel alongside the Barts Heart & Cancer Centre modernisation at the 900-year-old St Bartholomew’s site.',
    scopeOfWork: [
      'Construction of the 900-bed Royal London Hospital with rooftop trauma helipad',
      'Modernisation and new clinical wings at St Bartholomew’s Hospital (King George V & Heart Centre)',
      'Integration of MRI/CT suites, linear accelerators, and robotic pathology laboratories',
      'Preservation of Grade I-listed Gibbs Courtyard heritage buildings at Bart’s'
    ],
    engineeringChallenges: [
      'Delivering mega-scale hospital construction while both acute hospitals remained 100% operational',
      'Navigating strict archaeological and heritage protections in central London'
    ],
    ourSolution: [
      'Phased decant-and-rebuild strategy with zero interruption to emergency or cardiac care',
      'Modular bathroom pods and prefabricated MEP risers accelerating ward handovers'
    ],
    architecturalIntent: [
      'Bright, legible hospital atria maximizing natural daylight for patient recovery',
      'Respectful dialogue between contemporary glass facades and historic 18th-century stonework'
    ],
    esgMetricsList: [
      { category: 'Energy Centers', details: 'On-site CHP trigeneration plants supplying heat, power, and cooling' },
      { category: 'Heritage Stewardship', details: 'Preserved historic Grade I-listed James Gibbs healthcare buildings' }
    ],
    projectOutcome: 'Delivered world-class trauma, cardiac, and oncology care infrastructure serving millions of East and Central London residents.'
  },
  {
    id: 'walsall-manor-hospital',
    title: 'Walsall Manor Hospital redevelopment',
    category: 'Healthcare',
    description: 'Redeveloped the existing Manor Hospital site, adding clinical facilities.',
    longDescription: 'Under a 33-year Private Finance Initiative partnership, Skanska redeveloped Walsall Manor Hospital in the West Midlands, replacing outdated 1930s wards with modern inpatient wings, diagnostics, maternity suites, and surgical facilities.',
    location: 'Walsall, West Midlands, United Kingdom',
    status: 'Completed',
    completionYear: 2011,
    image: walsallManorImg,
    greenMetrics: {
      leedRating: 'NEAT / BREEAM Healthcare Compliant',
      carbonReduction: 'Energy-efficient building envelope & heat-recovery ventilation',
      waterSaved: 'Clinical water conservation controls'
    },
    featured: false,
    country: 'United Kingdom',
    sector: 'Healthcare',
    subSector: 'Acute District General Hospital',
    budget: '~£174 Million',
    timeline: '2007–2011',
    contractor: 'Skanska UK (Design, Build & FM Partner)',
    subContractor: 'Steffian Bradley Architects',
    overview: 'Comprehensive phased redevelopment of Walsall Manor Hospital adding modern acute inpatient wards, critical care units, diagnostic imaging suites, and maternity/neonatal facilities on an active hospital campus.',
    scopeOfWork: [
      'Design and construction of new acute ward wings and diagnostic treatment centers',
      'Construction of new emergency, maternity, and critical care departments',
      'Demolition of obsolete legacy buildings and campus landscape reconfiguration',
      'Long-term hard facilities management and lifecycle maintenance'
    ],
    engineeringChallenges: [
      'Keeping all emergency and inpatient hospital services operating seamlessly during staged demolitions',
      'Managing tight campus road access for ambulances alongside heavy construction traffic'
    ],
    ourSolution: [
      'Segregated construction haul routes and temporary link-bridge corridors',
      'Standardized modular clinical room layouts improving clinical workflow and build speed'
    ],
    architecturalIntent: [
      'Warm curved terracotta and glazed clinical wings creating a welcoming community hospital entrance',
      'Single-bed and small-bay wards optimizing infection control and daylighting'
    ],
    esgMetricsList: [
      { category: 'Waste Diversion', details: 'Over 90% of demolished legacy building masonry crushed and reused on-site' },
      { category: 'Thermal Efficiency', details: 'High-insulation clinical envelope lowering hospital heating demand' }
    ],
    projectOutcome: 'Modernised acute healthcare delivery for Walsall and surrounding West Midlands communities.'
  },
  {
    id: 'university-hospital-coventry',
    title: 'University Hospital Coventry',
    category: 'Healthcare',
    description: 'Participated in the private-finance partnership that delivered the hospital and consolidated acute-care services for Coventry and Warwickshire.',
    longDescription: 'Skanska delivered University Hospital Coventry under a major Private Finance Initiative (PFI) partnership, consolidating acute-care, trauma, and teaching hospital services for Coventry and Warwickshire into a 1,200-bed modern medical complex.',
    location: 'Coventry, West Midlands, United Kingdom',
    status: 'Completed',
    completionYear: 2006,
    image: coventryHospitalImg,
    greenMetrics: {
      leedRating: 'NHS Sustainable Healthcare Standard',
      carbonReduction: 'Centralized energy plant & high-efficiency clinical HVAC',
      waterSaved: 'Campus-wide water-saving clinical utilities'
    },
    featured: false,
    country: 'United Kingdom',
    sector: 'Healthcare',
    subSector: 'University Teaching Hospital',
    budget: '~£380 Million (Initial Capital)',
    timeline: '2002–2006',
    contractor: 'Skanska UK (PFI Construction Partner)',
    subContractor: 'Nightingale Associates',
    overview: 'A landmark 1,200-bed university teaching hospital integrating acute medicine, trauma surgery, a major cancer center, and Warwick Medical School clinical research facilities onto the Walsgrave campus.',
    scopeOfWork: [
      'Construction of 1,200-bed acute teaching hospital and 28 operating theatres',
      'Clinical sciences research wing for University of Warwick Medical School',
      'Emergency trauma center, maternity unit, and regional oncology center',
      'Campus road network, helipad, and multi-story parking structures'
    ],
    engineeringChallenges: [
      'Consolidating three legacy hospitals into one massive acute campus without care disruption',
      'Delivering complex radiation-shielded oncology bunkers and surgical HVAC systems on schedule'
    ],
    ourSolution: [
      'Parallel zone construction teams managing distinct clinical wings simultaneously',
      'Early mechanical commissioning and clinical staff familiarisation ahead of patient transfer'
    ],
    architecturalIntent: [
      'Light-filled central hospital street simplifying patient and visitor wayfinding',
      'Integration of landscaped therapeutic courtyards between ward fingers'
    ],
    esgMetricsList: [
      { category: 'Energy Efficiency', details: 'Central CHP energy generation and automated building management system' },
      { category: 'Consolidated Footprint', details: 'Replaced multiple energy-intensive legacy hospital estates with one unified hub' }
    ],
    projectOutcome: 'Consolidated acute care across Coventry and Warwickshire into one of the UK’s largest and most capable NHS teaching hospitals.'
  },
  {
    id: 'paddington-elizabeth-line-station',
    title: 'Paddington Elizabeth line station',
    category: 'Infrastructure',
    description: 'Delivered the underground station through a joint venture. Cementation Skanska undertook piling and foundation works.',
    longDescription: 'Constructed through the Costain Skanska joint venture (with deep piling by Cementation Skanska), the Paddington Elizabeth line station created a monumental 260-meter-long subterranean rail hub beneath Eastbourne Terrace, transforming capacity for West London and Heathrow rail commuters.',
    location: 'London, United Kingdom',
    status: 'Completed',
    completionYear: 2021,
    image: paddingtonElizabethImg,
    greenMetrics: {
      leedRating: 'CEEQUAL Excellent (Certified)',
      carbonReduction: 'Low-carbon sprayed concrete & rail modal shift from aviation/road',
      waterSaved: 'Recycled tunnel dewatering & low-flow station utilities'
    },
    featured: false,
    country: 'United Kingdom',
    sector: 'Infrastructure',
    subSector: 'Underground Metro & Rail Station',
    budget: '~£325 Million (Station Box & Fit-Out)',
    timeline: '2011–2021',
    contractor: 'Costain Skanska Joint Venture (CSJV)',
    subContractor: 'Cementation Skanska / Weston Williamson + Partners',
    projectLength: '260 m Subterranean Station Box (23 m Deep)',
    stations: '1 Major Underground Crossrail Interchange',
    maxSpeed: '160 km/h (Elizabeth line corridor)',
    dailyRidership: '100,000+ Daily Elizabeth Line Passengers',
    powerSupply: '25 kV AC Overhead Line Equipment',
    signallingSystem: 'CBTC / ETCS Interoperable Signalling',
    accessibility: 'Step-Free Street-to-Train Access via High-Speed Lifts',
    overview: 'Built directly beneath Eastbourne Terrace alongside Brunel’s Grade I-listed Paddington mainline terminus, the underground station features a dramatic 120-meter daylight canopy illuminating deep-level escalators down to 250-meter-long platforms.',
    scopeOfWork: [
      'Diaphragm walling and 260 m x 23 m deep station box excavation (Cementation Skanska)',
      'Architectural fit-out of concourses, platform screen doors, and MEP systems',
      'Installation of signature 120-meter cloud-printed glass entrance canopy',
      'Subsurface pedestrian interchange tunnels to Bakerloo, Circle & District lines'
    ],
    engineeringChallenges: [
      'Excavating 23 meters deep directly beside Grade I-listed 1854 Brunel railway sheds and active Bakerloo line tunnels',
      'Maintaining zero structural settlement on surrounding Victorian terraces'
    ],
    ourSolution: [
      'Top-down diaphragm-wall construction minimizing ground heave and surrounding building settlement',
      'Automated real-time prism and electro-level monitoring across historic masonry facades'
    ],
    architecturalIntent: [
      'Translucent cloud-inspired ETFE/glass canopy pouring natural daylight down into the subterranean ticket hall',
      'Clean stainless-steel, terrazzo, and acoustic-baffled platform caverns'
    ],
    esgMetricsList: [
      { category: 'CEEQUAL Award', details: 'CEEQUAL Excellent sustainability rating for civil engineering' },
      { category: 'Modal Shift', details: 'Halves cross-London journey times, displacing thousands of daily car and taxi trips' }
    ],
    projectOutcome: 'Handed over to Transport for London in 2021 and opened to acclaim, serving as the western central gateway of the Elizabeth line.'
  },
  {
    id: 'bond-street-western-ticket-hall',
    title: 'Bond Street station, Western Ticket Hall Box',
    category: 'Infrastructure',
    description: 'Completed the underground structural box for the western ticket hall as a specific package within the larger Crossrail project.',
    longDescription: 'As a critical civil engineering package within the Crossrail (Elizabeth line) programme, Skanska UK (in joint venture with Costain) constructed the subterranean structural box for Bond Street station’s Western Ticket Hall beneath Davies Street in Mayfair.',
    location: 'London, United Kingdom',
    status: 'Completed',
    completionYear: 2014,
    image: bondStreetElizabethImg,
    greenMetrics: {
      leedRating: 'CEEQUAL Very Good / Excellent Target',
      carbonReduction: 'GGBS low-carbon cement replacement in diaphragm walls',
      waterSaved: 'Closed-loop bentonite slurry recycling during piling'
    },
    featured: false,
    country: 'United Kingdom',
    sector: 'Infrastructure',
    subSector: 'Crossrail Underground Structural Box',
    budget: '~£110 Million (Western Box Package)',
    timeline: '2011–2014',
    contractor: 'Costain Skanska Joint Venture (CSJV)',
    subContractor: 'Cementation Skanska / John McAslan + Partners',
    projectLength: '28 m Deep Subterranean Structural Box',
    stations: 'Bond Street Western Ticket Hall (Davies Street)',
    accessibility: 'Designed for Full Step-Free Escalator & Lift Core',
    overview: 'Engineered beneath the heart of London’s West End retail district at Davies Street, the Western Ticket Hall structural box forms the primary west-side access shaft connecting street level to deep Elizabeth line platform tunnels.',
    scopeOfWork: [
      'Secant pile and diaphragm wall installation down to 40+ meters into London Clay',
      'Top-down excavation of the multi-level Western Ticket Hall structural box',
      'Break-in preparation for Tunnel Boring Machines (TBMs) and sprayed concrete lining',
      'Diversion of dense Victorian water, gas, power, and telecom utilities'
    ],
    engineeringChallenges: [
      'Constructing a massive underground concrete box in one of London’s most congested West End shopping streets',
      'Avoiding nearby Jubilee and Central line Tube tunnels just meters away'
    ],
    ourSolution: [
      'Top-down slab construction allowing early street reinstatement and acoustic noise enclosures',
      'High-precision compensation grouting protecting surrounding historic Mayfair buildings'
    ],
    architecturalIntent: [
      'Robust reinforced concrete box engineered to support future over-site commercial development',
      'Spacious column-free underground concourse volume for high-capacity passenger flow'
    ],
    esgMetricsList: [
      { category: 'Material Reuse', details: '100% of excavated London Clay beneficially reused for Thames estuary habitat restoration' },
      { category: 'Low-Carbon Concrete', details: 'High cement-replacement mixes utilized in piling and structural slabs' }
    ],
    projectOutcome: 'Completed structural box handover on schedule in 2014, enabling seamless subsequent station fit-out for the Elizabeth line.'
  },
  {
    id: 'm25-junctions-23-25',
    title: 'M25 upgrade, junctions 23–25',
    category: 'Infrastructure',
    description: 'Completed motorway upgrades between junctions 23 and 25, reported in Skanska’s first-quarter results.',
    longDescription: 'Delivered by Skanska Balfour Beatty Joint Venture for the Highways Agency, the M25 Junctions 23–25 upgrade modernized one of Europe’s busiest orbital motorway corridors across Hertfordshire and north London, converting hard shoulders into smart all-lane running and upgrading gantry telemetry.',
    location: 'Hertfordshire–North London, United Kingdom',
    status: 'Completed',
    completionYear: 2014,
    image: m25UpgradeImg,
    greenMetrics: {
      leedRating: 'CEEQUAL Excellent (Highways)',
      carbonReduction: 'LED motorway lighting & reduced stop-start congestion emissions',
      waterSaved: 'Ecological balancing ponds & highway runoff filtration'
    },
    featured: false,
    country: 'United Kingdom',
    sector: 'Infrastructure',
    subSector: 'Smart Motorway & Highway Upgrade',
    budget: '~£190 Million',
    timeline: '2012–2014',
    contractor: 'Skanska Balfour Beatty Joint Venture',
    subContractor: 'Atkins / Highways Agency Supply Chain',
    projectLength: '11.5 km Orbital Motorway Corridor (J23–J25)',
    overview: 'Upgrade of the M25 orbital motorway between Junction 23 (South Mimms) and Junction 25 (Enfield/Waltham Cross), adding four-lane smart motorway capacity, variable message signs, and emergency refuge areas without widening the motorway footprint.',
    scopeOfWork: [
      'Hard-shoulder structural strengthening and resurfacing across 11.5 km',
      'Installation of overhead smart-motorway gantries, radar detection, and variable speed limits',
      'Construction of Emergency Refuge Areas (ERAs) and upgraded safety barriers',
      'Low-noise surfacing and LED carriageway lighting installation'
    ],
    engineeringChallenges: [
      'Upgrading a motorway carrying 150,000+ vehicles daily with minimal daytime lane closures',
      'Working within tight existing highway boundaries near Holmesdale and Bell Common tunnels'
    ],
    ourSolution: [
      'Nighttime possession working with narrow-lane traffic management maintaining peak daytime flow',
      'In-situ pavement recycling reducing aggregate haulage by thousands of truckloads'
    ],
    architecturalIntent: [
      'Zero additional greenbelt land-take by maximizing capacity inside existing highway verges',
      'Quiet-surface asphalt and ecological noise fencing shielding nearby communities'
    ],
    esgMetricsList: [
      { category: 'Circular Pavement', details: 'High-recycled asphalt planings reused directly in new road base layers' },
      { category: 'Traffic Flow', details: 'Variable speed harmonization reduces stop-start tailpipe emissions' }
    ],
    projectOutcome: 'Completed in 2014 ahead of schedule, relieving a historic bottleneck on north London’s M25 orbital route.'
  },
  {
    id: 'stechford-aston-railway-bridge',
    title: 'Stechford–Aston railway bridge replacement',
    category: 'Infrastructure',
    description: 'Replaced the 92-metre SAS13 bridge for Network Rail to accommodate future HS2 infrastructure.',
    longDescription: 'Delivered by Skanska UK for Network Rail in Birmingham, the SAS13 railway bridge replacement swapped out an aging viaduct on the Stechford–Aston freight line with a modern 92-metre, 2,600-tonne steel-and-concrete bowstring span—engineered to clear the future HS2 high-speed rail alignment below.',
    location: 'Birmingham, West Midlands, United Kingdom',
    status: 'Completed',
    completionYear: 2022,
    image: stechfordAstonBridgeImg,
    greenMetrics: {
      leedRating: 'CEEQUAL Civil Engineering Sustainability',
      carbonReduction: 'SPMT bridge slide avoided months of diesel rail detours',
      waterSaved: 'River & canal silt protection along Birmingham corridor'
    },
    featured: false,
    country: 'United Kingdom',
    sector: 'Infrastructure',
    subSector: 'Heavy Rail Bridge Replacement',
    budget: '~£52 Million',
    timeline: '2020–2022',
    contractor: 'Skanska UK (Principal Contractor for Network Rail)',
    subContractor: 'Tony Gee and Partners / Mammoet',
    projectLength: '92-Metre Single-Span Bowstring Railway Bridge',
    overview: 'One of the longest single-span railway bridges in the West Midlands, the 92-metre SAS13 bridge was assembled off-line and driven into place using Self-Propelled Modular Transporters (SPMTs) during a short rail blockade.',
    scopeOfWork: [
      'Off-line assembly of the 2,600-tonne, 92-metre steel weathering-steel bowstring bridge',
      'Demolition of the legacy multi-pier brick-and-steel viaduct',
      'Precision SPMT bridge roll-in over a tightly coordinated rail possession',
      'Track re-laying, signalling reinstatement, and freight line commissioning'
    ],
    engineeringChallenges: [
      'Replacing a major freight rail artery over the future HS2 route within a single planned blockade',
      'Navigating tight Birmingham industrial surroundings and existing utilities'
    ],
    ourSolution: [
      'Offline pre-assembly and 128-wheel SPMT precision slide cutting on-track disruption to days',
      'Weathering steel superstructure eliminating future repainting maintenance over active HS2 tracks'
    ],
    architecturalIntent: [
      'Clean 92-metre clear span eliminating central piers to allow unobstructed HS2 corridor construction below',
      'Low-maintenance weathering steel finish'
    ],
    esgMetricsList: [
      { category: 'Lifecycle Durability', details: '120-year design life weathering steel requires zero toxic protective coatings' },
      { category: 'High-Speed Rail Enabler', details: 'Unlocks construction of zero-emission HS2 rail infrastructure beneath' }
    ],
    projectOutcome: 'Named top regional civil engineering project after restoring freight rail services smoothly and clearing the path for HS2.'
  },
  {
    id: 'high-coast-bridge',
    title: 'High Coast Bridge',
    category: 'Infrastructure',
    description: 'Approximately 1,800-metre suspension bridge carrying European route E4 across the Ångerman River.',
    longDescription: 'Constructed by Skanska along Sweden’s High Coast, the High Coast Bridge (Högakustenbron) is a monumental 1,867-metre suspension bridge carrying European route E4 across the Ångerman River. Its 1,210-metre main span and 180-metre concrete pylons make it one of Scandinavia’s most celebrated engineering landmarks.',
    location: 'Kramfors–Härnösand, Sweden',
    status: 'Completed',
    completionYear: 1997,
    image: highCoastBridgeImg,
    greenMetrics: {
      leedRating: 'Long-Life Nordic Civil Infrastructure',
      carbonReduction: 'Shortens E4 coastal route, cutting heavy freight fuel burn',
      waterSaved: 'Protected Ångerman River estuary ecology during caisson works'
    },
    featured: false,
    country: 'Sweden',
    sector: 'Infrastructure',
    subSector: 'Long-Span Suspension Bridge',
    budget: '~SEK 2.1 Billion',
    timeline: '1993–1997',
    contractor: 'Skanska (Lead Civil Contractor)',
    subContractor: 'Sweco / Monberg & Thorsen',
    projectLength: '1,867 m Total Length (1,210 m Main Span)',
    overview: 'Carrying the E4 highway high above the Ångerman River estuary, the High Coast Bridge features twin 180-metre slip-formed concrete towers and an aerodynamic steel box-girder deck engineered for sub-arctic wind and ice loads.',
    scopeOfWork: [
      'Deep underwater caisson foundations and bedrock anchorages for suspension cables',
      'Slip-forming of twin 180-metre reinforced concrete pylons',
      'Main cable spinning and erection of aerodynamic steel deck segments',
      'Approach viaducts and E4 highway realignments across Ångermanland'
    ],
    engineeringChallenges: [
      'Constructing deep marine pylon foundations in strong currents and harsh northern winters',
      'Spinning 13,000+ tonnes of high-tensile suspension wire in coastal winds'
    ],
    ourSolution: [
      'Prefabricated floating concrete caissons sunk onto prepared riverbed rock',
      'Aerodynamic box-girder deck profile tested in wind tunnels to resist flutter'
    ],
    architecturalIntent: [
      'Slender monumental concrete pylons harmonizing with the UNESCO High Coast landscape',
      '40-metre shipping clearance beneath the main span'
    ],
    esgMetricsList: [
      { category: 'Transport Efficiency', details: 'Eliminated steep ferry/inland detours, shortening E4 route and cutting emissions' },
      { category: 'Marine Ecology', details: 'Strict turbidity controls preserving Ångerman River salmon migration' }
    ],
    projectOutcome: 'Transformed coastal mobility in northern Sweden and remains one of the longest suspension bridges in Europe.'
  },
  {
    id: 'hallandsas-railway-tunnels',
    title: 'Hallandsås railway tunnels',
    category: 'Infrastructure',
    description: 'The Skanska–VINCI joint venture completed twin tunnels on the west-coast railway corridor between Gothenburg and Malmö.',
    longDescription: 'Completed by the Skanska–VINCI joint venture in 2015, the twin 8.7-kilometre Hallandsås railway tunnels pierce the complex water-bearing gneiss horst of Hallandsås Ridge, doubling freight and passenger capacity along Sweden’s vital West Coast Line between Gothenburg and Malmö.',
    location: 'Hallandsås Ridge, Sweden',
    status: 'Completed',
    completionYear: 2015,
    image: hallandsasTunnelsImg,
    greenMetrics: {
      leedRating: 'Strict Environmental Water-Table Protection',
      carbonReduction: 'Doubles electrified rail capacity, shifting freight off highways',
      waterSaved: 'Zero groundwater depletion across ridge agriculture & ecosystems'
    },
    featured: false,
    country: 'Sweden',
    sector: 'Infrastructure',
    subSector: 'Twin-Bore Railway Tunnel',
    budget: '~SEK 10.5 Billion (Programme Total)',
    timeline: '2005–2015 (Skanska–VINCI Main Works)',
    contractor: 'Skanska–VINCI Joint Venture',
    subContractor: 'Trafikverket / Herrenknecht TBM Tech',
    projectLength: '8.7 km Twin Parallel Railway Tunnels',
    maxSpeed: '200 km/h (Passenger Rail)',
    powerSupply: '15 kV 16.7 Hz AC Swedish Railway Electrification',
    signallingSystem: 'ATC / ERTMS Corridor Ready',
    overview: 'Replacing an obsolete 19th-century single-track winding hill climb, the twin 8.7 km bores enable heavy freight trains and 200 km/h passenger services to traverse Hallandsås Ridge smoothly in all weather.',
    scopeOfWork: [
      'Hard-rock Shield Tunnel Boring Machine (TBM) excavation through fractured, pressurized rock',
      'Installation of waterproof precast concrete segmental linings with grouted seals',
      'Cross-passages every 500 m, ventilation, fire life-safety, and rail systems installation',
      'Continuous hydrogeological monitoring across Hallandsås Ridge springs'
    ],
    engineeringChallenges: [
      'Extreme groundwater pressures (up to 13 bar) and fractured fault zones inside the horst',
      'Mandatory near-zero groundwater drawdown to protect surrounding farms and wetlands'
    ],
    ourSolution: [
      'Bespoke dual-mode Herrenknecht TBM ("Åsa") engineered to bore through crushed wet rock under full pressure',
      'Pre-excavation cementitious grouting and watertight neoprene-gasketed concrete segments'
    ],
    architecturalIntent: [
      'High-safety twin-bore design with pressurized evacuation cross-passages',
      'Low-impact portal integration into forested ridge slopes'
    ],
    esgMetricsList: [
      { category: 'Hydrogeology', details: 'Watertight lining successfully preserved Hallandsås Ridge natural water tables' },
      { category: 'Rail Capacity', details: 'Increased corridor capacity from 4 to 24 trains per hour' }
    ],
    projectOutcome: 'Opened in December 2015, eliminating Sweden’s biggest rail bottleneck between Gothenburg and Malmö.'
  },
  {
    id: 'malmo-live',
    title: 'Malmö Live',
    category: 'Commercial',
    description: 'Delivered a concert, conference and hotel complex with 1,600 concert seats, conference capacity for 1,500 and about 445 hotel rooms.',
    longDescription: 'Developed and constructed by Skanska in Malmö, Sweden, Malmö Live is a flagship cultural and hospitality quarter comprising a world-class 1,600-seat symphony concert hall, a 1,500-delegate conference center, and a 444/445-room Clarion Hotel & Skybar on Universitetsholmen.',
    location: 'Malmö, Sweden',
    status: 'Completed',
    completionYear: 2015,
    image: malmoLiveImg,
    greenMetrics: {
      leedRating: 'LEED Platinum & Miljöbyggnad Gold',
      carbonReduction: '100% renewable district heating & sea-water cooling',
      waterSaved: 'Water-efficient hotel & venue fixtures'
    },
    featured: false,
    country: 'Sweden',
    sector: 'Commercial',
    subSector: 'Cultural Concert Hall, Conference & Hotel',
    budget: '~SEK 2.6 Billion',
    timeline: '2012–2015',
    contractor: 'Skanska Sweden (Developer & Contractor)',
    subContractor: 'Schmidt Hammer Lassen Architects / Akustikon',
    overview: 'Spanning 54,000 m² on a waterfront island in central Malmö, Malmö Live weaves together a 1,600-seat symphonic concert hall, a 1,500-seat congress hall, and an 85-metre high-rise hotel with public canal promenades.',
    scopeOfWork: [
      'Construction of the 1,600-seat acoustically isolated symphonic concert hall ("box-in-box")',
      '1,500-capacity modular congress center and 25-story Clarion Hotel (445 rooms)',
      'Public indoor cultural street and landscaped canal-side plaza',
      'Deep marine foundations and district energy integration'
    ],
    engineeringChallenges: [
      'Isolating symphonic concert hall acoustics from adjacent hotel rooms, loading docks, and nearby railways',
      'Achieving LEED Platinum and Miljöbyggnad Gold simultaneously in a 24/7 hotel and venue complex'
    ],
    ourSolution: [
      'Acoustic rubber-bearing structural isolation decoupling the entire concert hall volume',
      'High-efficiency triple glazing, heat recovery, and Malmö’s renewable district heating/cooling grid'
    ],
    architecturalIntent: [
      'Scandinavian cubist massing stepping in height to respect Malmö’s historic skyline',
      'Warm oak-lined concert hall interior and open ground-floor public commons'
    ],
    esgMetricsList: [
      { category: 'Certifications', details: 'LEED Platinum (hotel/office) and Miljöbyggnad Gold' },
      { category: 'Acoustic Excellence', details: 'World-class symphonic acoustics rated alongside Europe’s top concert halls' }
    ],
    projectOutcome: 'Became Malmö’s cultural heart and a model for public-private urban regeneration in Scandinavia.'
  },
  {
    id: 'powerhouse-brattorkaia',
    title: 'Powerhouse Brattørkaia',
    category: 'Commercial',
    description: 'Worked with Entra, Snøhetta and other partners on an energy-positive office building designed for around 500 workplaces.',
    longDescription: 'Built by Skanska Norway in collaboration with Entra, Snøhetta, and the Powerhouse alliance, Powerhouse Brattørkaia in Trondheim is the world’s northernmost energy-positive office building. Designed for roughly 500 workplaces, it generates more renewable energy over its lifetime than it consumes in construction, operation, and demolition.',
    location: 'Trondheim, Norway',
    status: 'Completed',
    completionYear: 2019,
    image: powerhouseBrattorkaiaImg,
    greenMetrics: {
      leedRating: 'BREEAM-NOR Outstanding & Energy-Positive',
      carbonReduction: 'Generates net-surplus clean energy exceeding lifecycle embodied carbon',
      renewableEnergy: '3,000 m² rooftop & facade solar PV + Trondheim Fjord seawater heat pump'
    },
    featured: false,
    country: 'Norway',
    sector: 'Commercial',
    subSector: 'Energy-Positive Office Building',
    budget: '~NOK 600 Million',
    timeline: '2017–2019',
    contractor: 'Skanska Norway (Powerhouse Partner)',
    subContractor: 'Snøhetta / Asplan Viak / Entra',
    overview: 'At 63° North latitude, Powerhouse Brattørkaia harvests ~485,000 kWh of solar electricity annually via its dramatic 19-degree tilted pentagonal roof and south facade, feeding surplus clean power into Trondheim’s local microgrid and electric buses.',
    scopeOfWork: [
      'Construction of the 18,000 m² energy-positive office building for ~500 workplaces',
      'Installation of ~3,000 m² integrated solar PV across sloped roof and facade',
      'Seawater heat-exchange system drawing thermal energy from Trondheim Fjord',
      'Low-carbon concrete structural frame and thermal-mass night cooling'
    ],
    engineeringChallenges: [
      'Achieving net-positive lifetime energy balance at 63° North where winter daylight is scarce',
      'Controlling embodied carbon in concrete and aluminum over a 60-year lifecycle'
    ],
    ourSolution: [
      'Parametric roof angle tuned precisely for maximum Nordic solar capture year-round',
      'Ultra-low energy demand (~21 kWh/m²/yr) via thermal concrete core, heat recovery, and seawater heat pumps'
    ],
    architecturalIntent: [
      'Sculptural tilted black-glass and timber atrium funneling natural daylight into the center',
      'Direct waterfront promenade linking Trondheim’s central station to the fjord'
    ],
    esgMetricsList: [
      { category: 'Energy-Positive', details: 'Produces more than 2x the electricity it consumes annually (~485,000 kWh/yr)' },
      { category: 'BREEAM Standard', details: 'BREEAM-NOR Outstanding Certified' },
      { category: 'Microgrid Sharing', details: 'Surplus solar power charges nearby electric city buses and buildings' }
    ],
    projectOutcome: 'Recognized globally as a breakthrough proof-of-concept for net-positive Nordic commercial architecture.'
  },
  {
    id: 'powerhouse-kjorbo',
    title: 'Powerhouse Kjørbo',
    category: 'Commercial',
    description: 'As main contractor, retrofitted 1980s offices with solar panels, energy wells and heat pumps. Surplus energy can supply nearby buildings and the grid.',
    longDescription: 'Skanska served as main contractor on Powerhouse Kjørbo in Sandvika, transforming two ordinary 1980s office buildings into the world’s first rehabilitated energy-positive office complex. Equipped with rooftop solar panels, geothermal energy wells, and heat pumps, the retrofitted buildings generate surplus renewable power for neighbors and the grid.',
    location: 'Sandvika, Norway',
    status: 'Completed',
    completionYear: 2014,
    image: powerhouseKjorboImg,
    greenMetrics: {
      leedRating: 'BREEAM-NOR Outstanding (Design & Post-Construction)',
      carbonReduction: '85%+ operational energy reduction through deep retrofit',
      renewableEnergy: '1,550 m² solar PV + 10 geothermal energy wells (~230 MWh/yr)'
    },
    featured: false,
    country: 'Norway',
    sector: 'Commercial',
    subSector: 'Energy-Positive Building Retrofit',
    budget: '~NOK 150 Million',
    timeline: '2013–2014',
    contractor: 'Skanska Norway (Main Contractor & Powerhouse Partner)',
    subContractor: 'Snøhetta / Entra / Zero',
    overview: 'Instead of demolishing aging 1980s concrete office blocks, the Powerhouse consortium stripped them to their structural skeletons and rebuilt them with super-insulated charred-timber cladding, solar arrays, and geothermal wells.',
    scopeOfWork: [
      'Deep energy retrofit of two 1980s office buildings totaling 5,200 m²',
      'Retaining concrete structural frame and repurposing interior glass partitions',
      'Drilling 10 geothermal energy wells and installing ground-source heat pumps',
      'Mounting 1,550 m² of high-efficiency rooftop solar photovoltaic panels'
    ],
    engineeringChallenges: [
      'Eliminating thermal bridges across an existing 1980s precast concrete frame',
      'Minimizing embodied carbon of all retrofit materials to achieve lifetime energy positivity'
    ],
    ourSolution: [
      'Airtight super-insulated exterior envelope wrapped in charred Nordic pine cladding',
      'Low-pressure displacement ventilation using open stairwells to cut fan energy dramatically'
    ],
    architecturalIntent: [
      'Dark charred Shou Sugi Ban timber facade signaling ecological transformation',
      'Reused glass walls and recycled aluminum interior finishes'
    ],
    esgMetricsList: [
      { category: 'Deep Retrofit Cut', details: 'Slashed building energy demand by more than 85%' },
      { category: 'Surplus Energy', details: 'Produces ~230,000 kWh/year—more than it uses—exporting clean surplus to nearby buildings' }
    ],
    projectOutcome: 'Proved that existing aging office stock can be retrofitted—rather than demolished—to become net-positive clean power producers.'
  },
  {
    id: 'hoyblokka-oslo',
    title: 'Høyblokka government building rehabilitation',
    category: 'Infrastructure',
    description: 'Rehabilitated the historic government high-rise, upgrading security and building functions while preserving architectural features.',
    longDescription: 'Completed between 2019 and 2024, Skanska Norway executed the complex structural and architectural rehabilitation of Oslo’s historic Høyblokka ("High Block") government building. The project reinforced blast resilience, modernized MEP and energy systems, and carefully preserved Erling Viksjø’s iconic Naturbetong concrete facade and integrated Picasso murals.',
    location: 'Oslo, Norway',
    status: 'Completed',
    completionYear: 2024,
    image: hoyblokkaOsloImg,
    greenMetrics: {
      leedRating: 'BREEAM-NOR & Strict Heritage Circularity',
      carbonReduction: 'Adaptive rehabilitation saved ~10,000+ tonnes of structural CO2',
      waterSaved: 'Modern low-flow civic building utilities'
    },
    featured: false,
    country: 'Norway',
    sector: 'Infrastructure',
    subSector: 'Historic Government Building Rehabilitation',
    budget: '~NOK 2.5 Billion (Rehabilitation Scope)',
    timeline: '2019–2024',
    contractor: 'Skanska Norway (Statsbygg Turnkey Partner)',
    subContractor: 'Nordic Office of Architecture / Haptic Architects',
    overview: 'Serving as the centerpiece of Norway’s rebuilt Government Quarter, the 1958 Høyblokka underwent a painstaking structural rehabilitation—retaining its iconic sandblasted Naturbetong concrete frame and integrating new rooftop stories and modern security systems.',
    scopeOfWork: [
      'Structural reinforcement and blast-resilience upgrades of the 1958 high-rise core',
      'Conservation of historic Naturbetong concrete facades and integrated modernist artworks',
      'Addition of modern office levels, upgraded MEP, and energy-efficient interior glazing',
      'Integration with Oslo’s new secure Government Quarter podium and utilities'
    ],
    engineeringChallenges: [
      'Upgrading a 1950s concrete building to modern progressive-collapse and security standards without altering its protected exterior appearance',
      'Protecting priceless sandblasted concrete artworks during structural jacking and coring'
    ],
    ourSolution: [
      'Internal carbon-fiber and steel strengthening concealed behind restored historic finishes',
      'High-precision laser scanning and custom heritage concrete repair mixes matching original aggregate'
    ],
    architecturalIntent: [
      'Respectful preservation of Norway’s post-war architectural icon and democratic heritage',
      'Upgraded daylight, acoustics, and low-energy workplace comfort inside historic walls'
    ],
    esgMetricsList: [
      { category: 'Embodied Carbon Saved', details: 'Preserving primary concrete frame avoided massive demolition and rebuild emissions' },
      { category: 'Heritage Conservation', details: 'Protected iconic 1958 Naturbetong stonework and modernist murals' }
    ],
    projectOutcome: 'Restored Norway’s landmark Prime Minister and ministry high-rise as a safe, energy-efficient, and enduring civic symbol.'
  },
  {
    id: 'generation-park-warsaw',
    title: 'Generation Park',
    category: 'Commercial',
    description: 'Developed the complex in phases. The 140-metre final tower, Generation Park Y, was Skanska’s first high-rise in Poland.',
    longDescription: 'Developed and constructed by Skanska in Warsaw’s Wola business hub near Rondo Daszyńskiego, Generation Park is an 84,000 m² three-building office campus completed in phases through 2021. Its 140-metre final tower, Generation Park Y, marked Skanska’s first skyscraper in Central and Eastern Europe and earned LEED Platinum and WELL Gold certification.',
    location: 'Warsaw, Poland',
    status: 'Completed',
    completionYear: 2021,
    image: generationParkImg,
    greenMetrics: {
      leedRating: 'LEED Platinum & WELL Gold Certified',
      carbonReduction: 'Smog-eating green concrete pavements neutralize urban NOx',
      waterSaved: 'Greywater & rainwater recycling reduces potable water >45%'
    },
    featured: false,
    country: 'Poland',
    sector: 'Commercial',
    subSector: 'High-Rise Office Campus',
    budget: '~€285 Million',
    timeline: '2016–2021',
    contractor: 'Skanska Property Poland / Skanska S.A.',
    subContractor: 'JEMS Architekci',
    overview: 'Generation Park comprises Buildings X, Z, and the 38-story, 140-metre Generation Park Y tower—delivering ~84,000 m² of flexible office space, public green plazas, a sky garden on the 35th floor, and direct Metro Line M2 access.',
    scopeOfWork: [
      'Phased development of Buildings X, Z, and the 140 m Generation Park Y skyscraper',
      '35th-floor sky terrace and 330-metre green public promenade',
      'Photocatalytic "smog-eating" concrete paving surrounding the complex',
      'Smart building IoT platform, EV chargers, and accessibility infrastructure'
    ],
    engineeringChallenges: [
      'Constructing a 140-metre tower directly beside Warsaw’s operating Metro Line M2',
      'Ensuring high thermal and acoustic comfort across 38 glazed tower stories'
    ],
    ourSolution: [
      'Deep diaphragm wall foundation isolated from adjacent metro tunnel vibrations',
      'Triple-glazed curtain wall with free-cooling HVAC and heat-recovery systems'
    ],
    architecturalIntent: [
      'Minimalist grid facade and open ground-level public plaza welcoming local residents',
      'Inclusive design certified "Building Without Barriers"'
    ],
    esgMetricsList: [
      { category: 'LEED & WELL', details: 'LEED Platinum, WELL Gold, and Building Without Barriers certified' },
      { category: 'Clean Air Concrete', details: 'Titanium-dioxide photocatalytic pavements break down ~30% of nearby vehicle NOx' }
    ],
    projectOutcome: 'Became PZU Group’s corporate headquarters and Skanska’s flagship high-rise benchmark in Central Europe.'
  },
  {
    id: 'atrium-2-warsaw',
    title: 'Atrium 2',
    category: 'Commercial',
    description: 'Skanska Property Poland developed approximately 20,200 m² of offices in Wola. Skanska S.A. served as general contractor.',
    longDescription: 'Developed by Skanska Property Poland and built by Skanska S.A. near Rondo ONZ in Warsaw’s Wola district, Atrium 2 delivers approximately 20,200 m² of modern Class A office space. Achieving LEED Platinum certification, it integrates smart lighting, chilled-beam cooling, and an accessible public pocket park.',
    location: 'Warsaw, Poland',
    status: 'Completed',
    completionYear: 2016,
    image: atrium2Img,
    greenMetrics: {
      leedRating: 'LEED Platinum (Certified)',
      carbonReduction: '25%+ energy savings via chilled beams & free cooling',
      waterSaved: '45%+ potable water reduction via greywater reuse'
    },
    featured: false,
    country: 'Poland',
    sector: 'Commercial',
    subSector: 'Urban Class A Office Building',
    budget: '~€50 Million (Development Value)',
    timeline: '2014–2016',
    contractor: 'Skanska S.A. / Skanska Property Poland',
    subContractor: 'PRC Architekci',
    overview: 'A 15-story, 20,200 m² office building adjacent to Warsaw’s Rondo ONZ metro hub, crafted with warm limestone and glass facades, four underground parking levels, and lush courtyard seating.',
    scopeOfWork: [
      'Construction of 15-story office building (20,200 m² GLA) and 4-level underground garage',
      'Installation of quiet chilled-beam HVAC and automatic daylight dimming',
      'Creation of public landscaped urban plaza and bike commuter hub'
    ],
    engineeringChallenges: [
      'Deep basement construction in dense central Warsaw beside Metro Line M2',
      'Delivering high acoustic insulation next to major downtown tram and arterial roads'
    ],
    ourSolution: [
      'Slurry-wall foundation bracing protecting neighboring historic and modern properties',
      'High-spec acoustic double glazing ensuring quiet workspace interiors'
    ],
    architecturalIntent: [
      'Human-scale podium stepping seamlessly into a sleek vertical tower',
      'Green terraces and pedestrian-friendly courtyard'
    ],
    esgMetricsList: [
      { category: 'LEED Standard', details: 'LEED Platinum Certified (Core & Shell)' },
      { category: 'Accessibility', details: 'Certified "Building Without Barriers" for universal accessibility' }
    ],
    projectOutcome: 'Fully leased to international financial and legal firms and sold to institutional investors shortly after opening in 2016.'
  },
  {
    id: 'spark-building-c-warsaw',
    title: 'Spark, Building C',
    category: 'Commercial',
    description: 'Delivered the first office building in the Spark complex, providing approximately 12,300 m².',
    longDescription: 'Completed in 2018, Spark Building C was the first delivered phase of Skanska’s flagship Spark office campus in Warsaw’s Wola district. Providing ~12,300 m² of flexible space, it became the first office building in Poland to earn WELL Gold certification alongside LEED Platinum.',
    location: 'Warsaw, Poland',
    status: 'Completed',
    completionYear: 2018,
    image: sparkBuildingCImg,
    greenMetrics: {
      leedRating: 'LEED Platinum & First WELL Gold in Poland',
      carbonReduction: 'Energy-efficient LED, heat recovery & green roof cooling',
      waterSaved: 'Rainwater irrigation & low-flow sanitary systems'
    },
    featured: false,
    country: 'Poland',
    sector: 'Commercial',
    subSector: 'Wellness-Certified Office Building',
    budget: '~€30 Million',
    timeline: '2016–2018',
    contractor: 'Skanska S.A. / Skanska Commercial Development Europe',
    subContractor: 'Kuryłowicz & Associates / Buro Happold',
    overview: 'Nine-story, 12,300 m² Class A office building kicking off the Spark urban campus, surrounded by public trampolines, pocket parks, outdoor coworking tables, and Warsaw’s first anti-smog green pavement.',
    scopeOfWork: [
      'Construction of Building C (12,300 m²) with subterranean parking and bike hub',
      'Commissioning of WELL Gold indoor air quality, lighting, and acoustic standards',
      'Public amphitheater plaza and photovoltaic-powered outdoor street furniture'
    ],
    engineeringChallenges: [
      'Meeting stringent WELL Building Standard air filtration, water purity, and circadian lighting criteria',
      'Integrating public community amenities into a corporate business park'
    ],
    ourSolution: [
      'Hospital-grade air filtration and real-time indoor air quality monitoring dashboards',
      'Photocatalytic "green concrete" plaza pavements reducing ambient NOx pollution'
    ],
    architecturalIntent: [
      'Open urban campus layout dissolving boundaries between workplace and city neighborhood',
      'Dynamic glass-and-aluminum facade maximizing natural daylight'
    ],
    esgMetricsList: [
      { category: 'WELL Pioneer', details: 'First office building in Poland and CEE to earn WELL Gold certification' },
      { category: 'LEED Standard', details: 'LEED Platinum Certified' }
    ],
    projectOutcome: 'Served as Skanska’s own Polish headquarters and pioneered wellness-first commercial real estate across Central Europe.'
  },
  {
    id: 'grunwaldzki-center-wroclaw',
    title: 'Grunwaldzki Center',
    category: 'Commercial',
    description: 'Skanska’s first completed commercial property development in Wrocław.',
    longDescription: 'Opened in 2009 at Plac Grunwaldzki, Grunwaldzki Center marked Skanska’s inaugural commercial property development in Wrocław, Poland. The modern multi-building complex provides ~25,600 m² of high-quality office and retail space directly along the city’s major academic and transit axis.',
    location: 'Wrocław, Poland',
    status: 'Completed',
    completionYear: 2009,
    image: grunwaldzkiCenterImg,
    greenMetrics: {
      leedRating: 'EU GreenBuilding Certified',
      carbonReduction: '25%+ energy savings beyond Polish building regulations',
      waterSaved: 'Water-efficient building services & green courtyards'
    },
    featured: false,
    country: 'Poland',
    sector: 'Commercial',
    subSector: 'Commercial Office Complex',
    budget: '~€45 Million',
    timeline: '2007–2009',
    contractor: 'Skanska S.A. / Skanska Property Poland',
    subContractor: 'Grupa 5 Architekci',
    overview: 'Three-wing commercial office complex totaling ~25,600 m² next to Wrocław University of Science and Technology, offering flexible floor plates, underground parking, and ground-floor retail.',
    scopeOfWork: [
      'Construction of three interconnected office buildings (25,600 m²)',
      'Underground parking levels and transit-adjacent pedestrian plazas',
      'Energy-saving HVAC and natural-ventilation facade openings'
    ],
    engineeringChallenges: [
      'Managing high groundwater tables near the Oder River during basement excavation',
      'Establishing Skanska’s inaugural commercial development quality benchmark in Wrocław'
    ],
    ourSolution: [
      'Watertight diaphragm perimeter walls and controlled dewatering',
      'Flexible modular interior grids accommodating rapid BPO/IT tenant fit-outs'
    ],
    architecturalIntent: [
      'Clean glass-and-stone volumes framing Plac Grunwaldzki’s revitalized transit square',
      'Openable windows giving occupants direct fresh-air control'
    ],
    esgMetricsList: [
      { category: 'EU GreenBuilding', details: 'Awarded EU GreenBuilding certification for >25% energy efficiency improvement' },
      { category: 'Transit Access', details: 'Served directly by major tram and bus interchange at Plac Grunwaldzki' }
    ],
    projectOutcome: 'Launched Skanska’s multi-decade commercial leadership in Wrocław, attracting global technology and banking centers.'
  },
  {
    id: 'green-towers-wroclaw',
    title: 'Green Towers',
    category: 'Commercial',
    description: 'Skanska’s second office development in the city achieved LEED Platinum certification.',
    longDescription: 'Completed in 2012, Green Towers was Skanska’s second commercial office development in Wrocław and one of the first buildings in Lower Silesia to earn LEED Platinum certification. Comprising two sleek 10-story buildings totaling ~23,300 m², it set a new regional standard for green corporate campuses.',
    location: 'Wrocław, Poland',
    status: 'Completed',
    completionYear: 2012,
    image: greenTowersImg,
    greenMetrics: {
      leedRating: 'LEED Platinum (Certified)',
      carbonReduction: 'Free-cooling HVAC, daylight sensors & green energy procurement',
      waterSaved: 'Greywater recycling & low-flow sanitaryware cut water ~45%'
    },
    featured: false,
    country: 'Poland',
    sector: 'Commercial',
    subSector: 'Sustainable Office Complex',
    budget: '~€46 Million',
    timeline: '2010–2012',
    contractor: 'Skanska S.A. / Skanska Property Poland',
    subContractor: 'Maćków Pracownia Projektowa',
    overview: 'Two 10-story office towers (Buildings A & B) totaling ~23,300 m² on Strzegomska Street, designed around a sheltered green courtyard with bike stations, showers, and high-efficiency daylighting.',
    scopeOfWork: [
      'Construction of twin 10-story office buildings with shared underground garage',
      'Greywater treatment and reuse system for restroom flushing',
      'Landscaped inner courtyard and extensive cyclist facilities'
    ],
    engineeringChallenges: [
      'Achieving Poland’s highest LEED Platinum standard during early adoption of green building tech in the region',
      'Balancing abundant natural daylight with solar heat control'
    ],
    ourSolution: [
      'High-selectivity glazing paired with automated occupancy and daylighting dimming',
      'Dual-pipe greywater recycling infrastructure'
    ],
    architecturalIntent: [
      'Dynamic rhythmic facade stripes creating visual movement along Strzegomska Street',
      'Welcoming landscaped courtyard fostering outdoor tenant collaboration'
    ],
    esgMetricsList: [
      { category: 'LEED Standard', details: 'LEED Platinum Certified — regional green building pioneer in Wrocław' },
      { category: 'Water Reuse', details: 'Greywater recovery cutting municipal water consumption by ~45%' }
    ],
    projectOutcome: 'Rapidly leased to Ernst & Young (EY) and Nokia Networks before being sold in an institutional investment transaction.'
  },
  {
    id: 'green-day-wroclaw',
    title: 'Green Day',
    category: 'Commercial',
    description: 'Developed an office building occupied entirely by Credit Suisse.',
    longDescription: 'Opened in 2014 along the Oder River corridor in Wrocław, Green Day is a 15,700 m² LEED Gold office building developed by Skanska and leased entirely to Credit Suisse as a major European financial operations center.',
    location: 'Wrocław, Poland',
    status: 'Completed',
    completionYear: 2014,
    image: greenDayImg,
    greenMetrics: {
      leedRating: 'LEED Gold (Certified)',
      carbonReduction: 'Chilled-beam cooling & automated solar shading',
      waterSaved: 'Low-flow plumbing & rainwater-fed green terraces'
    },
    featured: false,
    country: 'Poland',
    sector: 'Commercial',
    subSector: 'Single-Tenant Financial Hub',
    budget: '~€33 Million',
    timeline: '2012–2014',
    contractor: 'Skanska S.A. / Skanska Property Poland',
    subContractor: 'Maćków Pracownia Projektowa',
    overview: 'Seven-story, 15,700 m² Class A office building on Szczytnicka Street beside the Oder River and Botanical Garden, engineered specifically to support Credit Suisse’s mission-critical banking operations.',
    scopeOfWork: [
      'Core-and-shell and turnkey corporate fit-out for Credit Suisse (15,700 m²)',
      'Redundant electrical power and high-security access infrastructure',
      'Landscaped courtyard, bike infrastructure, and green roof zones'
    ],
    engineeringChallenges: [
      'Delivering bank-grade security and power redundancy within a sleek LEED Gold envelope',
      'Protecting riverside soils and nearby Botanical Garden water levels'
    ],
    ourSolution: [
      'Quiet chilled-beam HVAC and smart lighting controls cutting operational energy costs',
      'Dual-feed backup generators seamlessly screened on the roof'
    ],
    architecturalIntent: [
      'Crisp glass and aluminum facade reflecting green parkland along the Oder',
      'Large 2,300 m² open floor plates supporting collaborative financial teams'
    ],
    esgMetricsList: [
      { category: 'LEED Standard', details: 'LEED Gold Certified' },
      { category: 'Commuter Mobility', details: 'Extensive bike parking, locker rooms, and tramway access' }
    ],
    projectOutcome: 'Delivered 100% leased to Credit Suisse and acquired by real estate investors shortly after completion.'
  },
  {
    id: 'dominikanski-wroclaw',
    title: 'Dominikański',
    category: 'Commercial',
    description: 'Delivered its fourth Wrocław office project in phases. Skanska invested €37 million in the second phase.',
    longDescription: 'Completed by 2016 in the historic heart of Wrocław, Dominikański was Skanska’s fourth office development in the city. Delivered in two phases (with €37 million invested in Phase II), the 40,000 m² LEED Platinum complex weaves modern offices around the restored 19th-century Oppersdorf Palace.',
    location: 'Wrocław, Poland',
    status: 'Completed',
    completionYear: 2016,
    image: dominikanskiImg,
    greenMetrics: {
      leedRating: 'LEED Platinum (Certified)',
      carbonReduction: 'Chilled beams, LED lighting & historic palace adaptive reuse',
      waterSaved: 'Greywater recycling & rainwater harvesting'
    },
    featured: false,
    country: 'Poland',
    sector: 'Commercial',
    subSector: 'Historic Center Mixed-Use Office',
    budget: '~€80 Million (Combined Phases)',
    timeline: '2013–2016',
    contractor: 'Skanska S.A. / Skanska Property Poland',
    subContractor: 'Medusa Group',
    overview: 'Providing ~40,000 m² across two interconnected curved buildings and a restored historic Baroque/Neoclassical palace courtyard right off Plac Dominikański.',
    scopeOfWork: [
      'Phased construction of two curved glass-and-aluminum office wings (40,000 m²)',
      'Full conservation and adaptive restoration of the historic Oppersdorf Palace',
      'Two-level subterranean garage and landscaped public inner patio'
    ],
    engineeringChallenges: [
      'Excavating deep underground parking in medieval central Wrocław amid strict archaeological oversight',
      'Integrating modern MEP systems into the heritage-listed Oppersdorf Palace'
    ],
    ourSolution: [
      'Controlled archaeological excavation and underpinning of historic palace masonry',
      'Curved triple-glazed unitized facade harmonizing with surrounding historic streetscapes'
    ],
    architecturalIntent: [
      'Sweeping curved facade echoing historic city moat curves',
      'Publicly accessible historic palace courtyard revitalizing downtown pedestrian flow'
    ],
    esgMetricsList: [
      { category: 'LEED Standard', details: 'LEED Platinum Certified' },
      { category: 'Heritage Preservation', details: 'Restored 19th-century Oppersdorf Palace as an active civic & office anchor' }
    ],
    projectOutcome: 'Became one of Wrocław’s most prestigious business addresses, housing Deloitte, HP/DXC, and PKO Bank Polski.'
  },
  {
    id: 'green2day-wroclaw',
    title: 'Green2Day',
    category: 'Commercial',
    description: 'Developed its fifth Wrocław office project next to Green Day. Tenants included coworking operator Business Link.',
    longDescription: 'Opened in 2018 directly adjacent to Green Day, Green2Day was Skanska’s fifth Wrocław office development. Providing ~17,000 m² of flexible space—including coworking operator Business Link—the building achieved LEED Platinum certification and universal accessibility.',
    location: 'Wrocław, Poland',
    status: 'Completed',
    completionYear: 2018,
    image: green2DayImg,
    greenMetrics: {
      leedRating: 'LEED Platinum & Building Without Barriers',
      carbonReduction: 'High-efficiency HVAC & smart daylighting controls',
      waterSaved: 'Greywater & rainwater recycling systems'
    },
    featured: false,
    country: 'Poland',
    sector: 'Commercial',
    subSector: 'Flexible Office & Coworking Hub',
    budget: '~€36 Million',
    timeline: '2016–2018',
    contractor: 'Skanska S.A. / Skanska Commercial Development Europe',
    subContractor: 'Maćków Pracownia Projektowa',
    overview: 'Seven-story, 17,000 m² Class A office building completing the Szczytnicka Street sustainable office cluster alongside Green Day, anchored by Business Link flexible workspaces and KPMG.',
    scopeOfWork: [
      'Construction of 7-story office building (17,000 m²) and two-level underground garage',
      'Turnkey flexible coworking fit-out for Business Link',
      'Landscaped public courtyard connecting seamlessly with neighboring Green Day'
    ],
    engineeringChallenges: [
      'Designing high-density acoustic and ventilation zoning for shared coworking hubs',
      'Coordinating construction logistics beside an occupied major banking facility (Green Day)'
    ],
    ourSolution: [
      'Modular MEP zoning supporting both enterprise headquarters and dynamic coworking pods',
      'Zero-disruption construction staging preserving neighboring tenant access'
    ],
    architecturalIntent: [
      'Warm anodized aluminum and glass facade matching the Szczytnicka Street rhythm',
      'Barrier-free step-free access from street to rooftop terraces'
    ],
    esgMetricsList: [
      { category: 'LEED Standard', details: 'LEED Platinum Certified' },
      { category: 'Accessibility', details: 'Building Without Barriers certified for inclusive universal design' }
    ],
    projectOutcome: 'Rapidly leased and sold for €51 million, demonstrating sustained investor appetite for sustainable Wrocław offices.'
  },
  {
    id: 'nowy-targ-wroclaw',
    title: 'Nowy Targ',
    category: 'Commercial',
    description: 'Delivered approximately 20,000 m² of leasable offices. The property was sold in a portfolio with two Kraków buildings.',
    longDescription: 'Delivered in 2019 in Wrocław’s historic Old Town on Nowy Targ square, the Nowy Targ office building provides ~20,000 m² of LEED Platinum and WELL-certified workspace. It features a green roof, anti-smog pavements, and was later sold as part of a landmark Polish office portfolio.',
    location: 'Wrocław, Poland',
    status: 'Completed',
    completionYear: 2019,
    image: nowyTargImg,
    greenMetrics: {
      leedRating: 'LEED Platinum & WELL Core & Shell',
      carbonReduction: 'Smog-eating concrete plaza + 100% green electricity',
      waterSaved: 'Rainwater retention green roof & low-flow fixtures'
    },
    featured: false,
    country: 'Poland',
    sector: 'Commercial',
    subSector: 'Old Town Sustainable Office',
    budget: '~€48 Million',
    timeline: '2017–2019',
    contractor: 'Skanska S.A. / Skanska Commercial Development Europe',
    subContractor: 'Maćków Pracownia Projektowa',
    overview: 'Seven-story, 20,000 m² architectural landmark framing Wrocław’s historic Nowy Targ square, awarded Polish Architectural Prize recognition for blending contemporary greenery with Old Town proportions.',
    scopeOfWork: [
      'Construction of 7-story office building (20,000 m²) and 2-level underground parking',
      'Installation of an expansive accessible green roof and inner patio gardens',
      'Photocatalytic anti-smog pedestrian paving around Nowy Targ square'
    ],
    engineeringChallenges: [
      'Excavating underground parking in an archaeologically sensitive medieval market square',
      'Matching historic Old Town urban scale with modern deep-plan office lighting'
    ],
    ourSolution: [
      'Inner daylight atrium bringing natural sunshine into the heart of deep floor plates',
      'Phased archaeological documentation integrated smoothly into foundation scheduling'
    ],
    architecturalIntent: [
      'Rhythmic stone-and-copper-toned fins echoing historic Wrocław tenement proportions',
      'Lush cascading courtyard greenery and public retail ground floor'
    ],
    esgMetricsList: [
      { category: 'LEED & WELL', details: 'LEED Platinum, WELL Core & Shell, and Building Without Barriers certified' },
      { category: 'Air Purification', details: 'Anti-smog concrete pavement actively decomposes vehicle NOx emissions' }
    ],
    projectOutcome: 'Won major Polish architectural honors and formed the anchor of a landmark multi-city portfolio sale alongside Kraków buildings.'
  },
  {
    id: 'high5ive-krakow',
    title: 'High5ive',
    category: 'Commercial',
    description: 'Delivered the office campus in stages. The final building was Skanska’s first Kraków project to seek WELL Core & Shell certification.',
    longDescription: 'Completed across multiple stages through 2022 next to Kraków Główny central railway station, High5ive is a five-building, ~70,000 m² Class A office campus developed by Skanska. Its final phase became Skanska’s first Kraków project to pursue WELL Core & Shell certification alongside LEED Platinum.',
    location: 'Kraków, Poland',
    status: 'Completed',
    completionYear: 2022,
    image: high5iveImg,
    greenMetrics: {
      leedRating: 'LEED Platinum & WELL Core & Shell',
      carbonReduction: '100% green power, anti-smog pavements & bike-first transit access',
      waterSaved: 'Greywater recovery & rainwater retention landscapes'
    },
    featured: false,
    country: 'Poland',
    sector: 'Commercial',
    subSector: 'Transit-Oriented Office Campus',
    budget: '~€150 Million (Campus Total)',
    timeline: '2016–2022',
    contractor: 'Skanska S.A. / Skanska Commercial Development Europe',
    subContractor: 'NS Moon Studio',
    overview: 'A vibrant five-building office campus along Pawia Street beside Kraków’s main rail and tram terminal, integrating public coworking plazas, basketball courts, green terraces, and 450+ bicycle spaces.',
    scopeOfWork: [
      'Staged development of five Class A office buildings totaling ~70,000 m²',
      'Public sports, leisure, and landscaped campus courtyard',
      'Anti-smog photocatalytic pavements and smart energy-metering systems',
      'WELL Core & Shell air, water, and acoustic commissioning on the final building'
    ],
    engineeringChallenges: [
      'Constructing five sequential phases directly adjacent to active main-line railway tracks and historic city center',
      'Delivering uninterrupted pedestrian access for earlier-phase tenants during later builds'
    ],
    ourSolution: [
      'Vibration-isolated foundations near rail tracks and phased acoustic hoarding',
      'Hospital-grade air filtration protecting indoor workspaces from Kraków’s winter air particulates'
    ],
    architecturalIntent: [
      'Dynamic facade modules inspired by Kraków’s university and rail heritage',
      'Car-free landscaped central pedestrian spine with active ground-floor cafes'
    ],
    esgMetricsList: [
      { category: 'LEED & WELL', details: 'LEED Platinum campus with WELL Core & Shell certification on final phase' },
      { category: 'Active Transit', details: 'Direct access to Kraków Główny rail/tram hub and 450+ cyclist stalls' }
    ],
    projectOutcome: 'Became Kraków’s premier technology and shared-services hub, housing ABB, PwC, and Schibsted.'
  },
  {
    id: 'silesia-business-park-katowice',
    title: 'Silesia Business Park',
    category: 'Commercial',
    description: 'Developed the office park in stages. The last building, Block D, added approximately 12,000 m².',
    longDescription: 'Completed in stages through 2018 along Chorzowska Street in Katowice, Silesia Business Park is a four-building, 48,000 m² office park developed by Skanska. Its final tower, Block D (~12,000 m²), completed the iconic striped-facade campus affectionately nicknamed "Tiramisu" by locals.',
    location: 'Katowice, Poland',
    status: 'Completed',
    completionYear: 2018,
    image: silesiaBusinessParkImg,
    greenMetrics: {
      leedRating: 'LEED Gold (Certified Across All 4 Blocks)',
      carbonReduction: 'High-efficiency HVAC, LED lighting & solar shading fins',
      waterSaved: 'Low-flow fixtures & landscaped stormwater retention'
    },
    featured: false,
    country: 'Poland',
    sector: 'Commercial',
    subSector: 'Multi-Phase Regional Business Park',
    budget: '~€95 Million (Campus Total)',
    timeline: '2013–2018',
    contractor: 'Skanska S.A. / Skanska Commercial Development Europe',
    subContractor: 'Medusa Group',
    overview: 'Four uniform 12-story office buildings (Blocks A, B, C, and D) totaling ~48,000 m² along Katowice’s main thoroughfare, connected by a landscaped pedestrian park with outdoor fitness and seating zones.',
    scopeOfWork: [
      'Staged development of four 12-story Class A office buildings (12,000 m² each)',
      'Completion of Block D adding final ~12,000 m² and campus amenities',
      'Subsurface parking garages and transit-linked pedestrian walkways'
    ],
    engineeringChallenges: [
      'Engineering deep foundations in former Upper Silesian coal-mining terrain prone to ground movement',
      'Maintaining visual architectural unity across four buildings built over five years'
    ],
    ourSolution: [
      'Mining-subsidence-resilient reinforced concrete foundation rafts and rigid core framing',
      'Consistent horizontal black, white, and gold-toned anodized facade cladding'
    ],
    architecturalIntent: [
      'Playful layered horizontal stripes creating an unmistakable regional landmark',
      'Green recreational lawns and outdoor workstations between all four blocks'
    ],
    esgMetricsList: [
      { category: 'LEED Standard', details: 'LEED Gold Certified across all four phases (Blocks A–D)' },
      { category: 'Brownfield Remediation', details: 'Revitalized post-industrial Katowice land into a thriving green office hub' }
    ],
    projectOutcome: 'Became Upper Silesia’s largest modern business services hub, anchoring global employers including PwC, Capgemini, and Accenture.'
  },
  {
    id: 'visionary-prague',
    title: 'Visionary',
    category: 'Commercial',
    description: 'Developed an office building near Holešovice railway station. CA Immo purchased the completed property.',
    longDescription: 'Completed and sold to CA Immo in 2018, Visionary is a 23,000 m² sustainable office building in Prague 7’s Holešovice district near Nádraží Holešovice metro and rail station. It was the first building in the Czech Republic to achieve WELL Core & Shell certification alongside LEED Platinum.',
    location: 'Prague, Czech Republic',
    status: 'Completed',
    completionYear: 2018,
    image: visionaryPragueImg,
    greenMetrics: {
      leedRating: 'LEED Platinum & First WELL Certified in Czech Republic',
      carbonReduction: 'LED smart lighting, heat recovery & green roof cooling',
      waterSaved: 'Rainwater collection & low-flow sanitary fixtures'
    },
    featured: false,
    country: 'Czech Republic',
    sector: 'Commercial',
    subSector: 'Wellness & Smart Office Building',
    budget: '~€68 Million (Sale Value)',
    timeline: '2016–2018',
    contractor: 'Skanska Property Czech Republic / Skanska a.s.',
    subContractor: 'Jakub Cigler Architekti',
    overview: 'Seven-story, 23,000 m² Class A office building featuring a signature rooftop running track, outdoor cinema courtyard, public kindergarten, and direct metro/rail connectivity in Prague 7.',
    scopeOfWork: [
      'Construction of 7-story smart office building (23,000 m²) and underground garage',
      'Installation of Prague’s first rooftop athletic running track',
      'Helvar smart circadian lighting and Connected by Skanska mobile building app',
      'Public garden courtyard and ground-floor retail/kindergarten'
    ],
    engineeringChallenges: [
      'Integrating a shock-absorbing rooftop running track above quiet executive office floors',
      'Meeting both LEED Platinum and WELL Gold standards for the first time in Czechia'
    ],
    ourSolution: [
      'Acoustic elastomer isolation beneath the rooftop running track surface',
      'Hospital-grade fresh air filtration and circadian-tuned LED office lighting'
    ],
    architecturalIntent: [
      'Cascading glass terraces opening toward a green community courtyard',
      'Active wellness culture symbolized by the rooftop track overlooking Prague'
    ],
    esgMetricsList: [
      { category: 'Czech WELL Pioneer', details: 'First WELL Core & Shell certified office building in the Czech Republic' },
      { category: 'LEED Standard', details: 'LEED Platinum Certified' }
    ],
    projectOutcome: 'Fully leased to Accenture and Business Link and acquired by CA Immo for €68 million in 2018.'
  },
  {
    id: 'parkview-prague',
    title: 'Parkview',
    category: 'Commercial',
    description: 'Developed a LEED Platinum office building that earned 97 certification points. Skanska subsequently sold it to Deka Immobilien for €77 million.',
    longDescription: 'Completed in 2020 in Prague 4’s Pankrác business district, Parkview is a 16,000 m² office building developed by Skanska that earned an extraordinary 97 points under LEED Platinum—making it one of the highest-scoring green buildings in the world—before its €77 million sale to Deka Immobilien.',
    location: 'Prague, Czech Republic',
    status: 'Completed',
    completionYear: 2020,
    image: parkviewPragueImg,
    greenMetrics: {
      leedRating: 'LEED Platinum (97 Points) & WELL Gold',
      carbonReduction: '45%+ energy savings via chilled beams & dynamic exterior blinds',
      waterSaved: 'Rainwater & greywater loop cuts potable water ~50%'
    },
    featured: false,
    country: 'Czech Republic',
    sector: 'Commercial',
    subSector: 'Ultra-Green Smart Office',
    budget: '~€77 Million (Sale Value)',
    timeline: '2018–2020',
    contractor: 'Skanska Commercial Development Europe / Skanska a.s.',
    subContractor: 'Richard Meier & Partners / Cuboid Architekti',
    overview: 'Designed by Pritzker Prize-winning firm Richard Meier & Partners with Cuboid Architekti, Parkview delivers 16,000 m² across nine stories overlooking Central Park Pankrác, bathed in natural light through white sculptural louvers.',
    scopeOfWork: [
      'Construction of 9-story white-architectural-facade office building (16,000 m²)',
      'Installation of automated sun-tracking exterior shading and active chilled beams',
      'Atrium courtyard garden, rooftop terrace, and underground EV-ready parking'
    ],
    engineeringChallenges: [
      'Achieving 97/110 LEED Platinum points—among the highest globally in commercial real estate',
      'Delivering Richard Meier’s signature crisp white facade tolerances under Czech winter weather'
    ],
    ourSolution: [
      'Precision-milled white aluminum shading fins paired with triple glazing and LED daylight dimming',
      'Integrated rainwater/greywater recycling and 100% renewable power procurement'
    ],
    architecturalIntent: [
      'Timeless modernist white-and-glass composition framing Central Park views',
      'Soaring daylit central atrium maximizing indoor spatial quality'
    ],
    esgMetricsList: [
      { category: 'LEED World Leader', details: 'LEED v4 Platinum Certified with 97 points' },
      { category: 'Wellness & Connectivity', details: 'WELL Gold and WiredScore Certified' }
    ],
    projectOutcome: 'Won Best Office Development in Czechia and sold to Deka Immobilien for €77 million in 2021.'
  },
  {
    id: 'riverview-prague',
    title: 'Riverview',
    category: 'Commercial',
    description: 'Completed the Prague 5 office building and handed space over to its principal tenant, pharmaceutical company MSD.',
    longDescription: 'Completed in 2014 along the Vltava River embankment in Prague 5 (Smíchov), Riverview is a 7,000 m² LEED Gold boutique office building developed by Skanska and fully leased as an innovation hub to global pharmaceutical leader MSD (Merck).',
    location: 'Prague, Czech Republic',
    status: 'Completed',
    completionYear: 2014,
    image: riverviewPragueImg,
    greenMetrics: {
      leedRating: 'LEED Gold (Certified)',
      carbonReduction: 'High-efficiency curtain wall & free-cooling ventilation',
      waterSaved: 'Low-flow fixtures & flood-resilient riverfront landscaping'
    },
    featured: false,
    country: 'Czech Republic',
    sector: 'Commercial',
    subSector: 'Riverfront Corporate Office',
    budget: '~€22 Million',
    timeline: '2013–2014',
    contractor: 'Skanska Property Czech Republic / Skanska a.s.',
    subContractor: 'Tengbom',
    overview: 'Seven-story, 7,000 m² Class A office building overlooking the Vltava River and Vyšehrad Castle, customized with open innovation labs and terraces for pharmaceutical company MSD.',
    scopeOfWork: [
      'Construction of 7-story riverside office building (7,000 m²) and 2-level garage',
      'Turnkey agile workspace fit-out for MSD Global Innovation Center',
      'Riverfront flood protection walls and landscaped terraces'
    ],
    engineeringChallenges: [
      'Building directly beside the Vltava River in a floodplain zone',
      'Delivering rapid tenant occupancy approval within 16 months of groundbreaking'
    ],
    ourSolution: [
      'Watertight concrete basement tubbing and elevated critical electrical rooms',
      'Modular MEP installation enabling seamless MSD IT lab integration'
    ],
    architecturalIntent: [
      'Scandinavian simplicity with warm brick-and-glass riverfront facades',
      'Panoramic river terraces overlooking historic Vyšehrad'
    ],
    esgMetricsList: [
      { category: 'LEED Standard', details: 'LEED Gold Certified' },
      { category: 'Active Commute', details: 'Direct access to Vltava riverfront cycling path and Smíchov metro' }
    ],
    projectOutcome: 'Achieved 100% occupancy with MSD and sold to institutional investors immediately upon completion.'
  },
  {
    id: 'green-house-budapest',
    title: 'Green House',
    category: 'Commercial',
    description: 'Hungary’s first commercial office project to achieve LEED Platinum certification.',
    longDescription: 'Completed in December 2012 in Budapest’s 13th District (Váci Corridor), Green House became Hungary’s first commercial office project to earn LEED Platinum certification. Offering ~17,800 m² of flexible green workspace, it set the benchmark for sustainable corporate development across Hungary.',
    location: 'Budapest, Hungary',
    status: 'Completed',
    completionYear: 2012,
    image: greenHouseBudapestImg,
    greenMetrics: {
      leedRating: 'LEED Platinum (First in Hungary)',
      carbonReduction: '35%+ energy reduction via geothermal heat pumps & daylight controls',
      waterSaved: 'Rainwater garden irrigation & ultra-low-flow fixtures (~50% reduction)'
    },
    featured: false,
    country: 'Hungary',
    sector: 'Commercial',
    subSector: 'Green Pioneer Office Building',
    budget: '~€36 Million (Sale Value)',
    timeline: '2011–2012',
    contractor: 'Skanska Property Hungary / Skanska',
    subContractor: 'DPD / DPI Architecture',
    overview: 'A 17,800 m² seven-story office building on Kassák Lajos Street designed around a lush central garden oasis, featuring geothermal heat pumps, bicycle facilities, and solar water heating.',
    scopeOfWork: [
      'Construction of 7-story office complex (17,800 m²) and 3-level underground parking',
      'Installation of geothermal heat-pump system and rooftop solar thermal collectors',
      'Landscaped inner courtyard garden and rainwater harvesting cistern'
    ],
    engineeringChallenges: [
      'Pioneering Hungary’s very first LEED Platinum commercial office certification',
      'Eliminating urban heat island effects on a dense inner-city parcel'
    ],
    ourSolution: [
      'High-albedo white roofing paired with lush courtyard trees and rainwater-irrigated lawns',
      'Geothermal heat-exchange loops cutting fossil gas reliance dramatically'
    ],
    architecturalIntent: [
      'Clean white facade with bright vertical green-accented sunshades',
      'Quiet leafy inner courtyard providing an oasis in central Budapest'
    ],
    esgMetricsList: [
      { category: 'National Milestone', details: 'First commercial office building in Hungary to achieve LEED Platinum' },
      { category: 'Renewable Thermal', details: 'Geothermal heat pumps and rooftop solar thermal water heating' }
    ],
    projectOutcome: 'Anchored Avis Budget Group’s regional center and catalyzed Hungary’s green real estate movement.'
  },
  {
    id: 'mill-park-budapest',
    title: 'Mill Park',
    category: 'Commercial',
    description: 'Delivered its eighth Hungarian development in Budapest’s 9th District. Occupiers included IT Services Hungary.',
    longDescription: 'Opened in 2018 in Budapest’s 9th District (Ferencváros) cultural quarter, Mill Park was Skanska’s eighth commercial development in Hungary. Totaling ~36,000 m² across two interconnected buildings around a 5,000 m² inner park, it achieved LEED Gold certification and welcomed major tenants including IT Services Hungary.',
    location: 'Budapest, Hungary',
    status: 'Completed',
    completionYear: 2018,
    image: millParkBudapestImg,
    greenMetrics: {
      leedRating: 'LEED Gold (Certified)',
      carbonReduction: 'High-efficiency HVAC, LED lighting & smart energy metering',
      waterSaved: 'Low-flow fixtures & drought-tolerant 5,000 m² park landscaping'
    },
    featured: false,
    country: 'Hungary',
    sector: 'Commercial',
    subSector: 'Urban Office Campus',
    budget: '~€95 Million',
    timeline: '2016–2018',
    contractor: 'Skanska Commercial Development Europe',
    subContractor: 'Studio A4 / DVM Group',
    overview: 'Two Class A office buildings totaling 36,000 m² surrounding an expansive 5,000 m² public garden courtyard near the National Theatre and Müpa cultural hub in Budapest’s 9th District.',
    scopeOfWork: [
      'Construction of twin Class A office buildings (36,000 m²) and underground parking',
      'Creation of a 5,000 m² public landscaped inner park with outdoor Wi-Fi workstations',
      'Turnkey technology-campus fit-out for IT Services Hungary'
    ],
    engineeringChallenges: [
      'Integrating a 5,000 m² soil-depth green park directly over a multi-level underground parking deck',
      'Delivering high-density IT enterprise cooling and power resilience'
    ],
    ourSolution: [
      'Reinforced structural podium slab engineered for mature trees and stormwater retention',
      'Dual-feed power redundancy and quiet chilled-water office climate control'
    ],
    architecturalIntent: [
      'Contemporary brickwork-and-glass facade honoring Ferencváros’s historic mill heritage',
      'Generous green park oasis accessible to tenants and neighborhood residents'
    ],
    esgMetricsList: [
      { category: 'LEED Standard', details: 'LEED Gold Certified' },
      { category: 'Urban Greening', details: '5,000 m² landscaped park boosting local biodiversity and cooling' }
    ],
    projectOutcome: 'Marked Skanska’s eighth Hungarian success and anchored Budapest’s revitalized Millennium City Center business district.'
  },
  {
    id: 'nordic-light-trio-budapest',
    title: 'Nordic Light Trio',
    category: 'Commercial',
    description: 'Delivered the third phase of Nordic Light, adding approximately 14,000 m² through a €29 million investment.',
    longDescription: 'Completed in 2020 on Budapest’s Váci Corridor, Nordic Light Trio delivered the third and final phase of Skanska’s Nordic Light office complex—adding approximately 14,000 m² of LEED Platinum and WELL-ready workspace through a €29 million investment.',
    location: 'Budapest, Hungary',
    status: 'Completed',
    completionYear: 2020,
    image: nordicLightTrioImg,
    greenMetrics: {
      leedRating: 'LEED Platinum (Certified)',
      carbonReduction: 'LED circadian lighting, heat recovery & smart building app',
      waterSaved: 'Rainwater-fed garden & low-flow sanitaryware'
    },
    featured: false,
    country: 'Hungary',
    sector: 'Commercial',
    subSector: 'Sustainable Office Phase III',
    budget: '€29 Million',
    timeline: '2018–2020',
    contractor: 'Skanska Commercial Development Europe',
    subContractor: 'MÉRTÉK Architectural Studio',
    overview: 'Six-story, 14,000 m² office building completing the 40,000+ m² Nordic Light campus in Budapest’s 13th District, offering flexible open floors, green terraces, and seamless smart-building mobile integration.',
    scopeOfWork: [
      'Construction of Nordic Light Phase III (14,000 m² GLA) and underground garage',
      'Integration with the shared Nordic Light landscaped garden courtyard',
      'Connected by Skanska smart-building platform and EV charging stations'
    ],
    engineeringChallenges: [
      'Constructing the final phase adjacent to two fully occupied corporate office buildings',
      'Delivering strict LEED Platinum energy targets during pandemic supply-chain disruptions'
    ],
    ourSolution: [
      'Acoustic construction screening and dedicated delivery corridors shielding active neighbors',
      'High-efficiency heat-recovery ventilation and automated external shading'
    ],
    architecturalIntent: [
      'Scandinavian light-filled aesthetic with warm natural interior materials',
      'Direct pedestrian connectivity across the three-phase Nordic Light campus'
    ],
    esgMetricsList: [
      { category: 'LEED Standard', details: 'LEED Platinum Certified' },
      { category: 'Smart Workplace', details: 'Equipped with touchless mobile access and real-time environmental monitoring' }
    ],
    projectOutcome: 'Completed on schedule in 2020 and acquired by a Korean institutional real estate trust.'
  },
  {
    id: 'equilibrium-bucharest',
    title: 'Equilibrium office complex',
    category: 'Commercial',
    description: 'Delivered two buildings in the Barbu Văcărescu district. The first was completed in 2019 and the second in 2022.',
    longDescription: 'Developed by Skanska in Bucharest’s Barbu Văcărescu business corridor, the Equilibrium office complex delivers ~40,700 m² across two 12-story Class A buildings completed in 2019 (Equilibrium 1) and 2022 (Equilibrium 2). The campus achieved LEED Platinum, WELL Health-Safety, and Romania’s first WiredScore Platinum certification.',
    location: 'Bucharest, Romania',
    status: 'Completed',
    completionYear: 2022,
    image: equilibriumBucharestImg,
    greenMetrics: {
      leedRating: 'LEED Platinum & WiredScore Platinum',
      carbonReduction: '100% renewable electricity, LED dimming & low-energy HVAC',
      waterSaved: 'Low-flow fixtures & drought-tolerant 3,500 m² green plaza'
    },
    featured: false,
    country: 'Romania',
    sector: 'Commercial',
    subSector: 'Two-Phase Smart Office Campus',
    budget: '~€90 Million (Combined Complex)',
    timeline: '2017–2022',
    contractor: 'Skanska Commercial Development Europe',
    subContractor: 'PED / Arhipera / Bog’Art',
    overview: 'A 40,700 m² two-building campus in northern Bucharest featuring Equilibrium 1 (2019) and Equilibrium 2 (2022), linked by a 3,500 m² landscaped outdoor relaxation park with solar-powered benches and outdoor meeting pods.',
    scopeOfWork: [
      'Phased construction of Equilibrium 1 (20,800 m², 2019) and Equilibrium 2 (19,900 m², 2022)',
      '3,500 m² green urban courtyard with solar-charging outdoor workspace pods',
      'Seismic-resilient reinforced concrete framing and triple-glazed curtain wall',
      'Integration of Romania’s first WiredScore Platinum digital resilience backbone'
    ],
    engineeringChallenges: [
      'Engineering high seismic resilience for twin 12-story towers in Bucharest’s Vrancea earthquake zone',
      'Achieving top-tier digital connectivity and LEED Platinum simultaneously'
    ],
    ourSolution: [
      'Deep seismic pile foundations and ductile shear-wall concrete cores',
      'Dual-entry fiber-optic infrastructure, emergency power redundancy, and 100% green power sourcing'
    ],
    architecturalIntent: [
      'Clean contemporary glass towers stepping down into a lush car-free public park',
      'Flexible column-free interiors tailored to hybrid work-life balance'
    ],
    esgMetricsList: [
      { category: 'Certifications', details: 'LEED Platinum, Net Zero Carbon ready, Access4you, and Romania’s first WiredScore Platinum' },
      { category: 'Green Power', details: '100% of building electricity sourced from certified renewable energy' }
    ],
    projectOutcome: 'Established a benchmark for sustainable, digitally resilient workplaces in Romania, attracting leading global tenants and institutional buyers.'
  }
];

