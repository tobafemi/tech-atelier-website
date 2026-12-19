import React from 'react';
import { motion } from 'framer-motion';
import { KeyRound, UserCheck, ClipboardCheck, ShieldCheck, Check } from 'lucide-react';
import SectionHeading from './SectionHeading';

const PILLARS = [
  {
    icon: <KeyRound className="w-5 h-5" />,
    title: 'You own it',
    lead: 'Your accounts stay in your name, your workflows are documented for your team, and your data stays yours.',
    points: [
      'Software and model accounts set up in your name',
      'Written documentation your team can follow',
      'Nothing locked away on our side',
    ],
  },
  {
    icon: <UserCheck className="w-5 h-5" />,
    title: 'People sign off',
    lead: 'People always approve anything that matters: paying money, contacting customers or changing records.',
    points: [
      'Agents prepare the work, a person approves it',
      'When an agent is unsure, it hands back to a person',
      'You decide who approves what',
    ],
  },
  {
    icon: <ClipboardCheck className="w-5 h-5" />,
    title: 'Built properly',
    lead: 'Each agent has one defined job with clear limits, and is tested before it goes near live work.',
    points: [
      'Tested pass or fail on real past cases before go-live',
      'A cost ceiling on every run',
      'Every run logged: the input, the action and who approved it',
      'Monitoring, with alerts if results start to drift',
    ],
  },
  {
    icon: <ShieldCheck className="w-5 h-5" />,
    title: 'Security and UK GDPR',
    lead: 'Your data is protected at every step and handled in line with UK GDPR.',
    points: [
      'Encrypted in transit and at rest',
      'Least-privilege credentials you can revoke at any time',
      "Hosted in your region, or in your own cloud account",
      'Business-tier model terms, so your data is never used to train models',
      'Data minimisation: the agent only sees what its job needs',
      'A signed Data Processing Agreement (DPA)',
    ],
  },
];

const Security: React.FC = () => (
  <section id="security" className="py-28 md:py-40 bg-[#fafafa]">
    <div className="max-w-7xl mx-auto px-6">
      <SectionHeading
        eyebrow="Ownership, security & control"
        title="Your business stays in control."
        intro="An agent works with your customer records, your money and your systems. Here's how we keep you in charge of all three."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PILLARS.map((pillar, index) => (
          <motion.div
            key={pillar.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: (index % 2) * 0.08, duration: 0.6 }}
            className="bg-white border border-slate-100 rounded-3xl p-8 md:p-10"
          >
            <div className="flex items-center gap-4 mb-5">
              <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-slate-950 text-emerald-400 flex items-center justify-center">
                {pillar.icon}
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-slate-950">{pillar.title}</h3>
            </div>
            <p className="text-lg text-slate-700 leading-relaxed mb-6">{pillar.lead}</p>
            <ul className="space-y-3">
              {pillar.points.map((point) => (
                <li key={point} className="flex gap-3 text-[15px] text-slate-600">
                  <Check className="w-4 h-4 mt-1 flex-shrink-0 text-emerald-500" />
                  {point}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Security;
