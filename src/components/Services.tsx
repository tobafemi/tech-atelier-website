import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { STEPS } from '../constants';
import { useContact, type Topic } from '../lib/contact';
import SectionHeading from './SectionHeading';

const topicFor: Record<string, Topic> = {
  audit: 'An AI audit',
  build: 'A specific agent',
  care: 'Support for an agent we built',
};

const Services: React.FC = () => {
  const openContact = useContact();

  return (
    <section id="services" className="py-28 md:py-40 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Our process"
          title="Three steps. Each one says what you get and how long it takes."
          intro="Start with the free check, then the audit. It shows where an agent would earn its keep and what it would cost, before you commit to anything bigger."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {STEPS.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className={`relative flex flex-col p-8 md:p-10 rounded-3xl border ${
                index === 0 ? 'border-emerald-500/40 bg-emerald-50/40' : 'border-slate-100 bg-white'
              }`}
            >
              <div className="flex items-center justify-between mb-8">
                <span className="text-sm font-mono font-semibold text-emerald-600">{step.number}</span>
                {index === 0 && (
                  <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
                    Start here
                  </span>
                )}
              </div>
              <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-950 mb-2">{step.title}</h3>
              <p className="text-sm font-semibold text-emerald-700 mb-6">{step.price}</p>
              <p className="text-slate-500 leading-relaxed font-light mb-8">{step.summary}</p>
              <ul className="space-y-3 mb-10">
                {step.includes.map((line) => (
                  <li key={line} className="flex gap-3 text-sm text-slate-700">
                    <Check className="w-4 h-4 mt-0.5 flex-shrink-0 text-emerald-500" />
                    {line}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => openContact(topicFor[step.id])}
                className="mt-auto self-start text-[11px] font-bold tracking-widest uppercase text-slate-950 border-b-2 border-slate-950 pb-1 hover:text-emerald-600 hover:border-emerald-600 transition-colors"
              >
                {index === 0 ? 'Book an audit →' : 'Ask about this →'}
              </button>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 rounded-3xl bg-slate-950 text-white p-8 md:p-12">
          <span className="text-[11px] font-bold tracking-[0.4em] uppercase text-emerald-400 block mb-4">
            The Proof Guarantee
          </span>
          <h3 className="text-3xl md:text-5xl font-bold tracking-tighter text-balance leading-[1.05] max-w-3xl mb-6">
            You pay the second half only when the agent hits its target.
          </h3>
          <p className="text-slate-300 text-lg font-light max-w-2xl mb-8">
            Every build has one number to hit, agreed in the audit and measured on your own data. Half to start. Half
            when the numbers prove it. If it is still short of the target after 120 days, the second half is waived.
          </p>
          <p className="text-emerald-300 font-semibold mb-6">
            If the audit does not find an agent that pays for itself within 6 months, you do not pay for the audit.
          </p>
          <p className="text-xs text-slate-500 max-w-3xl">
            Applies where we have the system access agreed in your contract and the agent is used as set out in it.
            Targets, measuring periods and payment dates are set out in your agreement.
          </p>
        </div>

        <p className="mt-8 text-sm text-slate-500 max-w-3xl">
          After your first agent, the audit has already ranked your options, so your second build starts from the same
          list with no second audit to pay for. We take on a limited number of builds each month, so every agent gets
          proper attention. Time promises run from the date you approve the quote. Access, timings and the full terms
          are set out in your agreement.
        </p>

        <p className="mt-10 text-sm text-slate-500">
          Need a website as well? We still build them as an add-on.{' '}
          <button
            onClick={() => openContact('A website')}
            className="font-semibold text-slate-900 underline underline-offset-4 hover:text-emerald-600"
          >
            Ask about a website
          </button>
        </p>
      </div>
    </section>
  );
};

export default Services;
