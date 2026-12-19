export interface Step {
  id: string;
  number: string;
  title: string;
  price: string;
  summary: string;
  includes: string[];
  /** A deliverable guarantee, shown under the step. */
  guarantee?: string;
}

export interface Agent {
  id: string;
  name: string;
  description: string;
  goodFor: string;
  measuredBy: string;
}

export interface StandardPoint {
  title: string;
  text: string;
}
