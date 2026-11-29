import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import StudioCTA from './components/StudioCTA';
import Footer from './components/Footer';
import StudioLanding from './components/StudioLanding';
import HowItWorks from './components/HowItWorks';
import AppScreens from './components/AppScreens';
import DownloadCTA from './components/DownloadCTA';
import PrivacyPolicyPage from './pages/public/PrivacyPolicyPage';
import SupportPage from './pages/public/SupportPage';


export type Page = 'user' | 'studio' | 'privacy' | 'support';

export const pageFromPath = (path: string): Page => {
  const p = path.replace(/\/+$/, '') || '/';
  if (p === '/partners') return 'studio';
  if (p === '/privacy-policy') return 'privacy';
  if (p === '/support') return 'support';
  return 'user';
};

const App: React.FC<{ page: Page }> = ({ page }) => {
  if (page === 'privacy') return <PrivacyPolicyPage />;
  if (page === 'support') return <SupportPage />;
  return (
  <div className="min-h-screen bg-black selection:bg-brand-500/30 font-sans">
    <Navbar />
    <main>
      {page === 'user' ? (
        <>
          <Hero />
          <HowItWorks />
          <AppScreens />
          <Features />
          <Pricing />
          <StudioCTA />
          <FAQ />
          <DownloadCTA />
        </>
      ) : (
        <StudioLanding />
      )}
    </main>
    <Footer />
  </div>
  );
};

export default App;
