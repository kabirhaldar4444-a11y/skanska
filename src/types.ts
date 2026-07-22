/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface GreenMetrics {
  leedRating?: string;
  carbonReduction?: string;
  renewableEnergy?: string;
  waterSaved?: string;
  timberVolume?: string;
}

export interface ESGMetricItem {
  category: string;
  details: string;
}

export interface Project {
  id: string;
  title: string;
  category: 'Commercial' | 'Aviation' | 'Infrastructure' | 'Healthcare' | 'Education' | 'Energy Infrastructure';
  description: string;
  longDescription: string;
  location: string;
  status: 'Completed' | 'Under Construction' | 'Planning';
  completionYear: number;
  image: string;
  greenMetrics: GreenMetrics;
  featured: boolean;
  country: string;
  sector: string;
  subSector: string;
  budget: string;
  timeline: string;
  contractor: string;
  subContractor: string;
  projectLength?: string;
  stations?: string;
  rollingStock?: string;
  maxSpeed?: string;
  dailyRidership?: string;
  powerSupply?: string;
  signallingSystem?: string;
  communicationSystems?: string;
  accessibility?: string;
  overview?: string;
  scopeOfWork?: string[];
  engineeringChallenges?: string[];
  ourSolution?: string[];
  architecturalIntent?: string[];
  esgMetricsList?: ESGMetricItem[];
  projectOutcome?: string;
  projectSpecs?: Record<string, string>;
}

export interface SustainabilityPillar {
  id: string;
  title: string;
  icon: string;
  metric: string;
  metricLabel: string;
  description: string;
  details: string[];
}

export interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'Full-time' | 'Contract' | 'Internship';
  description: string;
  requirements: string[];
  benefits: string[];
}

export interface Article {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  content: string;
  image: string;
  author: {
    name: string;
    role: string;
  };
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface Office {
  id: string;
  city: string;
  address: string;
  phone: string;
  email: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}
