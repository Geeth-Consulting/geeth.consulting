/**
 * The open roles, from the job descriptions of GEETH IO. To close a role, remove it from ROLES.
 */
export interface Duty {
  title: string;
  /** Part of the working time, in percent. */
  share?: number;
  items: string[];
}

export interface Role {
  /** Address below /careers/. */
  slug: string;
  name: string;
  track: TrackId;
  summary: string;
  duties: Duty[];
  skills: string;
  deliverables: string;
}

export type TrackId = 'functional' | 'implementation' | 'product';

export const TRACKS: readonly { id: TrackId; name: string; field: string; description: string }[] = [
  { id: 'functional', name: 'Functional', field: 'AI application testing', description: 'Turn business rules into working applications, and prove that they work.' },
  { id: 'implementation', name: 'Implementation', field: 'AI application development', description: 'Develop, extend and deliver applications with Geeth.io.' },
  { id: 'product', name: 'Product engineering', field: 'Geeth.io platform', description: 'Build the Geeth.io platform itself.' },
];

/** The same for every role: any one of these is enough. */
export const EDUCATION = {
  intro: 'Meet any one of the following four requirements. Both experience paths include working knowledge of at least one cloud platform (AWS, Microsoft Azure or Google Cloud).',
  paths: [
    'Bachelor’s degree in Computer Science.',
    'Master’s degree in Computer Science.',
    'At least five years as a full-stack developer using relevant technologies listed under technical skills.',
    'At least five years as a software developer using relevant technologies listed under technical skills.',
  ],
};

/**
 * Google shows jobs in its job search only with a true place of work and kind of employment. Fill in
 * both, and every role page carries the data for it. Example:
 *   place: { city: 'Milwaukee', region: 'WI' }, employment: 'FULL_TIME'
 */
export const HIRING: { posted: string; place?: { city: string; region: string }; employment?: 'FULL_TIME' | 'PART_TIME' | 'CONTRACTOR' } = {
  posted: '2026-12-28',
};

const RULES = 'Application development based on business rules';
const TESTING = 'Functional and AI-assisted testing';
const DELIVERY = 'Application development and delivery';
const VALIDATION = 'Technical testing and validation';
const PLATFORM = 'Platform engineering';
const SUPPORT = 'Quality, release and engineering support';

