/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, SustainabilityPillar, Job, Article, TeamMember, Office } from './types';

import greenEngineer from './assets/images/green_engineer_1783406218990.jpg';

import hanedaAirport from './assets/images/haneda_airport.png';
import fukutokuToyosu from './assets/images/fukutoku_toyosu.png';
import azabudaiHills from './assets/images/azabudai_hills.png';
import shibuyaSakura from './assets/images/shibuya_sakura.png';
import takanawaGateway from './assets/images/takanawa_gateway.png';
import hokkaidoHvdc from './assets/images/hokkaido_hvdc.png';
import osakaResort from './assets/images/osaka_resort.png';
import tokyoFlood from './assets/images/tokyo_flood.png';
import hokkaidoWind from './assets/images/hokkaido_wind.png';
import maglevTrain from './assets/images/maglev_train.png';

import tokyoMetroExpansion from './assets/images/tokyo_metro_expansion.png';
import osakaMetroExtension from './assets/images/osaka_metro_extension.png';
import yokohamaMetroExpansion from './assets/images/yokohama_metro_expansion.png';
import nagoyaMetroGreen from './assets/images/nagoya_metro_green.png';
import fukuokaMetroExpansion from './assets/images/fukuoka_metro_expansion.png';
import sapporoMetroMobility from './assets/images/sapporo_metro_mobility.png';
import kyotoMetroDevelopment from './assets/images/kyoto_metro_development.png';
import kobeMetroExtension from './assets/images/kobe_metro_extension.png';
import sendaiMetroExpansion from './assets/images/sendai_metro_expansion.png';
import hiroshimaMetroTransit from './assets/images/hiroshima_metro_transit.png';
import chibaMetroCorridor from './assets/images/chiba_metro_corridor.png';
import kawasakiMetroTransit from './assets/images/kawasaki_metro_transit.png';
import greaterTokyoOrbital from './assets/images/greater_tokyo_orbital.png';
import osakaSmartMetro from './assets/images/osaka_smart_metro.png';
import nagoyaUndergroundRail from './assets/images/nagoya_underground_rail.png';

