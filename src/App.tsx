/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import ProjectsView from './components/ProjectsView';
import SustainabilityView from './components/SustainabilityView';
import CareersView from './components/CareersView';
import AboutView from './components/AboutView';
import NewsView from './components/NewsView';
import IndiaPartnershipsView from './components/IndiaPartnershipsView';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);

  React.useEffect(() => {
    if (window.location.hash) {
      window.history.pushState(
        "",
        document.title,
        window.location.pathname + window.location.search
      );
    }
  }, [currentPage]);

  // Simple Page Router Switch
  const renderPageContent = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomeView
            setCurrentPage={setCurrentPage}
            setSelectedProjectId={setSelectedProjectId}
            setSelectedArticleId={setSelectedArticleId}
          />
        );
      case 'projects':
        return (
          <ProjectsView
            selectedProjectId={selectedProjectId}
            setSelectedProjectId={setSelectedProjectId}
          />
        );
      case 'sustainability':
        return <SustainabilityView />;
      case 'careers':
        return <CareersView />;
      case 'about':
        return <AboutView />;
      case 'news':
        return (
          <NewsView
            selectedArticleId={selectedArticleId}
            setSelectedArticleId={setSelectedArticleId}
          />
        );
      case 'india-partnerships':
      case 'about/india-partnerships':
        return <IndiaPartnershipsView setCurrentPage={setCurrentPage} />;
      default:
        return (
          <HomeView
            setCurrentPage={setCurrentPage}
            setSelectedProjectId={setSelectedProjectId}
            setSelectedArticleId={setSelectedArticleId}
          />
        );
    }
  };

  return (
    <div id="app-root-container" className="min-h-screen bg-slate-50 text-slate-800 flex flex-col justify-between">
      {/* Global Header */}
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* Main Page Stage */}
      <main id="app-main-stage" className="flex-grow">
        {renderPageContent()}
      </main>

      {/* Global Footer */}
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}
