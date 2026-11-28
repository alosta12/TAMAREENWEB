import React from 'react';
import { Instagram } from 'lucide-react';
import Logo from './Logo';
import StoreBadges from './StoreBadges';
import { INSTAGRAM_URL, SUPPORT_EMAIL, WHATSAPP_URL } from '../config/links';

interface FooterProps {
  onNavigate: (page: 'user' | 'studio') => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-black pt-16 pb-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-[1.6fr_1fr_1fr_1fr] gap-10 md:gap-12 mb-12">
          <div className="col-span-2 md:col-span-1">
             <div onClick={() => onNavigate('user')} className="inline-block cursor-pointer mb-6 group hover:opacity-90 transition-opacity">
                {/* Increased height to h-24 (approx 96px) for massive footer logo */}
                <Logo className="h-12 w-auto text-4xl" />
              </div>
              <p className="text-neutral-500 text-sm leading-relaxed mb-6">
                Redefining how you move. Join the movement and access the city's top fitness destinations with one wallet.
              </p>
              <StoreBadges />
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Explore</h4>
            <ul className="space-y-4">
              <li><a href="#how" onClick={() => onNavigate('user')} className="text-neutral-500 hover:text-brand-400 text-sm transition-colors">How it works</a></li>
              <li><a href="#features" onClick={() => onNavigate('user')} className="text-neutral-500 hover:text-brand-400 text-sm transition-colors">Features</a></li>
              <li><a href="#download" onClick={() => onNavigate('user')} className="text-neutral-500 hover:text-brand-400 text-sm transition-colors">Download</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Support</h4>
            <ul className="space-y-4">
              <li><a href="#faq" onClick={() => onNavigate('user')} className="text-neutral-500 hover:text-brand-400 text-sm transition-colors">FAQ</a></li>
              <li><a href="#pricing" onClick={() => onNavigate('user')} className="text-neutral-500 hover:text-brand-400 text-sm transition-colors">Pricing</a></li>
              <li><button onClick={() => onNavigate('studio')} className="text-neutral-500 hover:text-brand-400 text-sm transition-colors text-left font-bold text-brand-500/80">Partner with Us</button></li>
              <li><a href={`mailto:${SUPPORT_EMAIL}`} className="text-neutral-500 hover:text-brand-400 text-sm transition-colors">{SUPPORT_EMAIL}</a></li>
              <li><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-brand-400 text-sm transition-colors">WhatsApp support</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Legal</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-neutral-500 hover:text-brand-400 text-sm transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-neutral-500 hover:text-brand-400 text-sm transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-neutral-500 hover:text-brand-400 text-sm transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-neutral-600 text-sm">
            © {new Date().getFullYear()} Tamareen, a JECG Ventures SAL product. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a 
              href={INSTAGRAM_URL}
              aria-label="Tamareen on Instagram" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-neutral-500 hover:text-brand-400 transition-colors"
            >
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;