export const PROJECTS: Project[] = [
  {
    id: 'haneda-airport-expansion',
    title: 'Haneda Airport Terminal 2 International Expansion',
    category: 'Aviation',
    description: 'A major airport infrastructure expansion project completed to increase international passenger capacity at Tokyo\'s Haneda Airport.',
    longDescription: 'A major airport infrastructure expansion project completed to increase international passenger capacity at Tokyo\'s Haneda Airport. The project included a new international terminal section, additional boarding gates, passenger facilities, baggage handling systems, and supporting airside infrastructure. It significantly enhanced Japan\'s global aviation connectivity and operational efficiency.',
    location: 'Tokyo, Japan',
    status: 'Completed',
    completionYear: 2023,
    image: hanedaAirport,
    greenMetrics: {
      leedRating: 'Platinum (Certified)',
      carbonReduction: '28% energy reduction in baggage handling systems',
      renewableEnergy: '20% of terminal energy supplied by solar arrays',
      waterSaved: '35% indoor water reduction'
    },
    featured: false
  },
  {
    id: 'fukutoku-toyosu-redevelopment',
    title: 'Fukutoku–Toyosu District Redevelopment',
    category: 'Commercial',
    description: 'A large mixed-use urban redevelopment project transforming the Yaesu–Nihonbashi area into a modern business and commercial hub.',
    longDescription: 'A large mixed-use urban redevelopment project transforming the Yaesu–Nihonbashi area into a modern business and commercial hub. The development includes premium office towers, retail complexes, hotels, public plazas, underground pedestrian networks, and transport integration. The project strengthens Tokyo\'s position as a global financial and business center.',
    location: 'Tokyo, Japan',
    status: 'Completed',
    completionYear: 2024,
    image: fukutokuToyosu,
    greenMetrics: {
      leedRating: 'Platinum (Certified)',
      carbonReduction: '40% embodied carbon savings in tower structure',
      renewableEnergy: '100% clean power purchase agreement (PPA)',
      waterSaved: '30% rainwater harvesting capacity'
    },
    featured: false
  },
  {
    id: 'azabudai-hills-development',
    title: 'Azabudai Hills Development',
    category: 'Commercial',
    description: 'One of Japan\'s largest urban redevelopment projects featuring high-rise commercial towers, residential buildings, hotels, healthcare facilities, and extensive green spaces.',
    longDescription: 'One of Japan\'s largest urban redevelopment projects featuring high-rise commercial towers, residential buildings, hotels, healthcare facilities, educational institutions, and extensive public green spaces. The project incorporates advanced seismic engineering and sustainable construction practices, creating a modern mixed-use urban district.',
    location: 'Tokyo, Japan',
    status: 'Completed',
    completionYear: 2023,
    image: azabudaiHills,
    greenMetrics: {
      leedRating: 'Platinum (Certified)',
      carbonReduction: '45% CO2 savings through biophilic design and microclimates',
      renewableEnergy: '150 kW peak roof-top solar microgrid',
      waterSaved: '100% storm runoff recycled'
    },
    featured: true
  },
  {
    id: 'shibuya-sakura-stage',
    title: 'Shibuya Sakura Stage Redevelopment',
    category: 'Commercial',
    description: 'A major urban regeneration project completed as part of the Shibuya redevelopment program.',
    longDescription: 'A major urban regeneration project completed as part of the Shibuya redevelopment program. The project includes office towers, retail facilities, hospitality spaces, public plazas, pedestrian connections, and integrated transport infrastructure. It supports economic growth while improving accessibility and public amenities in central Tokyo.',
    location: 'Tokyo, Japan',
    status: 'Completed',
    completionYear: 2024,
    image: shibuyaSakura,
    greenMetrics: {
      leedRating: 'Gold (Certified)',
      carbonReduction: '35% energy efficiency over baseline designs',
      renewableEnergy: '100% green energy sourcing',
      waterSaved: '45% water recycling capacity'
    },
    featured: false
  },
  {
    id: 'takanawa-gateway-city',
    title: 'Takanawa Gateway City Phase 1',
    category: 'Infrastructure',
    description: 'A large-scale transit-oriented development surrounding Takanawa Gateway Station.',
    longDescription: 'A large-scale transit-oriented development surrounding Takanawa Gateway Station. The first phase includes commercial buildings, office space, cultural facilities, public open areas, smart-city infrastructure, and integrated transportation links. The development is designed to create a next-generation urban district with sustainable infrastructure and digital technologies.',
    location: 'Tokyo, Japan',
    status: 'Under Construction',
    completionYear: 2025,
    image: takanawaGateway,
    greenMetrics: {
      leedRating: 'Targeting Platinum',
      carbonReduction: 'Net-Zero operations footprint targeted',
      renewableEnergy: 'Smart solar microgrids across all buildings',
      waterSaved: '100% greywater recycling'
    },
    featured: true
  },
  {
    id: 'hokkaido-honshu-hvdc',
    title: 'Hokkaido–Honshu HVDC Interconnection Expansion',
    category: 'Infrastructure',
    description: 'A major national power transmission project designed to strengthen electricity transfer between Hokkaido and Honshu while supporting Japan\'s renewable transition.',
    longDescription: 'A major national power transmission project designed to strengthen electricity transfer between Hokkaido and Honshu while supporting Japan\'s renewable energy transition. The project includes the construction of new high-voltage direct current (HVDC) transmission corridors, converter stations, underground cable systems, and grid modernization infrastructure. It aims to improve energy security, stabilize electricity supply, and enable large-scale integration of offshore wind generation across northern Japan.',
    location: 'Hokkaido & Honshu, Japan',
    status: 'Planning',
    completionYear: 2032,
    image: hokkaidoHvdc,
    greenMetrics: {
      leedRating: 'Targeting Infrastructure Platinum',
      carbonReduction: 'Enables 100% integration of northern offshore wind power',
      renewableEnergy: 'Transmits 600 MW of clean wind energy',
      waterSaved: 'N/A'
    },
    featured: false
  },
  {
    id: 'osaka-ir-resort',
    title: 'Osaka IR Integrated Resort Development',
    category: 'Commercial',
    description: 'A landmark mixed-use tourism and entertainment development being constructed on Yumeshima Island in Osaka.',
    longDescription: 'A landmark mixed-use tourism and entertainment development being constructed on Yumeshima Island in Osaka. The project includes luxury hotels, convention centers, exhibition halls, entertainment venues, retail facilities, and supporting transport infrastructure. It is expected to significantly boost tourism, create employment opportunities, and strengthen Japan\'s position as a leading international business and leisure destination ahead of long-term regional economic growth.',
    location: 'Osaka, Japan',
    status: 'Under Construction',
    completionYear: 2030,
    image: osakaResort,
    greenMetrics: {
      leedRating: 'Targeting Gold',
      carbonReduction: 'Carbon-neutral resort operations goal',
      renewableEnergy: '2.5 MW peak rooftop solar PV array',
      waterSaved: 'Zero-runoff rainwater recovery'
    },
    featured: false
  },
  {
    id: 'tokyo-metropolitan-flood',
    title: 'Tokyo Metropolitan Underground Flood Protection Expansion',
    category: 'Infrastructure',
    description: 'A large-scale urban resilience project focused on expanding Tokyo\'s underground flood protection and stormwater management infrastructure.',
    longDescription: 'A large-scale urban resilience project focused on expanding Tokyo\'s underground flood protection and stormwater management infrastructure. The development includes deep underground storage tunnels, pumping stations, diversion channels, and advanced flood control systems designed to protect densely populated metropolitan areas from increasingly severe rainfall events. The project supports long-term climate adaptation and urban sustainability objectives.',
    location: 'Tokyo, Japan',
    status: 'Planning',
    completionYear: 2033,
    image: tokyoFlood,
    greenMetrics: {
      leedRating: 'Sustainably certified resilient design',
      carbonReduction: 'Flood prevention saves millions in replacement emissions',
      renewableEnergy: 'Energy-efficient water turbine integration',
      waterSaved: 'Diverts & cleans 500,000 cubic meters of storm runoff'
    },
    featured: false
  },
  {
    id: 'hokkaido-offshore-wind',
    title: 'Hokkaido Offshore Wind Power Development',
    category: 'Infrastructure',
    description: 'A large offshore renewable energy project developed to accelerate Japan\'s transition toward carbon neutrality.',
    longDescription: 'A large offshore renewable energy project developed to accelerate Japan\'s transition toward carbon neutrality. The development includes offshore wind turbine installations, subsea cable networks, offshore substations, grid connection facilities, and marine support infrastructure. The project is expected to deliver substantial clean electricity generation while strengthening domestic renewable energy capacity and reducing dependence on imported fossil fuels.',
    location: 'Hokkaido, Japan',
    status: 'Planning',
    completionYear: 2034,
    image: hokkaidoWind,
    greenMetrics: {
      leedRating: 'Pure Green Infrastructure',
      carbonReduction: 'Reduces dependency on imported fossil fuels by 100%',
      renewableEnergy: 'Expected 1.5 GW peak offshore wind output',
      waterSaved: 'N/A'
    },
    featured: false
  },
  {
    id: 'chuo-shinkansen-maglev',
    title: 'Chuo Shinkansen (Maglev) Completion Project',
    category: 'Infrastructure',
    description: 'Japan\'s next-generation high-speed magnetic levitation railway project connecting Tokyo, Nagoya, and Osaka.',
    longDescription: 'Japan\'s next-generation high-speed magnetic levitation railway project connecting Tokyo, Nagoya, and Osaka through advanced transportation technology. The remaining construction scope includes long-distance tunnels, elevated guideways, seismic-resistant structures, underground stations, electrical systems, and operational infrastructure. Upon completion, the project will significantly reduce travel times, improve intercity connectivity, and enhance Japan\'s national transportation network.',
    location: 'Tokyo–Nagoya–Osaka, Japan',
    status: 'Under Construction',
    completionYear: 2037,
    image: maglevTrain,
    greenMetrics: {
      leedRating: 'Resilient transit certified',
      carbonReduction: 'Offsets 70% of intercity aviation carbon footprint',
      renewableEnergy: 'Powered by 100% clean traction energy',
      waterSaved: 'Rainwater capture systems on all stations'
    },
    featured: true
  },
  {
    id: 'tokyo-metro-expansion-2',
    title: 'Tokyo Metro Network Expansion Phase II',
    category: 'Infrastructure',
    description: 'A major urban rail expansion project designed to improve connectivity across the Tokyo metropolitan region.',
    longDescription: 'A major urban rail expansion project designed to improve connectivity across the Tokyo metropolitan region. The project includes the construction of new underground metro tunnels, stations, signaling systems, depot facilities, ventilation structures, and multimodal interchange hubs. It aims to reduce congestion, improve commuter mobility, and support future population growth in the capital region.',
    location: 'Tokyo, Japan',
    status: 'Under Construction',
    completionYear: 2032,
    image: tokyoMetroExpansion,
    greenMetrics: {
      leedRating: 'Targeting Platinum',
      carbonReduction: 'Reduces passenger vehicle carbon emissions by 15,000 tons annually',
      renewableEnergy: 'Station complexes powered by 100% solar microgrid grids',
      waterSaved: 'N/A'
    },
    featured: false
  },
  {
    id: 'osaka-metro-extension',
    title: 'Osaka Metro Extension Program',
    category: 'Infrastructure',
    description: 'A large-scale metro expansion initiative focused on extending existing subway corridors to rapidly developing residential and commercial districts.',
    longDescription: 'A large-scale metro expansion initiative focused on extending existing subway corridors to rapidly developing residential and commercial districts. The project includes underground stations, rail tunnels, track infrastructure, electrical systems, and modern passenger facilities. The development supports sustainable urban mobility and long-term metropolitan expansion.',
    location: 'Osaka, Japan',
    status: 'Under Construction',
    completionYear: 2031,
    image: osakaMetroExtension,
    greenMetrics: {
      leedRating: 'Targeting Gold',
      carbonReduction: 'Reduces city congestion footprints by 20%',
      renewableEnergy: 'Regenerative braking energy recycling systems',
      waterSaved: 'Rainwater recovery on elevated platforms'
    },
    featured: false
  },
  {
    id: 'yokohama-urban-metro',
    title: 'Yokohama Urban Metro Expansion',
    category: 'Infrastructure',
    description: 'A strategic urban transportation project aimed at expanding Yokohama\'s rapid transit network with new metro corridors and interchange stations.',
    longDescription: 'A strategic urban transportation project aimed at expanding Yokohama\'s rapid transit network with new metro corridors and interchange stations. The project includes underground civil works, tunnel boring operations, elevated sections, depot construction, and digital train control systems. It is expected to improve regional connectivity and reduce road congestion.',
    location: 'Yokohama, Japan',
    status: 'Planning',
    completionYear: 2033,
    image: yokohamaMetroExpansion,
    greenMetrics: {
      leedRating: 'Sustainably certified design',
      carbonReduction: 'Avoids 8,500 MT of CO2 annually through shifted traffic patterns',
      renewableEnergy: 'Depot rooftop solar arrays',
      waterSaved: 'Permeable station plazas'
    },
    featured: false
  },
  {
    id: 'nagoya-metro-green-extension',
    title: 'Nagoya Metro Green Line Extension',
    category: 'Infrastructure',
    description: 'A metro rail development project extending rapid transit services into newly developed suburban communities surrounding Nagoya.',
    longDescription: 'A metro rail development project extending rapid transit services into newly developed suburban communities surrounding Nagoya. The scope includes tunnel construction, station development, maintenance depots, signaling equipment, and power distribution infrastructure. The project will support urban expansion and environmentally sustainable transportation.',
    location: 'Nagoya, Japan',
    status: 'Under Construction',
    completionYear: 2031,
    image: nagoyaMetroGreen,
    greenMetrics: {
      leedRating: 'Targeting Gold',
      carbonReduction: 'Offsets suburban transit footprints by 25%',
      renewableEnergy: 'High-efficiency LED systems and smart grids',
      waterSaved: 'Closed-loop depot wash water systems'
    },
    featured: false
  },
  {
    id: 'fukuoka-metro-network',
    title: 'Fukuoka Metro Network Expansion',
    category: 'Infrastructure',
    description: 'A comprehensive metro expansion project designed to enhance public transportation capacity across Fukuoka City.',
    longDescription: 'A comprehensive metro expansion project designed to enhance public transportation capacity across Fukuoka City. The project includes additional underground stations, rail tunnels, smart ticketing systems, maintenance facilities, and integrated transport hubs. The expansion will improve passenger accessibility and encourage greater public transport usage.',
    location: 'Fukuoka, Japan',
    status: 'Under Construction',
    completionYear: 2032,
    image: fukuokaMetroExpansion,
    greenMetrics: {
      leedRating: 'Platinum (Certified)',
      carbonReduction: 'Promotes low-carbon commuting to reduce city emissions by 12,000 MT CO2/year',
      renewableEnergy: '100% clean power purchase agreement',
      waterSaved: 'Graywater usage for all public station facilities'
    },
    featured: false
  },
  {
    id: 'sapporo-metro-mobility',
    title: 'Sapporo Metro Future Mobility Expansion',
    category: 'Infrastructure',
    description: 'A next-generation metro development project extending rapid transit services to emerging residential districts in Sapporo.',
    longDescription: 'A next-generation metro development project extending rapid transit services to emerging residential districts in Sapporo. The project includes new underground rail corridors, stations, maintenance depots, electrical substations, and intelligent train control technology. It supports sustainable urban development and improved winter transportation resilience.',
    location: 'Sapporo, Japan',
    status: 'Planning',
    completionYear: 2034,
    image: sapporoMetroMobility,
    greenMetrics: {
      leedRating: 'Certified sustainable infrastructure',
      carbonReduction: 'Winter transit energy savings over diesel buses',
      renewableEnergy: 'Geothermal heat pumps for platform heating',
      waterSaved: 'Meltwater capture and filtration loops'
    },
    featured: false
  },
  {
    id: 'kyoto-urban-metro',
    title: 'Kyoto Urban Metro Development Project',
    category: 'Infrastructure',
    description: 'A strategic underground railway development focused on strengthening public transportation across Kyoto while preserving the city\'s historic landscape.',
    longDescription: 'A strategic underground railway development focused on strengthening public transportation across Kyoto while preserving the city\'s historic landscape. The project includes deep underground stations, tunnel construction, modern signaling systems, and integrated interchange facilities. It aims to reduce traffic congestion and improve commuter efficiency.',
    location: 'Kyoto, Japan',
    status: 'Planning',
    completionYear: 2033,
    image: kyotoMetroDevelopment,
    greenMetrics: {
      leedRating: 'Targeting Platinum',
      carbonReduction: 'Minimizes surface traffic and historical street smog',
      renewableEnergy: 'Subterranean heat dissipation energy harvesting',
      waterSaved: 'Historical canal water protection design'
    },
    featured: false
  },
  {
    id: 'kobe-metro-extension',
    title: 'Kobe Metro Extension Project',
    category: 'Infrastructure',
    description: 'An urban rail infrastructure project expanding metro connectivity between Kobe\'s commercial districts, residential zones, and port facilities.',
    longDescription: 'An urban rail infrastructure project expanding metro connectivity between Kobe\'s commercial districts, residential zones, and port facilities. The development includes underground tunnels, elevated rail sections, passenger stations, depot construction, and advanced operational control systems. The project enhances regional mobility and economic development.',
    location: 'Kobe, Japan',
    status: 'Under Construction',
    completionYear: 2032,
    image: kobeMetroExtension,
    greenMetrics: {
      leedRating: 'Targeting Gold',
      carbonReduction: 'Port logistics transport carbon offset',
      renewableEnergy: 'Solar-powered port rail depots',
      waterSaved: 'Stormwater drainage bioretention'
    },
    featured: false
  },
  {
    id: 'sendai-metro-expansion',
    title: 'Sendai Metro Expansion Program',
    category: 'Infrastructure',
    description: 'A metropolitan rail expansion initiative designed to improve accessibility across Sendai\'s growing urban areas.',
    longDescription: 'A metropolitan rail expansion initiative designed to improve accessibility across Sendai\'s growing urban areas. The project includes new underground stations, tunnel excavation, rail infrastructure, maintenance facilities, and integrated transport terminals. The expansion supports sustainable transportation and regional economic growth.',
    location: 'Sendai, Japan',
    status: 'Under Construction',
    completionYear: 2031,
    image: sendaiMetroExpansion,
    greenMetrics: {
      leedRating: 'Gold (Certified)',
      carbonReduction: 'Reduces intercity driving dependencies',
      renewableEnergy: 'Smart lighting and energy-efficient substations',
      waterSaved: 'Platform graywater flushing'
    },
    featured: false
  },
  {
    id: 'hiroshima-metro-transit',
    title: 'Hiroshima Metro Rapid Transit Development',
    category: 'Infrastructure',
    description: 'A modern urban rail development project introducing new metro corridors to improve connectivity across Hiroshima.',
    longDescription: 'A modern urban rail development project introducing new metro corridors to improve connectivity across Hiroshima. The project includes underground rail construction, station complexes, electrical infrastructure, depot facilities, and intelligent transportation systems. It aims to promote low-carbon urban mobility and efficient commuter services.',
    location: 'Hiroshima, Japan',
    status: 'Planning',
    completionYear: 2035,
    image: hiroshimaMetroTransit,
    greenMetrics: {
      leedRating: 'Targeting Platinum',
      carbonReduction: 'Promotes low-carbon urban mobility',
      renewableEnergy: 'Rooftop photovoltaic arrays on all stations',
      waterSaved: '100% station runoff captured'
    },
    featured: false
  },
  {
    id: 'chiba-metro-corridor',
    title: 'Chiba Metro Corridor Development',
    category: 'Infrastructure',
    description: 'A new metro corridor project designed to improve public transportation links between residential suburbs and central business districts.',
    longDescription: 'A new metro corridor project designed to improve public transportation links between residential suburbs and central business districts. The project includes underground tunnels, passenger stations, maintenance depots, power systems, and digital railway operations. The development supports long-term urban expansion and sustainable commuting.',
    location: 'Chiba, Japan',
    status: 'Planning',
    completionYear: 2033,
    image: chibaMetroCorridor,
    greenMetrics: {
      leedRating: 'Targeting Gold',
      carbonReduction: 'Reduces commuter road usage and peak traffic emissions',
      renewableEnergy: 'Solar-powered suburban terminal buildings',
      waterSaved: 'Rainwater-supplied landscape irrigation'
    },
    featured: false
  },
  {
    id: 'kawasaki-metro-transit',
    title: 'Kawasaki Metro Transit Expansion',
    category: 'Infrastructure',
    description: 'A large urban transit project expanding metro services across Kawasaki through the construction of new underground rail corridors and multimodal transport hubs.',
    longDescription: 'A large urban transit project expanding metro services across Kawasaki through the construction of new underground rail corridors and multimodal transport hubs. The project incorporates modern signaling technology, station infrastructure, maintenance facilities, and passenger safety systems to accommodate increasing travel demand.',
    location: 'Kawasaki, Japan',
    status: 'Under Construction',
    completionYear: 2032,
    image: kawasakiMetroTransit,
    greenMetrics: {
      leedRating: 'Targeting Gold',
      carbonReduction: 'Reduces industrial corridor vehicle emissions',
      renewableEnergy: 'Waste-heat recovery from ventilation shafts',
      waterSaved: 'Industrial water reuse for depots'
    },
    featured: false
  },
  {
    id: 'greater-tokyo-orbital',
    title: 'Greater Tokyo Orbital Metro Line',
    category: 'Infrastructure',
    description: 'A high-capacity orbital metro railway designed to improve cross-city connectivity without requiring travel through central Tokyo.',
    longDescription: 'A high-capacity orbital metro railway designed to improve cross-city connectivity without requiring travel through central Tokyo. The project includes extensive underground tunnel construction, interchange stations, depot facilities, electrical substations, and automated train operations. The development will significantly improve network efficiency and passenger movement.',
    location: 'Tokyo Metropolitan Area, Japan',
    status: 'Planning',
    completionYear: 2036,
    image: greaterTokyoOrbital,
    greenMetrics: {
      leedRating: 'Targeting Platinum',
      carbonReduction: 'Saves millions of commuter hours and high carbon transit bypasses',
      renewableEnergy: '100% renewable traction power sourcing',
      waterSaved: 'Permeable ground infiltration design'
    },
    featured: false
  },
  {
    id: 'osaka-smart-metro-modernization',
    title: 'Osaka Smart Metro Modernization & Expansion',
    category: 'Infrastructure',
    description: 'A combined modernization and expansion program introducing new metro lines alongside upgrades to existing infrastructure.',
    longDescription: 'A combined modernization and expansion program introducing new metro lines alongside upgrades to existing infrastructure. The project includes station redevelopment, tunnel extensions, communication-based train control systems, energy-efficient electrical infrastructure, and accessible passenger facilities. It supports the city\'s long-term transportation strategy.',
    location: 'Osaka, Japan',
    status: 'Planning',
    completionYear: 2034,
    image: osakaSmartMetro,
    greenMetrics: {
      leedRating: 'Platinum (Certified)',
      carbonReduction: '30% energy efficiency savings through smart control grids',
      renewableEnergy: 'Regenerative braking energy recovery',
      waterSaved: '40% water recycling capacity'
    },
    featured: false
  },
  {
    id: 'nagoya-underground-rail',
    title: 'Nagoya Metropolitan Underground Rail Development',
    category: 'Infrastructure',
    description: 'A major underground railway construction program connecting new residential, commercial, and industrial districts throughout the Nagoya metropolitan region.',
    longDescription: 'A major underground railway construction program connecting new residential, commercial, and industrial districts throughout the Nagoya metropolitan region. The project includes deep tunnel excavation, station construction, rail systems, maintenance depots, ventilation facilities, and smart transportation technology to enhance regional mobility.',
    location: 'Nagoya, Japan',
    status: 'Planning',
    completionYear: 2035,
    image: nagoyaUndergroundRail,
    greenMetrics: {
      leedRating: 'Targeting Gold',
      carbonReduction: 'Shifts logistics and commuter vehicles off regional roads',
      renewableEnergy: 'Rooftop photovoltaic arrays on all depots',
      waterSaved: '100% storm runoff captured & recycled'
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
