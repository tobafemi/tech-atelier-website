import React from 'react';
import { motion } from 'framer-motion';
import { SECTORS } from '../constants';
import SectionHeading from './SectionHeading';

const Sectors: React.FC = () => (
  <section id="sectors" className="py-28 md:py-40 bg-white">
    <div className="max-w-7xl mx-auto px-6">
      <SectionHeading
        eyebrow="Who we help"
        title="Built for UK small businesses with heavy admin."
        intro="We lead with regulated care and clinical operations, where records have to be right and every step needs a clear owner."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {SECTORS.map((sector, index) => (
          <motion.div
            key={sector.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: index * 0.06, duration: 0.5 }}
            className={`rounded-3xl border p-7 ${
              index === 0 ? 'border-emerald-500/40 bg-emerald-50/40' : 'border-slate-100 bg-[#fafafa]'
            }`}
          >
            <span className="block text-sm font-mono font-semibold text-emerald-600 mb-4">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="text-lg font-bold tracking-tight text-slate-950 mb-3">{sector.name}</h3>
            <p className="text-sm text-slate-500 leading-relaxed">{sector.text}</p>
          </motion.div>
        ))}
      </div>

      <p className="mt-8 text-slate-500">
        We also help other UK small businesses with repetitive admin.
      </p>
    </div>
  </section>
);

export default Sectors;
