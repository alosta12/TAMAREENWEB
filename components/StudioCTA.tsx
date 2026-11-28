import React from 'react';
import { ArrowRight } from 'lucide-react';
import DashboardPreview from './DashboardPreview';

interface StudioCTAProps {
  onNavigate: (page: 'user' | 'studio') => void;
}

const StudioCTA: React.FC<StudioCTAProps> = ({ onNavigate }) => {
  return (
    <section className="py-24 bg-gradient-to-br from-neutral-900 to-black border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-neutral-800/50 rounded-[40px] border border-white/10 p-8 md:p-16 relative overflow-hidden">
          {/* Decorative Background - Optimized */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(circle_at_center,rgba(171,226,37,0.1)_0%,transparent_70%)] pointer-events-none"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
            <div>
              <span className="text-brand-500 font-bold tracking-widest uppercase text-sm mb-4 block">For Gym Owners</span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
                Grow Your Studio <br/> With Us.
              </h2>
              <p className="text-neutral-400 text-lg mb-8 leading-relaxed">
                Join Tamareen and bring more members into your classes — without extra marketing costs. Every partner gets their own dashboard to manage classes, check-ins and earnings.
              </p>
              
              <button 
                onClick={() => onNavigate('studio')}
                className="bg-white text-black hover:bg-brand-500 transition-colors px-8 py-4 rounded-xl font-extrabold text-sm uppercase tracking-wide flex items-center gap-2"
              >
                Partner With Us <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <DashboardPreview compact />
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudioCTA;