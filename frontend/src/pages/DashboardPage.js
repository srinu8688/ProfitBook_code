import React, { useState } from 'react';
import Sidebar from '../components/layout/Sidebar';
import Topbar from '../components/layout/Topbar';
import OverviewPage from './dashboard/OverviewPage';
import ResearchPage from './dashboard/ResearchPage';
import MarketPage from './dashboard/MarketPage';
import ServicesPage from './dashboard/ServicesPage';
import PricingPage from './dashboard/PricingPage';
import AboutPage from './dashboard/AboutPage';
import ContactPage from './dashboard/ContactPage';
import '../dashboard.css';

const PAGE_MAP = {
  overview: OverviewPage,
  research: ResearchPage,
  market: MarketPage,
  services: ServicesPage,
  pricing: PricingPage,
  about: AboutPage,
  contact: ContactPage,
};

const DashboardPage = () => {
  const [activePage, setActivePage] = useState('overview');
  const ActiveComponent = PAGE_MAP[activePage] || OverviewPage;

  return (
    <div className="fr-app">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <div className="fr-main">
        <Topbar activePage={activePage} />
        <ActiveComponent />
      </div>
    </div>
  );
};

export default DashboardPage;