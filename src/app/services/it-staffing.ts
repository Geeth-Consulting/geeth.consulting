import { Service } from './service';

const eyebrow = 'IT staffing';
const inquiry = 'Staffing and Recruitment';
const panel = {
  title: 'Ways to work with us',
  items: ['Contract', 'Contract-to-hire', 'Direct placement', 'A complete project team', 'Onsite, remote or offshore'],
  button: 'Request Staffing Services',
};

/** Specialties within IT staffing. */
export const IT_STAFFING: readonly Service[] = [
  {
    path: 'services/digital-and-creative',
    name: 'Digital and Creative',
    tagline: 'Designers, web developers and marketers',
    icon: 'palette',
    title: 'Digital and Creative Staffing | GEETH',
    description: 'Digital and creative staffing from GEETH: designers, web and mobile developers, content and marketing specialists, on contract or as employees.',
    eyebrow,
    heading: 'Digital and Creative Staffing',
    lead: 'The people who plan, design, build and fill your website, shop or app.',
    intro: [
      'A good website needs several trades: someone who knows what visitors want, someone who draws it, someone who builds it and someone who writes the words. Few companies need all four all year.',
      'We help you find out which of them your project is missing, and bring in one person or the whole group for as long as there is work.',
    ],
    panel,
    inquiry,
    reasons: [
      { title: 'We look at the work', text: 'A portfolio shows the result, not who did what. We ask candidates to explain their own part in it.' },
      { title: 'One group, one plan', text: 'When you need several people, we choose them to work together, and agree on who decides what.' },
      { title: 'Sized to the project', text: 'Start with a designer, add developers when the design stands, and keep one person for changes afterwards.' },
      { title: 'Room to change', text: 'If the project turns out different from the plan, tell us, and we adjust the team with you.' },
    ],
    skills: [
      { title: 'Design', items: ['User experience', 'Interface design', 'Prototypes', 'Graphic design', 'Design systems', 'Accessibility'] },
      { title: 'Development', items: ['Websites', 'Online shops', 'Mobile apps', 'Content management systems', 'Animation and 3D for the web'] },
      { title: 'Content and marketing', items: ['Copywriting', 'Search engine optimization', 'Email campaigns', 'Social media', 'Web analytics'] },
      { title: 'Planning', items: ['Product owners', 'Project managers', 'User research'] },
    ],
  },
  {
    path: 'services/applications',
    name: 'Applications Staffing',
    tagline: 'People who build and maintain software',
    icon: 'layers',
    title: 'Applications Staffing: Developers & Testers | GEETH',
    description: 'Applications staffing from GEETH: developers, architects, analysts, testers and ERP specialists, on contract, contract-to-hire or as employees.',
    eyebrow,
    heading: 'Applications Staffing',
    lead: 'Developers, analysts, architects and testers for new software, and for the software your business already runs on.',
    intro: [
      'Building something new and keeping something old alive are different jobs, and they suit different people. We ask which one you have before we look for anyone.',
      'You get candidates who have worked with your technology or can show how quickly they learned a similar one, with a short note on why we suggest each of them.',
    ],
    panel,
    inquiry,
    skills: [
      { title: 'Building software', items: ['Front-end developers', 'Back-end developers', 'Mobile developers', 'Software architects', 'DevOps engineers'] },
      { title: 'Data and business systems', items: ['Database developers', 'Data engineers', 'Reporting and analytics', 'ERP and CRM specialists', 'System integration'] },
      { title: 'Making sure it fits', items: ['Business analysts', 'Manual and automated testing', 'Project managers', 'Release managers', 'Application support'] },
    ],
    technologies: [
      { title: 'Languages and frameworks', items: ['Angular', 'React', 'Vue', 'TypeScript', 'Node.js', '.NET', 'Java', 'Python'] },
      { title: 'Data and platforms', items: ['SQL Server', 'PostgreSQL', 'Oracle', 'MongoDB', 'AWS', 'Azure', 'Google Cloud', 'Salesforce', 'SAP', 'COBOL and DB2'] },
    ],
  },
  {
    path: 'services/network-infrastructure',
    name: 'Network Infrastructure',
    tagline: 'Networks, servers, cloud and security',
    icon: 'servers',
    title: 'Network Infrastructure Staffing | GEETH',
    description: 'Network infrastructure staffing from GEETH: network, server, cloud and security engineers for new installations, moves and daily operation.',
    eyebrow,
    heading: 'Network Infrastructure Staffing',
    lead: 'Engineers for the part of IT that nobody notices until it stops.',
    intro: [
      'Infrastructure work comes in waves. An office move, a new data center or a switch to the cloud needs many hands for a few months, and only a few after that.',
      'We staff both: specialists for the change itself, and people who look after networks and servers once it is done. Tell us your dates early, because work at night and on weekends has to be planned with the engineers.',
    ],
    panel,
    inquiry,
    skills: [
      { title: 'Networks', items: ['Network engineers', 'Wireless networks', 'Internet telephony', 'Monitoring and operations centers'] },
      { title: 'Servers and cloud', items: ['System administrators', 'Cloud engineers', 'Virtualization', 'Storage and backup'] },
      { title: 'Security', items: ['Security engineers', 'Security monitoring', 'Access management', 'Audit preparation'] },
      { title: 'Coordination', items: ['Project managers', 'Site coordinators', 'Documentation'] },
    ],
    technologies: [
      { title: 'Technologies', items: ['AWS', 'Azure', 'Google Cloud', 'Cisco', 'Juniper', 'VMware', 'Linux', 'Windows Server', 'Microsoft 365'] },
    ],
  },
  {
    path: 'services/end-user-services',
    name: 'End User Services',
    tagline: 'Help desk and support on site',
    icon: 'desktop',
    title: 'Help Desk & IT Support Staffing | GEETH',
    description: 'End user services from GEETH: help desk, desktop and field support staff who solve problems and explain them in plain words.',
    eyebrow,
    heading: 'End User Services',
    lead: 'Support staff who solve the problem, and are kind to the person who has it.',
    intro: [
      'For most employees, the help desk is the IT department. So we look for two things in support staff: they find the cause of a problem, and they explain the answer without jargon.',
      'We fill single positions, cover vacations and busy periods, and put together teams for larger jobs, such as giving every employee a new computer.',
    ],
    panel,
    inquiry,
    skills: [
      { title: 'Support', items: ['Help desk', 'Desktop support', 'Support on site', 'Application support', 'Conference room technology'] },
      { title: 'Devices and accounts', items: ['New computers and phones', 'Printers and scanners', 'Registers and kiosks', 'User accounts and access', 'Equipment records'] },
      { title: 'Leading support', items: ['Team leads', 'Service managers', 'Knowledge base writers', 'Project coordinators'] },
    ],
    technologies: [
      { title: 'Systems', items: ['Windows', 'macOS', 'iOS and Android', 'Linux', 'Microsoft 365', 'Google Workspace', 'ServiceNow'] },
    ],
  },
];
