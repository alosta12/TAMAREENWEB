import React from 'react';
import { Search, CalendarClock, Wallet, KeyRound } from 'lucide-react';

const steps = [
  { icon: Search, title: 'Search', desc: 'Browse classes across partner studios by type, area and time.' },
  { icon: CalendarClock, title: 'Choose a time', desc: 'Pick the session that fits your day — live availability.' },
  { icon: Wallet, title: 'Book with credits', desc: 'One tap. Credits come straight out of your wallet.' },
  { icon: KeyRound, title: 'Show your code', desc: 'Get a 5-digit check-in code. Show it at reception. Done.' },
];

const HowItWorks: React.FC = () => (
  <section id="how" className="py-20 md:py-28 bg-black relative">
    <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
      <div className="max-w-2xl mb-12 md:mb-16">
        <span className="text-brand-500 font-semibold tracking-[0.2em] uppercase text-xs">How it works</span>
        <h2 className="mt-4 text-4xl md:text-6xl font-extrabold text-white tracking-[-0.03em] leading-[1]">
          From scroll to sweat <span className="text-brand-500">in four taps.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
        {steps.map((s, i) => (
          <div key={s.title} className="relative p-7 rounded-[28px] bg-neutral-900/70 border border-white/[0.06] overflow-hidden group hover:border-brand-500/40 transition-colors">
            <span className="absolute -right-2 -top-6 text-[120px] font-extrabold text-white/[0.03] select-none leading-none">{i + 1}</span>
            <div className="w-12 h-12 rounded-2xl bg-brand-500 text-black flex items-center justify-center mb-8">
              <s.icon className="w-6 h-6" />
            </div>
            <p className="text-neutral-500 text-xs font-semibold mb-2">Step {i + 1}</p>
            <h3 className="text-white text-xl font-bold mb-2 tracking-tight">{s.title}</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorks;
