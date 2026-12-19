import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { useContact } from '../lib/contact';
import { asset } from '../lib/asset';
import { DEMO_LABEL } from '../constants';

export interface AgentDemoProps {
  /** Small label above the name, e.g. "See one at work · Lead generation" */
  eyebrow: string;
  name: string;
  description: string;
  points: string[];
  goodFor: string;
  measuredBy: string;
  /** Video file in /public, e.g. "videos/referral-outreach-agent.mp4" */
  video: string;
  poster: string;
  /** Line under the video, e.g. what example data it uses */
  caption: string;
  /** Put the video on the right on large screens */
  reverse?: boolean;
}

/** Featured agent with its demo video. */
const AgentDemo: React.FC<AgentDemoProps> = ({
  eyebrow,
  name,
  description,
  points,
  goodFor,
  measuredBy,
  video,
  poster,
  caption,
  reverse = false,
}) => {
  const openContact = useContact();
  const videoRef = useRef<HTMLVideoElement>(null);

  // Only play while the video is on screen, to save data on phones
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="mb-6 bg-slate-950 text-white rounded-3xl p-6 md:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center overflow-hidden relative"
    >
      <div
        className={`absolute -top-40 w-[520px] h-[520px] rounded-full bg-emerald-500/10 blur-3xl pointer-events-none ${
          reverse ? '-left-40' : '-right-40'
        }`}
      />

      <div className={`lg:col-span-7 relative ${reverse ? 'lg:order-last' : ''}`}>
        <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-black aspect-video shadow-2xl shadow-emerald-500/10">
          <span className="absolute top-3 left-3 z-10 text-[10px] font-bold uppercase tracking-[0.2em] px-2.5 py-1 rounded-full bg-amber-400 text-slate-950 pointer-events-none">
            Demo
          </span>
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            src={asset(video)}
            poster={asset(poster)}
            muted
            loop
            playsInline
            controls
            preload="metadata"
            aria-label={`Demo video of the ${name}`}
          />
        </div>
        <p className="mt-3 text-xs font-semibold text-amber-300">{DEMO_LABEL}</p>
        <p className="mt-1 text-xs text-slate-500">{caption}</p>
      </div>

      <div className="lg:col-span-5 relative">
        <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-full inline-block mb-6">
          {eyebrow}
        </span>
        <h3 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">{name}</h3>
        <p className="text-slate-400 font-light leading-relaxed mb-7">{description}</p>
        <ul className="space-y-3 mb-8">
          {points.map((point) => (
            <li key={point} className="flex gap-3 text-slate-200 text-[15px]">
              <span className="mt-0.5 w-5 h-5 shrink-0 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
                <Check size={12} strokeWidth={3} />
              </span>
              <span className="leading-relaxed">{point}</span>
            </li>
          ))}
        </ul>
        <dl className="space-y-4 pt-6 border-t border-white/10 text-sm mb-8">
          <div>
            <dt className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-500 mb-1">Good for</dt>
            <dd className="text-slate-300">{goodFor}</dd>
          </div>
          <div>
            <dt className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-500 mb-1">Measured by</dt>
            <dd className="text-slate-300">{measuredBy}</dd>
          </div>
        </dl>
        <button
          onClick={() => openContact('A specific agent')}
          className="inline-flex items-center gap-3 px-7 py-4 bg-emerald-500 text-slate-950 text-[13px] font-bold uppercase tracking-[0.15em] rounded-full hover:bg-emerald-400 transition-colors"
        >
          Get one built for you <ArrowRight size={16} />
        </button>
      </div>
    </motion.div>
  );
};

export default AgentDemo;
