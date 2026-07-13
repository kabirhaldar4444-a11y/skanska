/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, SustainabilityPillar, Job, Article, TeamMember, Office } from './types';

import sustainableHero from './assets/images/sustainable_hero_1783406154435.jpg';
import massTimberProject from './assets/images/mass_timber_project_1783406176067.jpg';
import ecoInfrastructure from './assets/images/eco_infrastructure_1783406195289.jpg';
import greenEngineer from './assets/images/green_engineer_1783406218990.jpg';

export const PROJECTS: Project[] = [
  {
    id: 'helix-tower',
    title: 'The Helix Tower',
    category: 'Commercial',
    description: 'A striking 42-story commercial skyscraper boasting a continuous vertical garden, dual-axis wind turbines, and smart photovolatic double glazing.',
    longDescription: 'The Helix Tower redefines the Seattle skyline as a pinnacle of bio-adaptive engineering. Incorporating a spiraling vertical ecosystem of native evergreen foliage, the building reduces the local urban heat island effect while filtering micro-pollutants. Its envelope is clad in next-generation photovoltaic cells integrated directly into the window glazing, coupled with low-embodied carbon concrete structure that sequesters CO2 during fabrication.',
    location: 'Seattle, WA',
    status: 'Completed',
    completionYear: 2025,
    image: sustainableHero,
    greenMetrics: {
      leedRating: 'Platinum (Certified)',
      carbonReduction: '48% CO2 emission savings vs typical buildings',
      renewableEnergy: '35% of electricity generated on-site',
      waterSaved: '42% indoor water reduction'
    },
    featured: true
  },
  {
    id: 'cascade-timber-hub',
    title: 'Cascade Mass Timber Hub',
    category: 'Commercial',
    description: 'A sprawling commercial office campus crafted entirely from certified cross-laminated timber (CLT), locking in 4,500 metric tons of carbon.',
    longDescription: 'Located in the heart of Portland, the Cascade Mass Timber Hub is the largest CLT project in the Pacific Northwest. By substituting steel and concrete with sustainably harvested, certified cross-laminated timber, we avoided significant industrial emissions and locked in carbon for the building’s lifecycle. The biophilic interior layout features exposed structural beams, high-efficiency mechanical ventilation, and zero-VOC finishes, maximizing cognitive comfort and air quality for over 2,000 daily occupants.',
    location: 'Portland, OR',
    status: 'Completed',
    completionYear: 2024,
    image: massTimberProject,
    greenMetrics: {
      leedRating: 'Platinum (Certified)',
      carbonReduction: 'Avoided 6,200 MT of CO2 during construction',
      timberVolume: '5,100 cubic meters of locally sourced CLT',
      waterSaved: '55% irrigation water reduction'
    },
    featured: true
  },
  {
    id: 'evergreen-transit',
    title: 'Evergreen Transit Center',
    category: 'Infrastructure',
    description: 'An eco-friendly multi-modal high-speed rail terminal integrated with solar canopies and a modular native-plant green roof.',
    longDescription: 'Evergreen Transit Center serves as a vital arterial link in northern California’s high-speed rail network. Built atop a former brownfield, the site was thoroughly remediated using hyper-accumulator native plant species. The terminal’s sweeping roof is covered in 85,000 square feet of solar panel canopies paired with native drought-tolerant groundcover, capturing up to 1.2 megawatts of electricity and routing millions of gallons of rainwater into an underground bio-filtration and greywater recycling facility.',
    location: 'San Jose, CA',
    status: 'Under Construction',
    completionYear: 2027,
    image: ecoInfrastructure,
    greenMetrics: {
      leedRating: 'Targeting Platinum',
      carbonReduction: 'Near Net-Zero operations footprint',
      renewableEnergy: '1.2 MW photovoltaic peak capacity',
      waterSaved: '100% storm runoff captured & recycled'
    },
    featured: true
  },
  {
    id: 'st-jude-medical',
    title: 'St. Jude Eco-Medical Campus',
    category: 'Healthcare',
    description: 'A healing-focused regional medical center utilizing geothermal wells, natural air induction, and therapeutic outdoor gardens.',
    longDescription: 'The St. Jude Medical Campus integrates high-performance healthcare with advanced sustainable systems. Recognizing the direct connection between environment and human recovery, the building relies on a geothermal closed-loop heating/cooling array, reducing mechanical noise and vibration. Large high-performance windows introduce deep natural light and offer direct views of the therapeutic therapeutic bioswales, while air quality is monitored continuously by multi-sensor air handling units.',
    location: 'Boston, MA',
    status: 'Completed',
    completionYear: 2023,
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1200',
    greenMetrics: {
      leedRating: 'Gold (Certified)',
      carbonReduction: '30% energy efficiency improvement over baseline',
      renewableEnergy: '100% clean power purchase agreement',
      waterSaved: '3,500,000 gallons of drinking water saved annually'
    },
    featured: false
  },
  {
    id: 'oakridge-campus',
    title: 'Oakridge Carbon-Neutral School',
    category: 'Education',
    description: 'A modern, completely electrified public high school prioritizing natural light, mass timber frames, and localized solar microgrids.',
    longDescription: 'Oakridge High School stands as a model for sustainable educational facilities. The building is framed in glulam columns and incorporates a passive ventilation chimney that circulates fresh air naturally without mechanical fans. On-site battery banks store energy harvested from solar solar canopies over the sports courts, providing emergency backup power to the surrounding neighborhood in times of grid stress.',
    location: 'Austin, TX',
    status: 'Planning',
    completionYear: 2028,
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200',
    greenMetrics: {
      leedRating: 'Targeting Net-Zero Energy',
      carbonReduction: '100% operational electrification (no natural gas)',
      renewableEnergy: 'Fully integrated 450kW school rooftop solar grid',
      waterSaved: 'Rainwater harvesting supplies all flush fixtures'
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

At our recently completed **Cascade Mass Timber Hub** in Portland, we avoided over 6,200 metric tons of CO2 compared to a baseline steel design.

### Structural Performance & Fire Safety
A common misconception is that wood buildings are fire hazards. Mass timber panels are engineered by gluing layers of wood at right angles. In fire testing, the outer layers of massive timber char at a predictable, highly slow rate. This char layer seals the interior timber, insulating the structural core and maintaining load-bearing capacity longer than steel, which melts and buckles under intense heat.

### Prefabrication and Speed
Because timber columns and slabs are pre-drilled and cut to millimeter precision in controlled factory environments, on-site construction resembles an assembly process. This reduces:
- Neighborhood noise levels
- On-site dust and debris
- Construction schedules by up to 30%
- Truck traffic to and from the site.

As urban centers continue to expand, Skanska is committed to expanding the limits of heavy timber engineering to construct resilient, carbon-negative communities.`,
    image: massTimberProject,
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

Our transit development at **Evergreen Transit Center** represents our largest carbon-mineralization installation, setting a new benchmark for low-carbon infrastructure in California.`,
    image: ecoInfrastructure,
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

Our **Helix Tower** project in Seattle utilizes customized semi-transparent BIPV windows. This allows natural light to enter the offices, while harvesting solar energy from the building’s massive vertical exposure, generating up to 35% of the tower's active power needs.

### Biophilic Envelopes and Air Filtering
A smart facade is more than just electrical engineering. Dynamic external shading panels respond automatically to the sun’s trajectory, optimizing daylight while preventing solar glare and heat load. Additionally, the vertical gardens engineered on Helix Tower's western facade filter storm runoff and provide natural evaporative cooling, creating a microclimate that reduces mechanical cooling requirements.

By thinking of buildings as active living trees rather than static steel boxes, we can create vertical cities that generate, conserve, and cleanse their local environments.`,
    image: sustainableHero,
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
