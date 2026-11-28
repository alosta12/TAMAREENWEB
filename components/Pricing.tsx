import React from 'react';
import { Check, ArrowRight, Info } from 'lucide-react';
import { PricingTierProps } from '../types';
import { detectStore } from '../config/links';

const getPackage = () => {
  const store = detectStore();
  if (store) { window.open(store, '_blank', 'noopener'); return; }
  document.getElementById('download')?.scrollIntoView({ behavior: 'smooth' });
};

const tiers: PricingTierProps[] = [
  {
    name: 'Spark',
    price: '$19.99',
    features: [
      '40 Credits',
      'A great way to start',
    ],
    ctaText: 'Get Spark',
  },
  {
    name: 'Flow',
    price: '$49.99',
    features: [
      '105 Credits',
      '5 credits on us',
      'Your go-to pack for your weekly classes.',
    ],
    highlight: true,
    ctaText: 'Get Flow',
  },
  {
    name: 'Pulse',
    price: '$99.99',
    features: [
      '220 Credits',
      '20 credits on us',
      'For the regulars — keep your week moving, at any studio.',
    ],
    ctaText: 'Get Pulse',
  },
];

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-14 md:py-20 bg-black border-t border-white/5 relative overflow-hidden">
       {/* Decorative gradient - Optimized */}
       <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,rgba(171,226,37,0.08)_0%,transparent_70%)] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
                <span className="text-brand-500 font-bold tracking-widest uppercase text-sm mb-2 block">Tamareen Pricing & Packages</span>
                <h2 className="text-5xl md:text-7xl font-extrabold text-white tracking-tighter uppercase leading-[0.9]">
                    TOP UP <br/> <span className="text-brand-500">& TRAIN.</span>
                </h2>
            </div>
            <p className="text-neutral-400 text-lg max-w-sm text-right md:text-right text-left font-medium">
                Simple credit packs, bought in the app. No memberships, no hidden fees.
            </p>
        </div>

        {/* Pricing Grid - Standard Order */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-y-12 gap-x-6 items-end mb-16">
          {tiers.map((tier, index) => (
            <div
              key={index}
              className={`relative flex flex-col p-6 rounded-[24px] transition-all duration-300 ${
                tier.highlight
                  ? 'bg-brand-500 text-black shadow-[0_0_50px_rgba(171,226,37,0.3)] transform md:-translate-y-4 z-10'
                  : 'bg-neutral-900 border border-white/10 text-white hover:border-white/20'
              }`}
            >
              {/* MOST POPULAR TAG */}
               {tier.highlight && (
                   <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-white text-black text-[10px] font-extrabold uppercase tracking-[0.2em] px-4 py-2 rounded-full shadow-xl border border-black/10 z-20 whitespace-nowrap">
                       Most Popular
                   </div>
               )}

              <div className="flex flex-col h-full">
                 <div className="mb-4">
                    <h3 className={`text-xl font-extrabold uppercase mb-1 ${tier.highlight ? 'text-black' : 'text-white'}`}>{tier.name}</h3>
                    <span className={`text-4xl font-extrabold tracking-tighter ${tier.highlight ? 'text-black' : 'text-white'}`}>{tier.price}</span>
                 </div>
                
                {/* Features List */}
                <div className="space-y-3 mb-6 flex-grow">
                    {/* Credits Line */}
                    <div className="flex items-center gap-2 font-bold text-lg">
                        <Check className={`w-5 h-5 flex-shrink-0 ${tier.highlight ? 'text-black' : 'text-brand-500'}`} />
                        {tier.features[0]}
                    </div>
                    
                    {/* Validity & Savings */}
                    <div className={`text-sm space-y-1 ${tier.highlight ? 'text-black/80' : 'text-neutral-400'}`}>
                        {tier.features.slice(1, tier.features.length - 1).map((feature, i) => (
                           <p key={i} className={`font-bold ${tier.highlight ? 'text-black' : 'text-white'}`}>{feature}</p>
                        ))}
                    </div>

                    {/* Ideal For */}
                    <p className={`text-sm leading-snug pt-2 ${tier.highlight ? 'text-black/70' : 'text-neutral-500'}`}>
                      {tier.features[tier.features.length - 1]}
                    </p>
                </div>

                <button
                  onClick={getPackage}
                  className={`w-full py-3.5 rounded-xl font-extrabold text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2 mt-auto ${
                    tier.highlight
                      ? 'bg-black text-white hover:bg-neutral-800 shadow-lg'
                      : 'bg-white text-black hover:bg-brand-500 hover:text-black border border-transparent'
                  }`}
                >
                  {tier.ctaText} <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Credit Usage Explanation */}
        <div className="bg-neutral-900 border border-white/10 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-center gap-4 text-center md:text-left max-w-4xl mx-auto">
             <div className="bg-brand-500/10 p-3 rounded-full">
                <Info className="w-6 h-6 text-brand-500" />
             </div>
             <div>
                <p className="text-white text-base font-bold mb-1">
                   Context: <span className="text-brand-500">Standard Class ≈ 30 Credits</span>
                </p>
                <p className="text-neutral-400 text-sm">
                   Each class has a unique credit value based on the studio, time, and class type. You decide how to spend them.
                </p>
             </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;