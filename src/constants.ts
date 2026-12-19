import type { Agent, StandardPoint, Step } from './types';
import type { AgentDemoProps } from './components/AgentDemo';

export const CONTACT_EMAIL = 'hello@tech-atelier.co.uk';
export const WHATSAPP_URL = 'https://wa.me/447481802985';

export const STEPS: Step[] = [
  {
    id: 'audit',
    number: '01',
    title: 'Initial Consultation',
    price: '£300 · 5 working days · taken off your build price if you go ahead',
    summary:
      "We look at how your business runs today and find the admin jobs an agent could take on. You get a written workflow assessment with a payback estimate for each option, so you can see what it might be worth before you spend more. We take you through it on a call, or in writing if you prefer.",
    includes: [
      'A written workflow assessment',
      'A payback estimate for each option',
      'A check that your systems and data can support it',
      'Quick wins you can act on straight away',
      'A fixed quote for the one worth building first',
    ],
    guarantee:
      "You receive a written workflow assessment and payback estimate within 5 working days, or you don't pay.",
  },
  {
    id: 'build',
    number: '02',
    title: 'First Agent Build',
    price: 'Fixed price from £3,950 · live within 30 days of quote approval',
    summary:
      "One agent doing one real admin job inside your own systems. We test it on real past cases from your business before it touches live work. Then we onboard your team at a pace that suits them, with recorded walkthroughs they can come back to.",
    includes: [
      'One real admin job, done inside your own systems',
      'Tested on your real past cases before go-live',
      'People sign off anything that matters',
      "Guided onboarding at your team's pace, with a runbook",
      'The first month of the care plan included',
    ],
  },
  {
    id: 'care',
    number: '03',
    title: 'Monthly Care Plan',
    price: '£295 a month · first month included in the build',
    summary:
      'We keep your agent running properly after go-live. We host and monitor it, fix problems, keep the models up to date and send you a plain-English report every month.',
    includes: [
      'Hosting',
      'Monitoring and alerts',
      'Fixes and model updates',
      'A plain-English monthly report',
    ],
  },
];

export const AGENTS: Agent[] = [
  {
    id: 'enquiry',
    name: 'Enquiry & Intake Agent',
    description:
      'Answers website, email and WhatsApp enquiries at any hour, asks the right qualifying questions, books calls and logs every lead in your CRM.',
    goodFor: 'Care providers, private clinics, law firms, trades',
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
    goodFor: 'Law firms, care providers, private clinics, staffing agencies',
    measuredBy: 'Warm replies, meetings booked, referrals received',
    video: 'videos/referral-outreach-agent.mp4',
    poster: 'videos/referral-outreach-agent-poster.jpg',
    caption: 'Shown working for a fictional private client law firm.',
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
    caption: 'Shown working for a fictional home care agency.',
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
    text: 'A person always approves anything that pays money, contacts a customer or changes a record.',
  },
  {
    title: 'Guardrails',
    text: "Checks on what goes in and what comes out, tight permissions, and a hand-off to a person when it isn't sure.",
  },
  {
    title: 'A full audit trail',
    text: 'Every run is logged: the input, the action the agent took and who approved it.',
  },
  {
    title: 'Monitored',
    text: 'We track volume, success rate and cost per run, and get an alert when something drifts.',
  },
  {
    title: 'Data protection by design',
    text: 'Built for UK GDPR, with data minimisation and a signed Data Processing Agreement.',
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
  'HOME CARE & CARE PROVIDERS',
  'PRIVATE CLINICS',
  'LAW FIRMS',
  'STAFFING AGENCIES',
  'TRADES',
];

/** Demo label shown on every demo and demo video. */
export const DEMO_LABEL = 'Demo — uses made-up data for a fictional organisation. Not a client result.';

export const SECTORS = [
  {
    id: 'care',
    name: 'Home care & care providers',
    text: 'CQC evidence readiness, staff compliance documents, rota changes and the admin that comes with them.',
  },
  {
    id: 'clinics',
    name: 'Private clinics',
    text: 'Enquiries, bookings, patient forms and follow-ups, with a person approving anything clinical.',
  },
  {
    id: 'law',
    name: 'Law firms',
    text: 'New enquiries, client intake, document chasing and routine updates to clients.',
  },
  {
    id: 'staffing',
    name: 'Staffing agencies',
    text: 'Right-to-work and DBS checks, timesheets and keeping candidate records up to date.',
  },
  {
    id: 'trades',
    name: 'Trades',
    text: 'Missed calls, quote requests, job booking and invoice chasing.',
  },
];
