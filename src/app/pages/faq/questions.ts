import { API_FRAMEWORK, INDUSTRIES, SITE } from '../../site';

export interface Question {
  question: string;
  answer: string;
  /** A page that says more. */
  link: { label: string; path: string };
}

/** Shown on the questions page, and given to search engines and AI assistants as structured data. */
export const QUESTIONS: readonly Question[] = [
  {
    question: 'What does GEETH do?',
    answer: 'GEETH provides business and technology consulting, and recruits professionals for its clients. It also builds software products, including GEETH World for single sign-on, GEETH Design, and GEETH IO with its application builder, Maya.',
    link: { label: 'About GEETH', path: '/about' },
  },
  {
    question: 'Where is GEETH based, and when was it founded?',
    answer: `GEETH is based in ${SITE.city}, Wisconsin, USA. It was founded in ${SITE.founded} and is a brand of ${SITE.legalName}, a Wisconsin limited liability company.`,
    link: { label: 'Contact GEETH', path: '/contact' },
  },
  {
    question: 'What kinds of staffing does GEETH offer?',
    answer: 'GEETH offers contract staffing, contract-to-hire, direct placement, permanent recruitment and workforce solutions. Teams can work onsite or offshore.',
    link: { label: 'Staffing services', path: '/staffing' },
  },
  {
    question: 'What is the difference between contract, contract-to-hire and direct placement?',
    answer: 'With contract staffing, a professional joins you for a project or a set period. With contract-to-hire, you work together first and then decide on a permanent position. With direct placement, the professional joins your company as a permanent employee from the start.',
    link: { label: 'Compare the ways to hire', path: '/staffing' },
  },
  {
    question: 'Which industries does GEETH recruit for?',
    answer: `GEETH recruits professionals for ${INDUSTRIES.length} industries: ${INDUSTRIES.map((industry) => industry.name).join('; ')}. It places people who work in these industries and does not itself provide services that require a professional license.`,
    link: { label: 'Industries we serve', path: '/industries' },
  },
  {
    question: 'What technology consulting does GEETH provide?',
    answer: 'GEETH advises on and delivers software engineering, cloud, artificial intelligence, data engineering, database design, enterprise systems integration, business analysis, and UI and UX design.',
    link: { label: 'Technology consulting', path: '/consulting/technology' },
  },
  {
    question: 'What is Maya?',
    answer: `Maya is the application builder of GEETH IO. You build applications by drag and drop, with AI to guide you. Every application runs on one core code base, its structure and content are held in JSON, and its API uses ${API_FRAMEWORK}, a schema-first framework in TypeScript.`,
    link: { label: 'Meet Maya', path: '/products/maya' },
  },
  {
    question: 'What is GEETH World?',
    answer: 'GEETH World, at geeth.world, is a single sign-on (SSO) platform. People sign in once for all of a company’s applications, with passkeys, security keys, two-step verification and optional ID verification.',
    link: { label: 'See GEETH World', path: '/products/geeth-world' },
  },
  {
    question: 'How do I request staff or a consultant?',
    answer: `Fill in the inquiry form with the people or project you have in mind, email ${SITE.email}, or call ${SITE.phone}.`,
    link: { label: 'Send an inquiry', path: '/contact' },
  },
  {
    question: 'How do I apply for a job, and does it cost anything?',
    answer: `GEETH is actively hiring. The careers page lists the open roles, and each has a button that starts your application by email. You can also email your resume to ${SITE.email} with your main skills, where you can work and when you can start. Applying is free: GEETH never charges candidates for a job.`,
    link: { label: 'See the open roles', path: '/careers' },
  },
];
