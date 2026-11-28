import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Star } from 'lucide-react';
import StoreBadges from './StoreBadges';
import Logo from './Logo';

const marqueeItems = ['PILATES', 'REFORMER', 'YOGA', 'LAGREE', 'BOXING', 'STRENGTH', 'DANCE', 'CARDIO', 'TRAMPOLINE'];

const classes = [
  { name: 'Reformer Flow', studio: 'Verdun', time: '07:30', credits: 32, img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=400&auto=format&fit=crop' },
  { name: 'Vinyasa Yoga', studio: 'Achrafieh', time: '09:00', credits: 22, img: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=400&auto=format&fit=crop' },
  { name: 'Boxing Burn', studio: 'Mar Mikhael', time: '18:15', credits: 26, img: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?q=80&w=400&auto=format&fit=crop' },
];

const PhoneMockup: React.FC = () => (
  <div className="relative w-[270px] h-[560px] md:w-[300px] md:h-[620px] bg-black rounded-[46px] border-[7px] border-neutral-800 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.9)] overflow-hidden ring-1 ring-white/10">
    {/* Dynamic island */}
    <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-full z-30" />
    <div className="absolute inset-0 bg-[#0b0b0b] px-4 pt-12 pb-6 flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-black border border-white/10 flex items-center justify-center p-1.5"><Logo variant="icon" className="w-full h-full" /></div>
          <div>
          <p className="text-[10px] text-neutral-500 font-medium">Good morning</p>
          <p className="text-white font-bold text-base leading-tight">Find your class</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 bg-brand-500/10 border border-brand-500/30 rounded-full px-2.5 py-1">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
          <span className="text-brand-500 text-[11px] font-bold">105 cr</span>
        </div>
      </div>

      <div className="flex gap-1.5 mb-4 overflow-hidden">
        {['All', 'Pilates', 'Yoga', 'Boxing'].map((c, i) => (
          <span key={c} className={`text-[10px] font-semibold px-3 py-1.5 rounded-full whitespace-nowrap ${i === 0 ? 'bg-brand-500 text-black' : 'bg-white/5 text-neutral-400 border border-white/5'}`}>{c}</span>
        ))}
      </div>

      <div className="space-y-2.5">
        {classes.map((c) => (
          <div key={c.name} className="flex items-center gap-3 bg-white/[0.04] border border-white/5 rounded-2xl p-2">
            <img src={c.img} alt="" className="w-12 h-12 rounded-xl object-cover" loading="lazy" />
            <div className="flex-1 min-w-0">
              <p className="text-white text-[12px] font-semibold truncate">{c.name}</p>
              <p className="text-neutral-500 text-[10px] flex items-center gap-1"><MapPin className="w-2.5 h-2.5" />{c.studio} · <Clock className="w-2.5 h-2.5" />{c.time}</p>
            </div>
            <span className="text-brand-500 text-[11px] font-bold pr-1">{c.credits}</span>
          </div>
        ))}
      </div>

      {/* Booking confirmation card */}
      <div className="mt-auto bg-brand-500 rounded-3xl p-4 text-black">
        <p className="text-[10px] font-bold uppercase tracking-widest opacity-70">You're booked</p>
        <p className="font-bold text-sm mb-2">Reformer Flow · 07:30</p>
        <div className="flex items-center justify-between">
          <div className="flex gap-1">
            {['4', '8', '2', '1', '7'].map((d, i) => (
              <span key={i} className="w-7 h-9 bg-black text-brand-500 rounded-lg flex items-center justify-center font-bold text-base">{d}</span>
            ))}
          </div>
          <span className="text-[9px] font-semibold leading-tight text-right opacity-70">Show at<br />reception</span>
        </div>
      </div>
    </div>
  </div>
);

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

          <h1 className="text-[52px] leading-[0.95] sm:text-7xl md:text-8xl font-extrabold tracking-[-0.04em] text-white mb-6">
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
          <div className="relative lg:mr-8 rotate-[-3deg] hover:rotate-0 transition-transform duration-700">
            <PhoneMockup />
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
