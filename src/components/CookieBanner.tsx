import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { getConsent, onOpenCookieSettings, setConsent, type Consent } from '../lib/analytics';
import { asset } from '../lib/asset';

/** UK GDPR / PECR cookie banner. Analytics cookies stay off until the visitor accepts. */
const CookieBanner: React.FC = () => {
  const [open, setOpen] = useState(() => getConsent() === null);

  useEffect(() => onOpenCookieSettings(() => setOpen(true)), []);

  const choose = (value: Consent) => {
    setConsent(value);
    setOpen(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-live="polite"
          aria-label="Cookie choices"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 sm:max-w-md z-[90] bg-white border border-slate-200 rounded-3xl shadow-2xl shadow-slate-950/10 p-6"
        >
          <p className="text-base font-bold text-slate-950 mb-2">Can we use analytics cookies?</p>
          <p className="text-sm text-slate-500 leading-relaxed mb-5">
            We'd like to use Google Analytics cookies to see how people use this site, so we can improve it. They're
            off unless you say yes, and you can change your mind at any time.{' '}
            <a href={asset('privacy.html')} className="underline underline-offset-2 text-slate-700 hover:text-slate-950">
              Privacy notice
            </a>
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => choose('granted')}
              className="flex-1 px-5 py-3 bg-slate-950 text-white rounded-full text-sm font-bold hover:bg-emerald-600 transition-colors"
            >
              Accept
            </button>
            <button
              onClick={() => choose('denied')}
              className="flex-1 px-5 py-3 bg-white text-slate-950 border border-slate-300 rounded-full text-sm font-bold hover:border-slate-950 transition-colors"
            >
              Reject
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CookieBanner;
