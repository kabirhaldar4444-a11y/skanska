/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

interface HeaderProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

export default function Header({ currentPage, setCurrentPage }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'projects', label: 'Projects' },
    { id: 'india-partnerships', label: 'India Partnerships' },
    { id: 'sustainability', label: 'Sustainability' },
    { id: 'careers', label: 'Careers' },
    { id: 'about', label: 'About Us' },
    { id: 'news', label: 'Insights & News' },
  ];

  const handleNavClick = (id: string) => {
    setCurrentPage(id);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      id="global-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 text-slate-800 shadow-sm backdrop-blur-md py-4 border-b border-slate-200/50'
          : 'bg-white/80 text-slate-800 shadow-xs backdrop-blur-md py-5 border-b border-slate-100/60'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div
            id="header-logo-container"
            className="cursor-pointer group"
            onClick={() => handleNavClick('home')}
          >
            <Logo />
          </div>

          {/* Desktop Nav */}
          <nav id="desktop-nav" className="hidden md:flex space-x-1 lg:space-x-2 items-center">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3 py-2 rounded-md text-sm font-semibold tracking-wide transition-all ${
                    isActive
                      ? 'text-emerald-700 bg-emerald-50'
                      : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              id="nav-cta-btn"
              onClick={() => handleNavClick('careers')}
              className="ml-4 px-4 py-2 bg-emerald-600 text-white rounded-md text-sm font-semibold hover:bg-emerald-750 transition-all shadow-sm hover:scale-105"
            >
              Join Our Mission
            </button>
          </nav>

          {/* Mobile Menu Trigger */}
          <div className="flex md:hidden">
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-md text-slate-600 hover:text-slate-900 focus:outline-none"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div id="mobile-drawer" className="md:hidden bg-white text-slate-800 border-t border-slate-200 shadow-lg">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  id={`mobile-nav-link-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left block px-3 py-3 rounded-md text-base font-medium transition-colors ${
                    isActive
                      ? 'text-emerald-700 bg-emerald-50 border-l-4 border-emerald-600 font-semibold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="pt-4 px-3">
              <button
                id="mobile-nav-cta-btn"
                onClick={() => handleNavClick('careers')}
                className="w-full text-center block px-4 py-3 bg-emerald-600 text-white font-semibold rounded-md shadow-md"
              >
                Join Our Mission
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
