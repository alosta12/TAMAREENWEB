import React, { useState, Suspense } from 'react';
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

// Lazy load the ChatWidget to improve initial page load performance
const ChatWidget = React.lazy(() => import('./components/ChatWidget'));

type Page = 'user' | 'studio';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('user');

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
    // Instant scroll to top to prevent staying at bottom of new page
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-black selection:bg-brand-500/30 selection:text-brand-200 font-sans">
      <Navbar onNavigate={navigateTo} />
      
      <main>
        {currentPage === 'user' ? (
          <>
            <Hero />
            <HowItWorks />
            <AppScreens />
            <Features />
            <Pricing />
            <StudioCTA onNavigate={navigateTo} />
            <FAQ />
            <DownloadCTA />
            <Suspense fallback={null}>
              <ChatWidget />
            </Suspense>
          </>
        ) : (
          <StudioLanding />
        )}
      </main>

      <Footer onNavigate={navigateTo} />
    </div>
  );
};

export default App;