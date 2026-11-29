import React, { useEffect } from 'react';
import { Mail, Phone } from 'lucide-react';

const SUPPORT_PHONE = '+961 76 319 603';
const SUPPORT_EMAIL = 'support@tamareen.app';

const SupportPage: React.FC = () => {
  useEffect(() => {
    document.title = 'Support | Tamareen';
  }, []);

  return (
    <main className="flex min-h-screen items-center bg-[radial-gradient(circle_at_top_left,rgba(171,226,37,0.22),transparent_36%),linear-gradient(135deg,#050505_0%,#151515_52%,#0b0f08_100%)] px-5 py-12 text-white sm:px-8 lg:px-12">
      <section className="mx-auto w-full max-w-3xl">
        <a
          href="/"
          className="inline-flex items-center text-base font-black text-brand-500 transition-colors hover:text-brand-400"
        >
          Tamareen
        </a>

        <h1 className="mt-10 text-5xl font-black leading-none sm:text-6xl">
          Support
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-300">
          Contact Tamareen support for account, booking, payment, or studio assistance.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <a
            className="group border border-white/10 bg-white/[0.04] p-6 transition hover:border-brand-500/70 hover:bg-brand-500/10"
            href="tel:+96176319603"
          >
            <Phone className="h-7 w-7 text-brand-500" aria-hidden="true" />
            <div className="mt-6 text-sm font-bold text-neutral-400">Phone</div>
            <div className="mt-2 text-2xl font-black text-white transition-colors group-hover:text-brand-400">
              {SUPPORT_PHONE}
            </div>
          </a>

          <a
            className="group border border-white/10 bg-white/[0.04] p-6 transition hover:border-brand-500/70 hover:bg-brand-500/10"
            href={`mailto:${SUPPORT_EMAIL}`}
          >
            <Mail className="h-7 w-7 text-brand-500" aria-hidden="true" />
            <div className="mt-6 text-sm font-bold text-neutral-400">Email</div>
            <div className="mt-2 break-words text-2xl font-black text-white transition-colors group-hover:text-brand-400">
              {SUPPORT_EMAIL}
            </div>
          </a>
        </div>
      </section>
    </main>
  );
};

export default SupportPage;
