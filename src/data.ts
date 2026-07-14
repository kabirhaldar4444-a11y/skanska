/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, SustainabilityPillar, Job, Article, TeamMember, Office } from './types';

import greenEngineer from './assets/images/green_engineer_1783406218990.jpg';

import fukutokuToyosu from './assets/images/fukutoku_toyosu.png';
import azabudaiHills from './assets/images/azabudai_hills.png';
import takanawaGateway from './assets/images/takanawa_gateway.png';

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

export const PROJECTS: Project[] = [
  {
    id: 'mumbai-metro-line-3',
    title: 'Mumbai Metro Line 3 (Alstom)',
    category: 'Infrastructure',
    description: 'Collaborative rolling stock, signalling, and communication systems package implemented by France\'s Alstom for Mumbai Metro Line 3.',
    longDescription: 'A key transit infrastructure package in India, implemented in collaboration with France\'s Alstom. The scope of work includes the delivery of state-of-the-art rolling stock, advanced signalling systems, and integrated communication networks for the underground Mumbai Metro Line 3 corridor. The project significantly enhances public transit capacity and reduces carbon emissions in Mumbai.',
    location: 'Mumbai, India',
    status: 'Under Construction',
    completionYear: 2026,
    image: mumbaiAlstomRollingStock,
    greenMetrics: {
      leedRating: 'Targeting Platinum',
      carbonReduction: 'Reduces daily urban vehicle emissions by 30%',
      renewableEnergy: 'Regenerative braking feeds power back to grid',
      waterSaved: 'N/A'
    },
    featured: true
  },
  {
    id: 'kochi-metro',
    title: 'Kochi Metro Signalling & Rolling Stock',
    category: 'Infrastructure',
    description: 'Successfully completed signalling and rolling stock procurement package delivered by Alstom for the Kochi Metro transit system.',
    longDescription: 'A flagship urban mobility project in Kerala, executed by France\'s Alstom. The completed scope of work includes advanced Communication-Based Train Control (CBTC) signalling systems and modern rolling stock. Kochi Metro is recognized as one of India\'s greenest metros, utilizing solar energy and sustainable design practices.',
    location: 'Kochi, India',
    status: 'Completed',
    completionYear: 2023,
    image: kochiAlstomSignalling,
    greenMetrics: {
      leedRating: 'Platinum (Certified)',
      carbonReduction: 'Offsets 15,000 tons of CO2 annually',
      renewableEnergy: '100% of stations powered by rooftop solar',
      waterSaved: 'Rainwater harvesting at all elevated stations'
    },
    featured: false
  },
  {
    id: 'chennai-metro-phase-2-alstom',
    title: 'Chennai Metro Phase II (Alstom Trains)',
    category: 'Infrastructure',
    description: 'Ongoing manufacturing and supply of high-tech metro trains for Chennai Metro Phase II by Alstom.',
    longDescription: 'An ongoing major rolling stock contract awarded to France\'s Alstom for the manufacturing and delivery of energy-efficient metro trains for Chennai Metro Phase II. The project supports Chennai\'s rapid public transit expansion, focusing on passenger comfort, automation, and reduced energy consumption.',
    location: 'Chennai, India',
    status: 'Under Construction',
    completionYear: 2026,
    image: chennaiAlstom,
    greenMetrics: {
      leedRating: 'Targeting Gold',
      carbonReduction: '20% energy savings through lightweight train bodies',
      renewableEnergy: 'N/A'
    },
    featured: false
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
    featured: false
  },
  {
    id: 'mumbai-metro-siemens',
    title: 'Mumbai Metro Electrification & Automation',
    category: 'Infrastructure',
    description: 'Ongoing electrification, traction power supply, and automation systems package by Siemens for Mumbai Metro.',
    longDescription: 'An ongoing modernization contract by Germany\'s Siemens, delivering electrical substations, overhead catenary lines, traction power supplies, and automated SCADA control systems. The systems ensure reliable, automated, and safe power distribution throughout the expanding Mumbai Metro lines.',
    location: 'Mumbai, India',
    status: 'Under Construction',
    completionYear: 2026,
    image: mumbaiSiemensElectrification,
    greenMetrics: {
      leedRating: 'Targeting Gold',
      carbonReduction: 'High-efficiency power lines reduce transmission loss by 15%'
    },
    featured: false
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
    featured: false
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
    featured: false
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
      carbonReduction: 'Saves millions of travel hours and commercial aviation emissions'
    },
    featured: true
  },
  {
    id: 'chennai-metro-phase-2-typsa',
    title: 'Chennai Metro Phase II Design Consultancy',
    category: 'Infrastructure',
    description: 'Structural and civil design consultancy support by Spain\'s TYPSA for Chennai Metro Phase II.',
    longDescription: 'Design consultancy contract executed by Spain\'s TYPSA for Chennai Metro Phase II. TYPSA is responsible for the architectural and structural design of key elevated sections, terminal hubs, and alignment interfaces. The sustainable design focuses on light optimization, passive ventilation, and integrated green spaces.',
    location: 'Chennai, India',
    status: 'Under Construction',
    completionYear: 2026,
    image: chennaiTypsa,
    greenMetrics: {
      leedRating: 'Targeting Gold'
    },
    featured: false
  },
  {
    id: 'mumbai-trans-harbour',
    title: 'Mumbai Trans Harbour Link (Fincantieri)',
    category: 'Infrastructure',
    description: 'Engineering and technological support for packages of Atal Setu by Italy\'s Fincantieri Infrastructure.',
    longDescription: 'A massive engineering masterpiece spanning 21.8 km across the sea. Italy\'s Fincantieri Infrastructure provided specialized engineering support, structural technology, and design verification for packages of the steel deck and spans. Atal Setu dramatically cuts commute times between Mumbai and Navi Mumbai, reducing traffic congestion.',
    location: 'Mumbai, India',
    status: 'Completed',
    completionYear: 2024,
    image: atalSetuFincantieri,
    greenMetrics: {
      leedRating: 'Certified Resilient Infrastructure',
      carbonReduction: 'Saves 25,000 liters of fuel daily by streamlining traffic'
    },
    featured: false
  },
  {
    id: 'mumbai-metro-abb',
    title: 'Mumbai Metro Electrification (ABB)',
    category: 'Infrastructure',
    description: 'Power distribution, electrification, and switchgear technologies supplied by Switzerland\'s ABB.',
    longDescription: 'Ongoing electrification package by Switzerland\'s ABB, supplying state-of-the-art power distribution substations, high-voltage switchgears, and digital grid monitoring systems. The technology protects the metro\'s electric network against power surges while maximizing electrical efficiency.',
    location: 'Mumbai, India',
    status: 'Under Construction',
    completionYear: 2026,
    image: mumbaiAbbElectrification,
    greenMetrics: {
      leedRating: 'Targeting Gold'
    },
    featured: false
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
    featured: false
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
    featured: true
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
      leedRating: 'Sustainably Certified Waterway'
    },
    featured: false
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
      leedRating: 'Targeting Green Port Certification'
    },
    featured: false
  },
  {
    id: 'mumbai-metro-mott',
    title: 'Mumbai Metro Engineering Consultancy',
    category: 'Infrastructure',
    description: 'General engineering consultancy and construction supervision by UK\'s Mott MacDonald for Mumbai Metro.',
    longDescription: 'Ongoing engineering supervision and quality auditing contract by the UK\'s Mott MacDonald. The consultancy monitors construction quality, underground drilling parameters, and structural integrity across multiple lines of the Mumbai Metro network, ensuring long-term safety and ESG compliance.',
    location: 'Mumbai, India',
    status: 'Under Construction',
    completionYear: 2026,
    image: mottMacdonaldConsultancy,
    greenMetrics: {
      leedRating: 'Targeting Gold'
    },
    featured: false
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
      leedRating: 'Targeting Green Highway Certification'
    },
    featured: false
  },
  {
    id: 'mumbai-metro-doppelmayr',
    title: 'Mumbai Metro Ropeway & Cable Transit',
    category: 'Infrastructure',
    description: 'Successfully completed ropeway feeder and urban cable car transit system by Austria\'s Doppelmayr.',
    longDescription: 'An innovative urban ropeway feeder transit system executed by Austria\'s Doppelmayr. The completed project connects dense neighborhoods directly to major Mumbai Metro stations via overhead cable cars. The electric ropeway provides a zero-emission, fast, and traffic-free feeder option for thousands of daily commuters.',
    location: 'Mumbai, India',
    status: 'Completed',
    completionYear: 2024,
    image: doppelmayrRopeway,
    greenMetrics: {
      leedRating: 'Platinum (Certified)',
      carbonReduction: 'Eliminates local auto-rickshaw emissions by 100%'
    },
    featured: false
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
      leedRating: 'Targeting Green Port Certification'
    },
    featured: false
  }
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
    image: azabudaiHills,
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
