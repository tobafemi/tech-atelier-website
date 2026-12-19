import React from 'react';
import { DEMOS } from '../constants';
import SectionHeading from './SectionHeading';
import AgentDemo from './AgentDemo';

const Demos: React.FC = () => (
  <section id="demos" className="py-28 md:py-40 bg-white">
    <div className="max-w-7xl mx-auto px-6">
      <SectionHeading
        eyebrow="See how it works"
        title="Watch our agents at work."
        intro="Two demo agents, start to finish, using made-up data for fictional organisations. Yours would be set up around your own systems, rules and customers."
      />
      {DEMOS.map((demo, index) => (
        <AgentDemo key={demo.name} {...demo} reverse={index % 2 === 1} />
      ))}
    </div>
  </section>
);

export default Demos;
