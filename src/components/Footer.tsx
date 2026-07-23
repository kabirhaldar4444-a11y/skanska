/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Leaf, Mail, Phone, MapPin, ArrowRight, ShieldCheck } from 'lucide-react';
import Logo from './Logo';

interface FooterProps {
  setCurrentPage: (page: string) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  const navigateTo = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="global-footer" className="bg-slate-100 text-slate-600 border-t border-slate-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Col */}
          <div id="footer-brand-col" className="space-y-4">
            <div className="cursor-pointer group" onClick={() => navigateTo('home')}>
              <Logo />
            </div>
            <p className="text-sm text-slate-600">
              Pioneering safe, healthy, and carbon-neutral developments across North America. Transforming skylines sustainably.
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <span className="p-2 bg-white rounded-full border border-slate-200 flex items-center justify-center shadow-xs">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
              </span>
              <span className="text-xs text-slate-500 font-mono">
                Ethics First & Safety Zero-Injury Culture
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div id="footer-links-col" className="space-y-4">
            <h3 className="text-slate-900 font-sans font-semibold text-sm uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => navigateTo('india-partnerships')} className="hover:text-emerald-750 font-bold text-emerald-700 transition-colors">
                  India Strategic Partnerships
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('projects')} className="hover:text-emerald-750 transition-colors">
                  What We Build (Projects)
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('sustainability')} className="hover:text-emerald-750 transition-colors">
                  How We Build (Sustainability)
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('careers')} className="hover:text-emerald-750 transition-colors">
                  Join Our Team (Careers)
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('about')} className="hover:text-emerald-750 transition-colors">
                  Who We Are (About Us)
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('news')} className="hover:text-emerald-750 transition-colors">
                  Insights & News
                </button>
              </li>
            </ul>
          </div>

          {/* Office Contact */}
          <div id="footer-contact-col" className="space-y-4">
            <h3 className="text-slate-900 font-sans font-semibold text-sm uppercase tracking-wider">
              Global Headquarters
            </h3>
            <ul className="space-y-3 text-sm text-slate-600">
              <li className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Herrjarva Torg 6, 202 67 Solna, Stockholm, Sweden</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>+46 10 448 00 00</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>contact@skanska.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div id="footer-newsletter-col" className="space-y-4">
            <h3 className="text-slate-900 font-sans font-semibold text-sm uppercase tracking-wider">
              Stay Informed
            </h3>
            <p className="text-sm text-slate-600">
              Receive our latest research reports on mass timber and carbon-neutral building techniques.
            </p>
            {subscribed ? (
              <div id="footer-subscribed-msg" className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-md text-xs font-mono">
                Thank you! You are now subscribed.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your corporate email"
                    className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-md text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-500 font-sans shadow-xs"
                  />
                  <button
                    type="submit"
                    className="absolute right-2 top-2 p-1 bg-emerald-600 hover:bg-emerald-750 text-white rounded-md transition-colors"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Credentials / Badges and Copyright */}
        <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-500">
          <div id="footer-copyright" className="font-mono">
            © 2026 Skanska, Inc. All rights reserved. Built in harmony with nature.
          </div>
          <div id="footer-credentials" className="flex items-center space-x-6">
            <span className="flex items-center space-x-1 font-sans text-[10px] uppercase tracking-wider">
              <Leaf className="h-3 w-3 text-emerald-600" />
              <span>LEED Platinum Standard</span>
            </span>
            <span className="flex items-center space-x-1 font-sans text-[10px] uppercase tracking-wider">
              <ShieldCheck className="h-3 w-3 text-emerald-600" />
              <span>Safety Certified (OSHA VPP)</span>
            </span>
            <span className="font-mono text-[10px] text-slate-600 px-2 py-0.5 bg-white rounded border border-slate-200 shadow-xs">
              NET-ZERO ROADMAP 2040
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