export const ROLES: readonly Role[] = [
  {
    slug: 'functional-associate',
    name: 'Geeth Functional Associate',
    track: 'functional',
    summary: 'Build and test individual features in Geeth.io under the guidance of a functional specialist. Confirm that each configured feature follows the business rules supplied by the process owner.',
    duties: [
      { title: RULES, share: 40, items: [
        'Clarify required fields, allowed values and exception handling with the business analyst. Record examples of acceptable and unacceptable inputs.',
        'Use drag-and-drop tools or natural language prompts to build forms, dashboards and simple approval workflows. Review generated screens against the requirements.',
        'Configure table relationships, field mappings and REST connections using approved designs. Update entity relationship diagrams as fields change.',
      ] },
      { title: TESTING, share: 60, items: [
        'Write plain-language test cases with preconditions, actions and expected results. Review AI-assisted drafts for missing boundary cases.',
        'Run manual and automated tests for required fields, calculations, permissions and workflow transitions using the Geeth.io testing tools.',
        'Compare saved records with form entries and ETL source data using basic SQL or MongoDB queries. Flag missing or duplicated records.',
        'Record defects with steps, test data and expected versus actual results. Retest fixes and rerun related regression cases.',
      ] },
    ],
    skills: 'Basic SQL, MongoDB, JSON, HTML, CSS, REST APIs and ER diagrams. Ability to describe business rules in plain language and compare actual results with expected outcomes.',
    deliverables: 'Configured screens, updated data mappings, test cases, execution evidence and reproducible defect reports.',
  },
  {
    slug: 'functional-specialist',
    name: 'Geeth Functional Specialist',
    track: 'functional',
    summary: 'Own the functionality and testing of a business process from requirements gathering through user acceptance. Work independently with users and developers to resolve gaps in application behavior.',
    duties: [
      { title: RULES, share: 40, items: [
        'Lead requirements sessions and translate decisions into user stories, business rules and measurable acceptance criteria.',
        'Build multi-step workflows, dashboards, data models and exception paths in Geeth.io. Review prompt-generated configurations with process owners.',
        'Configure REST integrations, ETL field mappings and application roles for Geeth.world single sign-on. Refer custom coding needs to implementation developers.',
      ] },
      { title: TESTING, share: 60, items: [
        'Create a test plan linking each business rule to positive, negative and regression scenarios. Maintain reusable plain-language tests.',
        'Run manual and AI-assisted automated tests across modules. Independently verify AI assessments against expected results and supporting records.',
        'Reconcile ETL record counts and transformed values. Verify that users signing in through SSO see the appropriate records and actions for their roles.',
        'Coordinate user acceptance testing, prioritize defects with developers, confirm fixes and summarize outstanding risks for release decisions.',
      ] },
    ],
    skills: 'Business process modeling, SQL, MongoDB, JSON, HTML, CSS, REST, ETL reconciliation and behavior-driven testing. Familiarity with SSO through Geeth.world, Okta or Microsoft Entra ID.',
    deliverables: 'Functional specifications, working application modules, requirements-to-test mapping, regression results and a user acceptance summary.',
  },
  {
    slug: 'functional-architect',
    name: 'Geeth Functional Architect',
    track: 'functional',
    summary: 'Define how the entire application should behave across departments. Own the functional architecture and the evidence used to decide whether the application meets business needs.',
    duties: [
      { title: RULES, share: 40, items: [
        'Map cross-department processes into modules, shared entities, business rules and integration boundaries. Define the enterprise ER model and data ownership.',
        'Design role and permission matrices, SSO requirements, approval limits and ETL reconciliation rules with business and technical owners.',
        'Prototype critical workflows in Geeth.io. Review configurations and identify requirements that call for plugins or custom development.',
      ] },
      { title: TESTING, share: 60, items: [
        'Define the overall test strategy, business risk priorities, test environments, acceptance criteria and release conditions.',
        'Design and lead end-to-end tests spanning identity providers, APIs, data migrations, reports and approvals. Include failure and recovery scenarios.',
        'Review manual and automated coverage, sample AI-validated outcomes and investigate inconsistent results with functional specialists.',
        'Lead acceptance reviews with stakeholders, document unresolved business risks and recommend release, remediation or further testing.',
      ] },
    ],
    skills: 'Enterprise process design, relational and document data modeling, SQL, REST, ETL, role-based access, identity federation and test governance. Ability to translate business risk into test priorities.',
    deliverables: 'Functional architecture, ER diagrams, permissions matrix, acceptance strategy, coverage assessment and release recommendation.',
  },
  {
    slug: 'implementation-associate',
    name: 'Geeth Implementation Associate',
    track: 'implementation',
    summary: 'Develop application features using Geeth.io and supported extension interfaces. Work with a specialist to turn functional specifications into tested components while leaving encrypted application source unchanged.',
    duties: [
      { title: DELIVERY, share: 70, items: [
        'Translate stories into component designs and implement screens with visual tools, AI prompts, TypeScript and Angular.',
        'Build small plugins and reusable components through approved extension interfaces. Maintain the extension code in version control.',
        'Update SQL or MongoDB schemas and ER diagrams. Configure schema-driven HTTP APIs using SchematicGT.js.',
        'Implement REST data mappings and simple ETL transformations. Apply approved application roles and assist with environment configuration.',
      ] },
      { title: VALIDATION, share: 30, items: [
        'Write unit tests for components, validation logic and transformations. Cover invalid inputs, missing values and error responses.',
        'Run API and integration tests against expected JSON responses, database records and SSO role assignments.',
        'Reproduce reported issues, fix extension defects and submit regression evidence with each change for review.',
      ] },
    ],
    skills: 'TypeScript, JavaScript, Angular, HTML, CSS, Node.js fundamentals, HTTP, JSON, SQL or MongoDB, Git and basic CI/CD concepts. Ability to read ER diagrams and debug application code.',
    deliverables: 'Reviewed components, plugin code, schema updates, API examples, unit tests and integration test results.',
  },
  {
    slug: 'implementation-specialist',
    name: 'Geeth Implementation Specialist',
    track: 'implementation',
    summary: 'Independently deliver application modules, custom plugins and cloud releases. Own the development and operational configuration of assigned services within Geeth.io.',
    duties: [
      { title: DELIVERY, share: 70, items: [
        'Develop Angular components, TypeScript plugins and application services through supported interfaces without editing encrypted generated source.',
        'Design SQL and MongoDB schemas, configure SchematicGT.js APIs and build ETL pipelines with validation, retry and reconciliation logic.',
        'Integrate Geeth.world SSO and supported identity providers. Connect external AI services or local Ollama models when required by the application.',
        'Use integrated DevOps tools to provision cloud resources, maintain infrastructure as code, configure CI/CD, monitor services and optimize operating costs.',
      ] },
      { title: VALIDATION, share: 30, items: [
        'Automate unit, API and integration tests for plugins, schema changes, identity flows and ETL jobs. Investigate discrepancies with functional testers.',
        'Compare AI-assisted features against representative inputs and expected outcomes. Record inaccurate results and verify corrections.',
        'Validate deployments in staging, exercise rollback procedures and use monitoring data to confirm performance after changes.',
      ] },
    ],
    skills: 'TypeScript, Angular, Node.js, HTTP, SQL, MongoDB, ETL, SSO and Git. Hands-on CI/CD, infrastructure as code and service monitoring on AWS, Azure or Google Cloud.',
    deliverables: 'Versioned extensions, integration specifications, deployment pipelines, monitoring configurations, test evidence and operating instructions.',
  },
  {
    slug: 'implementation-architect',
    name: 'Geeth Implementation Architect',
    track: 'implementation',
    summary: 'Own the technical design, delivery approach and cloud cost estimates for enterprise applications. Select built-in Geeth.io capabilities and specify custom extensions where business needs require them.',
    duties: [
      { title: DELIVERY, share: 70, items: [
        'Design microservice and serverless application boundaries, API contracts, data models and ETL flows. Review critical implementation decisions.',
        'Define plugin interfaces and build prototypes for complex integrations using supported extension points. Preserve encrypted application source.',
        'Design Geeth.world SSO integration, identity federation and application permissions. Evaluate local and hosted AI models for cost and performance.',
        'Select cloud services and estimate costs by workload. Define infrastructure as code, release pipelines, monitoring, capacity and recovery plans.',
      ] },
      { title: VALIDATION, share: 30, items: [
        'Set measurable acceptance thresholds for performance, data consistency, integration behavior and recovery time.',
        'Lead technical tests of service dependencies, ETL reconciliation, sign-on flows, deployment rollback and recovery under representative workloads.',
        'Analyze test evidence and cloud usage, identify bottlenecks and document technical risks and corrective actions before release.',
      ] },
    ],
    skills: 'Distributed application design, TypeScript, Angular, schema-driven APIs, SQL, MongoDB, ETL, SSO protocols, cloud architecture, infrastructure as code and cost modeling.',
    deliverables: 'Technical architecture, interface contracts, cloud estimates, deployment design, performance benchmarks and technical release assessment.',
  },
  {
    slug: 'associate-developer',
    name: 'Associate Geeth Developer',
    track: 'product',
    summary: 'Contribute directly to Geeth.io product development under engineering supervision. Build and maintain features used by application teams across multiple projects.',
    duties: [
      { title: PLATFORM, items: [
        'Implement editor controls, validation messages and reusable Angular components for the drag-and-drop builder.',
        'Update TypeScript logic that converts configuration metadata into application behavior. Document inputs and outputs.',
        'Assist with SchematicGT.js schema mappings, HTTP handlers and database connector changes under code review.',
        'Maintain sample applications that exercise plugins, data imports and Geeth.world sign-in across supported configurations.',
      ] },
      { title: SUPPORT, items: [
        'Write unit and regression tests for editor changes and compare generated application behavior with approved examples.',
        'Reproduce platform issues from implementation teams, isolate the affected component and submit fixes for review.',
        'Run continuous integration checks, review build logs and update developer documentation before release.',
      ] },
    ],
    skills: 'TypeScript, JavaScript, Angular, Node.js, HTTP, Git, SQL or MongoDB, automated tests and basic cloud concepts. The assignment includes direct contributions to the product codebase.',
    deliverables: 'Reviewed platform changes, automated tests, sample applications, defect fixes and developer documentation.',
  },
  {
    slug: 'developer',
    name: 'Geeth Developer',
    track: 'product',
    summary: 'Develop and maintain Geeth.io itself. This designation is reserved for engineers who have directly contributed to the platform and can also support customer implementations that require product expertise.',
    duties: [
      { title: PLATFORM, items: [
        'Build the visual editor, metadata processing and application generation features used to create applications from visual designs and prompts.',
        'Develop the SchematicGT.js framework, schema-driven API behavior, HTTP services and database connectors.',
        'Maintain plugin interfaces and extension lifecycle rules so implementation teams can add features without editing encrypted generated code.',
        'Develop the proprietary test runner, plain-language test authoring tools and AI-assisted result validation. Evaluate proposed AI capabilities with reproducible examples.',
      ] },
      { title: SUPPORT, items: [
        'Maintain platform integrations for Geeth.world SSO, ETL services, cloud provisioning, deployment pipelines and monitoring.',
        'Test backward compatibility across existing applications and plugins. Diagnose platform defects and deliver reviewed fixes with regression coverage.',
        'Support customer projects by distinguishing application configuration issues from platform defects and advising teams on supported extensions.',
      ] },
    ],
    skills: 'Direct Geeth.io engineering contributions. Strong TypeScript, Angular, HTTP, Node.js, SQL, MongoDB and framework development skills, with experience in automation, cloud services and CI/CD.',
    deliverables: 'Platform features, framework releases, compatibility tests, extension documentation and technical guidance for customer projects.',
  },
  {
    slug: 'platform-architect',
    name: 'Geeth Platform Architect',
    track: 'product',
    summary: 'Define the architecture of Geeth.io and guide engineering teams responsible for its builder, runtime, API framework, testing tools and cloud services. Own decisions that affect multiple applications and versions.',
    duties: [
      { title: PLATFORM, items: [
        'Define boundaries between the visual editor, generation engine, runtime, SchematicGT.js, plugins and cloud services.',
        'Establish versioning and migration rules for metadata, ER models, schema-driven APIs, ETL connectors and extension contracts.',
        'Design platform integration patterns for Geeth.world, Okta and Microsoft Entra ID. Define how applications consume identity and permission information.',
        'Set the technical direction for integrated provisioning, infrastructure as code, CI/CD and monitoring. Evaluate reliability and cloud operating costs.',
      ] },
      { title: SUPPORT, items: [
        'Evaluate proposed AI features such as agents, retrieval-augmented generation and local models through prototypes, accuracy checks and cost comparisons.',
        'Define cross-version compatibility, performance and recovery tests. Review evidence from representative applications before platform releases.',
        'Lead engineering design reviews, document trade-offs and coordinate resolution of product issues affecting multiple implementation teams.',
      ] },
    ],
    skills: 'Platform and framework engineering, distributed systems, data architecture, identity federation, cloud automation and AI evaluation. Ability to lead product design reviews and mentor engineers.',
    deliverables: 'Platform architecture decisions, compatibility policies, capacity estimates, migration plans and engineering release criteria.',
  },
];
