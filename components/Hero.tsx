import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import StoreBadges from './StoreBadges';
import PhoneFrame from './PhoneFrame';

const marqueeItems = ['PILATES', 'REFORMER', 'YOGA', 'LAGREE', 'BOXING', 'STRENGTH', 'DANCE', 'CARDIO', 'TRAMPOLINE'];

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 md:pt-40 pb-0 overflow-hidden bg-black">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 right-[-10%] w-[900px] h-[900px] bg-[radial-gradient(circle_at_center,rgba(171,226,37,0.16)_0%,transparent_65%)]" />
        <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10 grid lg:grid-cols-[1.15fr_1fr] gap-14 lg:gap-8 items-center">
        {/* Copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-2 mb-7 px-3.5 py-1.5 bg-white/5 border border-white/10 rounded-full">
            <span className="relative flex w-2 h-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-brand-500 opacity-75 animate-ping" />
              <span className="relative inline-flex w-2 h-2 rounded-full bg-brand-500" />
            </span>
            <span className="text-[11px] md:text-xs font-semibold text-white tracking-wide">Now live on iOS & Android · Beirut</span>
          </div>

          <h1 className="text-[52px] leading-[0.95] sm:text-7xl md:text-8xl lg:text-7xl xl:text-8xl font-extrabold tracking-[-0.04em] text-white mb-6">
            Train<br className="hidden lg:block" /> <span className="text-brand-500">your way.</span>
          </h1>

          <p className="text-neutral-400 text-lg md:text-xl max-w-xl mx-auto lg:mx-0 mb-9 leading-relaxed">
            One credit wallet for Beirut's best boutique studios. Pilates, yoga, boxing and more — book in seconds, no memberships, no contracts.
          </p>

          <StoreBadges size="lg" align="start" className="justify-center lg:justify-start mb-10" />

          <div className="flex items-center justify-center lg:justify-start gap-6 text-sm text-neutral-500">
            <div className="flex items-center gap-2"><Star className="w-4 h-4 text-brand-500 fill-current" /> Boutique studios across Beirut</div>
            <div className="hidden sm:block w-px h-4 bg-white/10" />
            <div className="hidden sm:block">Pay per class with credits</div>
          </div>
        </motion.div>

        {/* Phone */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative flex justify-center lg:justify-end pb-24 md:pb-32"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[620px] bg-[radial-gradient(circle_at_center,rgba(171,226,37,0.22)_0%,transparent_70%)]" />
          <div className="relative xl:mr-36 2xl:mr-28 w-[250px] md:w-[290px]">
            <PhoneFrame
              src="/screens/wallet.webp"
              alt="Tamareen app — wallet"
              className="absolute w-[82%] -right-[36%] top-[8%] rotate-[8deg] opacity-80 hidden xl:block"
            />
            <PhoneFrame
              src="/screens/home.webp"
              alt="Tamareen app — home screen"
              className="relative w-full rotate-[-3deg] hover:rotate-0 transition-transform duration-700"
              priority
            />
          </div>
        </motion.div>
      </div>

      {/* Marquee */}
      <div className="w-full bg-brand-500 py-3 md:py-4 overflow-hidden relative z-20 -rotate-1 border-y-4 border-black -mt-16 md:-mt-24">
        <div className="flex animate-marquee whitespace-nowrap will-change-transform">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="text-xl md:text-3xl font-extrabold text-black mx-5 md:mx-9 tracking-tight uppercase">
              {item} <span className="opacity-40 ml-5 md:ml-9">✦</span>
            </span>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        .animate-marquee { animation: marquee 30s linear infinite; }
      `}</style>
    </section>
  );
};

export default Hero;
