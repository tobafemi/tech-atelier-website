import type { Agent, StandardPoint, Step } from './types';
import type { AgentDemoProps } from './components/AgentDemo';

export const CONTACT_EMAIL = 'hello@tech-atelier.co.uk';
export const WHATSAPP_URL = 'https://wa.me/447481802985';

export const STEPS: Step[] = [
  {
    id: 'audit',
    number: '01',
    title: 'The Payback Audit',
    price: '£300 · 5 working days · taken off your build price',
    summary:
      "This is the initial consultation. We get to know your business and look for ways to save you time and money, and to help you grow. Then we recommend the agents and solutions that fit best, with a payback estimate so you can see what each one would save you. We take you through our findings on a call, or in writing if you prefer, and answer any questions you have.",
    includes: [
      'Opportunities ranked by value to you',
      'A payback estimate for each one',
      'A feasibility check on your systems and data',
      'Quick wins you can act on straight away',
      'A fixed quote for the one worth building first',
    ],
  },
  {
    id: 'build',
    number: '02',
    title: 'The First Agent Build',
    price: 'Fixed price, from £3,950 · live 30 days after you approve the quote',
    summary:
      "One production-grade agent that works inside your systems like a new hire and starts delivering value from go live. We build it around how your business already runs and test it on your own past cases before it touches live work. Then we guide your team through it and onboard the agent at a pace that suits you, with recorded walkthroughs they can come back to.",
    includes: [
      'One agent live on your real work',
      'People sign off anything that matters',
      'Guided onboarding at your team\'s pace, with recorded walkthroughs and a runbook',
      'A named person to talk to, not a ticket queue',
      'The first month of care included',
    ],
  },
  {
    id: 'care',
    number: '03',
    title: 'The Agent Care Plan',
    price: '£295 a month · first month included with your build',
    summary:
      "An agent that still works in month six, with a report that shows what it saved. We host and monitor yours, fix problems, keep the models up to date and make small improvements as you go.",
    includes: [
      'Monitoring and alerts',
      'Fixes and model updates',
      'A monthly report of what it did and what it saved',
      'Small improvements as you go',
    ],
  },
];

export const AGENTS: Agent[] = [
  {
    id: 'enquiry',
    name: 'Enquiry & Intake Agent',
    description:
      'Answers website, email and WhatsApp enquiries at any hour, asks the right qualifying questions, books calls and logs every lead in your CRM.',
    goodFor: 'Care providers, clinics, trades, law firms',
    measuredBy: 'Response time, enquiries converted, admin hours saved',
  },
  {
    id: 'compliance',
    name: 'Compliance Document Agent',
    description:
      'Chases staff for DBS checks, right-to-work documents and training certificates, reads what comes back, and flags gaps and expiry dates before they turn into a problem.',
    goodFor: 'Staffing agencies, home care and care homes',
    measuredBy: 'Compliance hours, missed expiries, audit readiness',
  },
  {
    id: 'back-office',
    name: 'Back-Office Agent',
    description:
      'Works through invoices, timesheets, rota changes and the routine inbox, and passes anything unusual to the right person.',
    goodFor: 'Any business with a small admin team',
    measuredBy: 'Hours saved, error rate, days to invoice',
  },
];

/** Featured agents with demo videos, shown above the agent cards. */
export const DEMOS: Omit<AgentDemoProps, 'reverse'>[] = [
  {
    eyebrow: 'See one at work · Lead generation',
    name: 'Referral Outreach Agent',
    description:
      'Finds the businesses most likely to send you clients, writes to each one personally, and turns their replies into warm leads.',
    points: [
      'Finds new referral partners every week and scores each one for fit',
      'Writes a personal email to each, checked against UK email law first',
      'You approve every email before anything is sent',
      'Reads replies, flags warm leads straight away and handles opt-outs',
      'Sends one polite follow-up, then a summary every Monday',
    ],
    goodFor: 'Law firms, care providers, mortgage brokers, clinics, accountants',
    measuredBy: 'Warm replies, meetings booked, referrals received',
    video: 'videos/referral-outreach-agent.mp4',
    poster: 'videos/referral-outreach-agent-poster.jpg',
    caption: 'Shown working for a private client law firm, with example data.',
  },
  {
    eyebrow: 'See one at work · Inspection readiness',
    name: 'CQC Readiness Agent',
    description:
      'Reads the evidence your care service already holds, finds what an inspector is likely to question, and puts your manager through a practice inspection.',
    points: [
      'Maps your policies, logs, care plans and minutes to the five key questions',
      'Checks what your policies promise against what your records show',
      'Ranks every gap with the fix, who owns it and when',
      'Runs a mock inspection interview and records the findings',
      'Re-runs each month so you can show the improvement',
    ],
    goodFor: 'Home care agencies, supported living, care homes',
    measuredBy: 'Gaps closed, readiness score, hours spent preparing for inspection',
    video: 'videos/cqc-readiness-agent.mp4',
    poster: 'videos/cqc-readiness-agent-poster.jpg',
    caption: 'Shown working for a fictional home care agency, with example data.',
  },
];

export const STANDARD: StandardPoint[] = [
  {
    title: 'One defined job',
    text: 'Each agent handles a named workflow, with clear limits on what it must never do.',
  },
  {
    title: 'Tested before launch',
    text: 'We score it against real past cases from your business, and rerun those tests after every change.',
  },
  {
    title: 'People sign off what matters',
    text: 'Anything that pays money, contacts a customer or changes a record can wait for approval.',
  },
  {
    title: 'Guardrails',
    text: "Checks on what goes in and what comes out, tight permissions, and a hand-off to a person when it isn't sure.",
  },
  {
    title: 'A full audit trail',
    text: 'Every run is logged: what came in, what the agent did and who approved it.',
  },
  {
    title: 'Monitored',
    text: 'We track volume, success rate and cost per run, and get an alert when something drifts.',
  },
  {
    title: 'Data protection by design',
    text: 'Built to GDPR and your local data laws, with data kept to a minimum and a signed data processing agreement.',
  },
  {
    title: 'Predictable running costs',
    text: "A cost ceiling per run and the right model for each task, so the bill doesn't surprise you.",
  },
  {
    title: 'Handed over properly',
    text: 'A runbook, staff training and a named owner on your side.',
  },
];

export const SECTORS_TICKER = [
  'CARE PROVIDERS',
  'STAFFING AGENCIES',
  'CLINICS',
  'LAW FIRMS',
  'ACCOUNTANTS',
  'TRADES',
  'ESTATE AGENTS',
  'PROPERTY MANAGEMENT',
];
