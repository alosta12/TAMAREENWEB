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


export type Page = 'user' | 'studio';

export const pageFromPath = (path: string): Page =>
  /^\/partners\/?$/.test(path) ? 'studio' : 'user';

const App: React.FC<{ page: Page }> = ({ page }) => (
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

export default App;
