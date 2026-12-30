/** What a service page says below its introduction. Loaded with the page, see app.routes.ts. */
export interface ServiceDetails {
  /** How the work goes, in the order it happens. */
  steps: readonly { title: string; text: string }[];
  /** What clients ask. Search engines and AI assistants get these too, see page-meta.ts. */
  questions: readonly { question: string; answer: string }[];
  /** An article that goes further, by the end of its address. */
  article?: string;
}

const HIRING_ARTICLE = 'contract-contract-to-hire-or-direct-placement';

/** By the address of the service. Every service needs an entry; the build stops when one is missing. */
export const DETAILS: Readonly<Record<string, ServiceDetails>> = {
  staffing: {
    steps: [
      { title: 'Tell us about the work', text: 'What has to get done, by when, and who the person will work with. A rough description is enough to start.' },
      { title: 'We search and screen', text: 'We look for people with the right experience, talk with them, and check their technical and functional skills.' },
      { title: 'You meet and choose', text: 'You interview the candidates we recommend. Nobody joins your team without your decision.' },
      { title: 'They start, prepared', text: 'We coordinate the first day, and stay in touch with you and with the person we placed.' },
    ],
    questions: [
      { question: 'Which way of hiring should we choose?', answer: 'Choose contract staffing when the work has an end, contract-to-hire when the role is permanent but you want to work together first, and direct placement when you know that you need a permanent employee. The hiring guide on the staffing page helps with the cases in between.' },
      { question: 'What should we prepare before we contact you?', answer: 'Three things help most: what should be different six months from now, the skills the work cannot do without, and who makes the hiring decision. A finished job description is welcome but not necessary.' },
      { question: 'What does staffing cost?', answer: 'It depends on the way of hiring, the skills, the place of work and the length of the assignment. Contract work is usually billed at an hourly or daily rate, and a direct placement usually has a one-time fee. Tell us what you need, and we send you terms for exactly that.' },
      { question: 'Do you only place IT professionals?', answer: 'No. Our roots are in information technology, and we also recruit for healthcare organizations, engineering, construction, manufacturing, financial services and other industries.' },
    ],
    article: HIRING_ARTICLE,
  },
  'staffing/contract': {
    steps: [
      { title: 'Define the assignment', text: 'The result you need, the skills behind it, and a realistic end date.' },
      { title: 'Meet the candidates', text: 'We present people whose skills we have checked. You interview them and choose.' },
      { title: 'Start with a clear plan', text: 'Access, equipment and a contact person are ready, so the first week is not spent waiting.' },
      { title: 'Finish or extend', text: 'Before the end date you decide: extend, hand over, or talk about a permanent position.' },
    ],
    questions: [
      { question: 'Who directs the work of a contract professional?', answer: 'You do. You set the priorities and direct the day-to-day work. We take care of finding, screening and engaging the professional, and support you during the assignment.' },
      { question: 'Can we extend a contract, or end it early?', answer: 'Both are common. The contract states how much notice each side gives, so agree on that before the start date.' },
      { question: 'How do we keep the knowledge when a contractor leaves?', answer: 'Plan the handover on the first day, not in the last week. Ask for documentation as part of the work, and let one of your employees work beside the contractor on anything that will stay.' },
    ],
    article: HIRING_ARTICLE,
  },
  'staffing/contract-to-hire': {
    steps: [
      { title: 'Agree on both parts', text: 'The contract period, and the terms of the permanent position that can follow it.' },
      { title: 'Choose a person for the long term', text: 'We look for candidates who want to stay, not only for people who are free now.' },
      { title: 'Work together', text: 'Real work shows what interviews cannot: skills, communication and how the team works together.' },
      { title: 'Decide', text: 'When the fit is right, the professional becomes your employee on the terms agreed at the start.' },
    ],
    questions: [
      { question: 'How long is the contract period?', answer: 'Long enough to see real work, and short enough that a good person does not take another offer. Many companies choose three to six months. We agree on the period with you before anybody starts.' },
      { question: 'What if it is not the right fit?', answer: 'Then the contract ends as agreed, and you do not have to end a permanent employment. Tell us what was missing, and the next search starts with better information.' },
      { question: 'What is the most common mistake with contract-to-hire?', answer: 'Waiting too long. If you know after two months that you want somebody to stay, say so. Good people have other offers.' },
    ],
    article: HIRING_ARTICLE,
  },
  'staffing/direct-placement': {
    steps: [
      { title: 'Learn your business', text: 'Your goals, your culture, and why a strong candidate would choose you over your competition.' },
      { title: 'Search beyond applicants', text: 'The best person for a full-time role is often not looking for one, so we approach people directly.' },
      { title: 'Compare a short list', text: 'A few candidates who fit, with our assessment of each, instead of a pile of resumes.' },
      { title: 'Make the offer', text: 'We help with the offer, the notice period and the first day.' },
    ],
    questions: [
      { question: 'Who employs the person after a direct placement?', answer: 'You do, from the first day. The professional signs an employment agreement with your company and is paid by you.' },
      { question: 'How long does it take to fill a permanent role?', answer: 'It depends on the role, the location and how quickly interviews can be arranged. Many candidates also have to give their current employer notice. If you need somebody sooner, contract-to-hire can close the gap.' },
      { question: 'What makes strong candidates accept an offer?', answer: 'Interesting work, a fair salary, a manager they would like to work for, and a quick, respectful hiring process. We help you put the first three into words, and the fourth into practice.' },
    ],
    article: HIRING_ARTICLE,
  },
  'staffing/recruitment': {
    steps: [
      { title: 'Describe success', text: 'We turn “we need somebody” into a role with clear results, must-haves and nice-to-haves.' },
      { title: 'Find and screen', text: 'We source candidates, check their experience and ask what they are looking for.' },
      { title: 'Evaluate and interview', text: 'Technical and functional checks first, so your team spends its time on the right people.' },
      { title: 'Support the start', text: 'We coordinate feedback, the offer and the onboarding.' },
    ],
    questions: [
      { question: 'What is the difference between recruitment and direct placement?', answer: 'Direct placement fills a particular full-time position. Recruitment can cover a single step or your whole hiring process, for one position or for an ongoing need, as an extension of your own hiring team.' },
      { question: 'Can you take over only a part of our hiring?', answer: 'Yes. You choose the steps we handle, for example only sourcing and screening, while your team runs the interviews.' },
      { question: 'How do you evaluate skills that our team does not have?', answer: 'We look at comparable work the candidate has done, ask them to explain their decisions, and check the technical and functional skills the role depends on. You receive our assessment together with the candidate.' },
    ],
    article: HIRING_ARTICLE,
  },
  'staffing/workforce-solutions': {
    steps: [
      { title: 'Look ahead', text: 'Which projects are coming, which skills they need, and which of those you already have.' },
      { title: 'Plan the mix', text: 'Permanent employees for what stays, contract professionals for peaks, a project team for a defined result.' },
      { title: 'Build the team', text: 'We staff the plan step by step, onsite or offshore.' },
      { title: 'Adjust', text: 'We review the plan with you as demand changes, and the team grows or shrinks with it.' },
    ],
    questions: [
      { question: 'What is staff augmentation?', answer: 'Staff augmentation adds external professionals to your own team for a time. You keep managing the work, and gain skills or capacity you do not have today.' },
      { question: 'When is a project team better than single positions?', answer: 'When you need a result more than you need people. A project team arrives with the roles it needs and shares one goal. Single positions fit better when your own managers have the time to direct the work.' },
      { question: 'Can onsite and offshore people work in one team?', answer: 'Yes, when it is planned: a few hours a day in which everybody works at the same time, decisions written down where all can read them, and one person who is responsible for the result.' },
    ],
    article: HIRING_ARTICLE,
  },
  outsourcing: {
    steps: [
      { title: 'Define the outcome', text: 'What you hand over, what stays with you, and how both of us recognize good work.' },
      { title: 'Put it in writing', text: 'Scope, service levels, responsibilities and how changes are agreed, before work begins.' },
      { title: 'Move the work over', text: 'Knowledge and access move in steps, with your team beside ours until everything runs.' },
      { title: 'Report and improve', text: 'You see regular reports on the agreed measures, and we act on what they show.' },
    ],
    questions: [
      { question: 'What is the difference between outsourcing and contract staffing?', answer: 'With contract staffing you direct the people. With outsourcing you hand over a result: we put the team together, manage its work and report to you.' },
      { question: 'What should we not outsource?', answer: 'Keep the decisions that make your business different, and the knowledge you need to judge the work of others. Outsource what is well defined and can be measured.' },
      { question: 'How do we keep control?', answer: 'With written service levels, access to the work at any time, regular reports, and an agreed way to take the work back. Ask for that last one before you sign with anybody.' },
    ],
  },
  'services/applications': {
    steps: [
      { title: 'Name the stage', text: 'Requirements, development, testing, release or support: each needs different people.' },
      { title: 'Match the technology', text: 'We look for experience with your stack, and for people who learned a new one before.' },
      { title: 'Check the skills', text: 'Technical and functional evaluation before you spend time on an interview.' },
      { title: 'Join the team', text: 'The professional starts with your tools, your code and a first task that is ready.' },
    ],
    questions: [
      { question: 'Which application roles do you staff?', answer: 'Roles for every stage of the software development life cycle: business analysts, architects, developers, testers, project managers, and the people who support applications in production.' },
      { question: 'Should we hire for a framework or for experience?', answer: 'For experience first. A good developer learns a framework in weeks, while judgment about design, testing and risk takes years. Ask for the framework only when the assignment is too short to learn it.' },
      { question: 'Can we get a whole team?', answer: 'Yes. We staff single roles and complete project teams, onsite and offshore.' },
    ],
    article: 'schema-first-app-development',
  },
  'services/digital-and-creative': {
    steps: [
      { title: 'Start with the campaign', text: 'A website launch, a new product or a steady flow of content each need a different mix.' },
      { title: 'See the work', text: 'A portfolio says more than a resume, so we ask for work samples and the story behind them.' },
      { title: 'Combine the roles', text: 'Design, development, content and analysis, as single roles or as one team.' },
      { title: 'Stay flexible', text: 'Add people for the launch, and keep a smaller team for what follows.' },
    ],
    questions: [
      { question: 'What is a marketing technologist?', answer: 'Somebody who understands both marketing goals and the systems behind them: content management, e-commerce, email, analytics and the code that connects them.' },
      { question: 'Do we need a UX designer or a UI designer?', answer: 'A UX designer works on how a product is used: the tasks, the order of steps, what people understand. A UI designer works on how it looks. Small teams often look for one person who does both, so say which half matters more to you.' },
      { question: 'Can creative professionals work on a short project?', answer: 'Yes. Contract and project-based work is common in design and digital marketing, and it suits launches and campaigns well.' },
    ],
    article: 'make-a-website-ai-assistants-can-read',
  },
  'services/network-infrastructure': {
    steps: [
      { title: 'Describe what must not stop', text: 'The sites, systems and hours that matter most decide which experience you need.' },
      { title: 'Check hands-on skills', text: 'We ask about real changes and real outages, not only about certificates.' },
      { title: 'Plan the access', text: 'Permissions, change windows and contacts are settled before the first day.' },
      { title: 'Keep it documented', text: 'Diagrams and notes stay with you, so the next person does not start from zero.' },
    ],
    questions: [
      { question: 'Which infrastructure roles do you staff?', answer: 'Network, systems, cloud, data center and security roles, from administrators and engineers to architects.' },
      { question: 'Do we need a cloud engineer or a network engineer?', answer: 'If most of your systems run on AWS, Azure or Google Cloud, start with a cloud engineer who understands networks. If you run offices, data centers or stores, start with a network engineer. During a move to the cloud you often need both.' },
      { question: 'Can somebody work outside of our business hours?', answer: 'Yes. Changes to networks are often made at night or on weekends. Tell us about such hours at the start, so that we present people who accept them.' },
    ],
  },
  'services/end-user-services': {
    steps: [
      { title: 'Measure today', text: 'How many requests arrive, when, and what they are about.' },
      { title: 'Choose the coverage', text: 'Hours, locations and languages, and what is solved at once or passed on.' },
      { title: 'Staff the desk', text: 'We look for patience and clear language as much as for technical knowledge.' },
      { title: 'Learn from requests', text: 'Questions that come back again and again point to something worth repairing for good.' },
    ],
    questions: [
      { question: 'What do end user services include?', answer: 'Help desk and service desk, desktop and device support, and support for the software people use every day.' },
      { question: 'Should we staff our own help desk or outsource it?', answer: 'Staff your own when support depends on knowing your business closely. Outsource it when requests are similar, the volume changes a lot, or you need more hours than your team can cover.' },
      { question: 'What makes a good support professional?', answer: 'They listen, explain without jargon, write down what they did, and say honestly when somebody else has to take over.' },
    ],
  },
  consulting: {
    steps: [
      { title: 'A first conversation', text: 'You describe the problem in your own words. We ask questions and tell you whether we can help.' },
      { title: 'A clear proposal', text: 'What we will do, what you receive, who is involved and what it costs, on a few pages.' },
      { title: 'Work in small steps', text: 'You see results early and often, so you can change direction before it becomes expensive.' },
      { title: 'A proper handover', text: 'Documentation and knowledge stay with your team. You should not need us to run what we built.' },
    ],
    questions: [
      { question: 'When does it make sense to hire a consultant?', answer: 'When a decision is expensive to correct, when your team lacks a skill it needs only for a time, or when you want an opinion from somebody who is not part of the organization.' },
      { question: 'Do you only advise, or do you also carry out the work?', answer: 'Both. You can engage us for a single question, a defined project or ongoing support, and our consultants can join your team to carry out what we recommend.' },
      { question: 'What does consulting cost?', answer: 'It depends on the scope and on the skills it needs. A single question costs far less than a project, and a small first step is often the best way to find out whether a larger one is worth it. Describe what you have in mind, and we send you a proposal.' },
      { question: 'Do you work with companies outside of Milwaukee?', answer: 'Yes. GEETH is based in Milwaukee, Wisconsin, and works with clients across the United States, onsite and remotely.' },
    ],
  },
  'consulting/technology': {
    steps: [
      { title: 'See what you have', text: 'The systems, how they are connected, who depends on them and what hurts today.' },
      { title: 'Choose what matters', text: 'We order the work by value and risk, and say plainly what can wait.' },
      { title: 'Design and prove it', text: 'A small working piece tests the riskiest idea before you commit to the whole.' },
      { title: 'Build and hand over', text: 'We help carry it out, and your team knows how to run it afterwards.' },
    ],
    questions: [
      { question: 'Should we modernize an old system or replace it?', answer: 'Modernize it step by step when it still fits the business and its problems are technical. Replace it when the business itself has changed. A full rewrite in one go is the riskiest choice, because nothing works until everything does.' },
      { question: 'Do you recommend particular vendors?', answer: 'We recommend what fits your needs, your team and your budget. We work with AWS, Azure and Google Cloud, and with both open source and commercial software. When one of our own products is an option, we tell you that it is ours.' },
      { question: 'Can you work with the IT team we have?', answer: 'Yes, and it is the best way. Your team knows why things are the way they are, and it will run the result.' },
    ],
    article: 'schema-first-app-development',
  },
  'consulting/software-engineering': {
    steps: [
      { title: 'Read the code', text: 'We look at the structure, the tests and how a change reaches production.' },
      { title: 'Report plainly', text: 'What is good, what is risky, and what we would do first, with examples from your own code.' },
      { title: 'Improve while you ship', text: 'Changes go in beside your normal work, in small pieces that can be undone.' },
      { title: 'Make it last', text: 'Tests and automated releases keep the improvements in place after we leave.' },
    ],
    questions: [
      { question: 'What do we get from a code review?', answer: 'A short report your developers and your managers can both read: the main risks, examples from the code, and a list of improvements in the order we would make them.' },
      { question: 'Do we need microservices?', answer: 'Usually not at first. One well-structured application is easier to build, test and operate. Split off a part when it has to scale, change or fail separately from the rest.' },
      { question: 'How much should be tested automatically?', answer: 'Everything whose failure would cost you money or trust, and everything that broke before. A few reliable tests of the most important tasks are worth more than thousands nobody believes.' },
    ],
    article: 'schema-first-app-development',
  },
  'consulting/cloud': {
    steps: [
      { title: 'List the workloads', text: 'What runs today, what it depends on, and what each hour without it would cost.' },
      { title: 'Decide for each one', text: 'Move it as it is, change it, replace it, or leave it where it is.' },
      { title: 'Move in order', text: 'Something small and harmless goes first. Every move has a test and a way back.' },
      { title: 'Watch the bill', text: 'Budgets, alerts and regular reviews from the first month, not after the first surprise.' },
    ],
    questions: [
      { question: 'Should we choose AWS, Azure or Google Cloud?', answer: 'All three run ordinary business applications well. The skills your team has, the software you already license and the contracts you already have usually decide it. Azure is often the short way for companies built on Microsoft software.' },
      { question: 'Does moving to the cloud save money?', answer: 'Not by itself. Moving a server unchanged can cost more than keeping it. Savings come from turning off what nobody uses, choosing the right sizes and using managed services instead of operating everything yourself.' },
      { question: 'Do we have to move everything?', answer: 'No. Some systems stay in your own data center for good reasons, such as old hardware, licenses or legal requirements. We help you connect the two sides safely.' },
    ],
    article: 'one-database-for-sql-documents-and-vectors',
  },
  'consulting/artificial-intelligence': {
    steps: [
      { title: 'Pick one task', text: 'Something people do often, that takes long, and whose result can be checked.' },
      { title: 'Try it on your data', text: 'A small trial with real examples shows how often the answer is right.' },
      { title: 'Put a person where it matters', text: 'Where a mistake is expensive, somebody approves the result before it is used.' },
      { title: 'Build it in and watch it', text: 'It becomes part of your application, with measurements that show when quality drops.' },
    ],
    questions: [
      { question: 'Where should a company start with AI?', answer: 'With a task that is frequent, takes time and can be checked: sorting incoming requests, finding answers in your own documents, drafting texts that a person approves. Avoid starting with decisions about people or money.' },
      { question: 'What is retrieval-augmented generation (RAG)?', answer: 'The system first searches your own documents for the passages that fit a question, then lets the AI model answer from them. Answers rest on your content and can name their source, and the model does not have to be trained again when a document changes.' },
      { question: 'Is our data safe when we use AI?', answer: 'That depends on the provider, the contract and the setup. Before a trial we settle which data may be used, where it is processed, how long it is kept and whether anybody may train models with it.' },
    ],
    article: 'make-a-website-ai-assistants-can-read',
  },
  'consulting/data-engineering': {
    steps: [
      { title: 'Start from the question', text: 'Which decisions need which figures, and how fresh those have to be.' },
      { title: 'Follow the data back', text: 'Where each figure is created, who changes it, and where two systems disagree.' },
      { title: 'Build the pipeline', text: 'Data is collected, checked and delivered automatically, and somebody is told when it stops.' },
      { title: 'Document it', text: 'Every figure has a definition and an owner, so meetings are about the business again.' },
    ],
    questions: [
      { question: 'What is the difference between ETL and ELT?', answer: 'With ETL, data is cleaned and reshaped before it is loaded into the warehouse. With ELT, it is loaded first and reshaped there. ELT suits modern cloud warehouses. ETL still fits when private data must be removed before it is stored.' },
      { question: 'Do we need a data warehouse?', answer: 'You do when reports combine several systems, when they slow down the applications people work with, or when two reports give different answers to the same question. For one system and a few reports, a well-kept database is enough.' },
      { question: 'Why do our reports disagree?', answer: 'Usually because each defines a word such as “customer” or “revenue” a little differently, or reads the data at another time. Agreeing on definitions often repairs more than new software does.' },
    ],
    article: 'one-database-for-sql-documents-and-vectors',
  },
  'consulting/database': {
    steps: [
      { title: 'Measure first', text: 'Slow queries, growth, backups, and whether anybody has tried to restore one.' },
      { title: 'Model the data', text: 'Tables or documents that match how your business really works.' },
      { title: 'Change it safely', text: 'We rehearse each change on a copy, and there is a way back.' },
      { title: 'Prove the result', text: 'Counts and checks show that every record arrived, and measurements show what became faster.' },
    ],
    questions: [
      { question: 'Should we use SQL Server, PostgreSQL or MongoDB?', answer: 'PostgreSQL is a strong default for new applications. SQL Server fits companies that already use and license Microsoft software. MongoDB fits documents whose shape varies a lot. What your team knows well counts more than small differences in features.' },
      { question: 'Why is our database slow?', answer: 'Most often because of a missing index, a query that reads far more than it shows, or an application that asks the same question hundreds of times. Look for those before you buy a larger server.' },
      { question: 'Can we move a database without downtime?', answer: 'Often with only minutes of it. The new database is filled and kept in step while the old one is in use, and the switch happens at a quiet time. How close you get to zero depends on the systems involved.' },
    ],
    article: 'geeth-db-benchmarks',
  },
  'consulting/integration': {
    steps: [
      { title: 'Draw the map', text: 'Which systems exchange what, how often, and where people copy data by hand.' },
      { title: 'Name the source', text: 'For each kind of data, one system is right and the others follow it.' },
      { title: 'Connect step by step', text: 'One connection at a time, with a plan for the moment when the other side does not answer.' },
      { title: 'Watch it', text: 'You notice a failed exchange before a customer does.' },
    ],
    questions: [
      { question: 'Do we need middleware, or can systems talk directly?', answer: 'Two or three systems can talk directly through their APIs. When many systems exchange data with one another, a layer between them keeps the number of connections, and the work of maintaining them, under control.' },
      { question: 'What if an old system has no API?', answer: 'There is usually a way: reading its database, exchanging files on a schedule, or a small service in front of it. We choose the one that a future update of the old system is least likely to break.' },
      { question: 'What is single sign-on (SSO)?', answer: 'People sign in once and then use all of their applications. It means fewer passwords, and one place to remove access when somebody leaves the company.' },
    ],
    article: 'single-sign-on-and-passkeys-explained',
  },
  'consulting/business-analysis': {
    steps: [
      { title: 'Listen', text: 'We talk with the people who do the work, not only with those who manage it.' },
      { title: 'Draw the process', text: 'How it runs today, with the exceptions and the waiting that no manual mentions.' },
      { title: 'Agree on the change', text: 'Requirements everybody can read, each with a reason and a way to test it.' },
      { title: 'Stay until it works', text: 'We answer questions while it is built, and help your users test the result.' },
    ],
    questions: [
      { question: 'What does a business analyst do?', answer: 'A business analyst finds out what an organization really needs, writes it down so that both business and technical people understand it, and checks that the result does what was asked for.' },
      { question: 'What makes a requirement good?', answer: 'It says who needs what, and why, and it can be tested. “The system must be fast” cannot be tested. “A clerk finds a customer in under two seconds” can.' },
      { question: 'Do agile teams still need business analysis?', answer: 'Yes. The work is spread over the whole project instead of being finished at the start, but somebody still has to understand the process, settle contradictions and write user stories that can be tested.' },
    ],
    article: 'schema-first-app-development',
  },
  'consulting/ui-ux': {
    steps: [
      { title: 'Watch people work', text: 'A few conversations with real users show more than a long list of features.' },
      { title: 'Sketch and test', text: 'Simple prototypes are tried out while changing them still costs an hour, not a month.' },
      { title: 'Design the interface', text: 'Screens for small and large devices, readable for everybody, built from parts that repeat.' },
      { title: 'Work with developers', text: 'Developers get measurements, states and texts, and we look at the result together.' },
    ],
    questions: [
      { question: 'How many people do we need for a usability test?', answer: 'About five people of one kind are enough to find most of the serious problems. Three rounds with five people teach you more than one round with fifteen, because you can repair things in between.' },
      { question: 'What is a design system?', answer: 'A shared set of colors, type, components and rules that all of your applications use. New screens are finished sooner and look like they belong together.' },
      { question: 'Why does accessibility matter?', answer: 'Because people with poor eyesight, a broken arm or a slow phone are customers too. In many cases it is also a legal requirement, and clear, accessible pages are easier for everybody, and for search engines.' },
    ],
    article: 'one-theme-library-for-every-app',
  },
  'consulting/business': {
    steps: [
      { title: 'Understand the goal', text: 'What should be better a year from now, and how you would notice.' },
      { title: 'Look at the work', text: 'We follow real cases through your organization and see where they wait.' },
      { title: 'Choose a few changes', text: 'Three that get done are worth more than thirty in a report.' },
      { title: 'Put them into practice', text: 'With names and dates, and with the systems and people the change needs.' },
    ],
    questions: [
      { question: 'What is digital transformation, in plain words?', answer: 'Changing how work gets done with the help of software, not just putting a form on a screen. If the process stays the same and only the paper disappears, most of the benefit is lost.' },
      { question: 'How do we choose a new system or vendor?', answer: 'Write down the ten tasks the system must do well, let each vendor show exactly those with your own examples, talk with a customer of similar size, and ask what leaving would cost.' },
      { question: 'What will you need from us?', answer: 'One person with the authority to decide, access to the people who do the work, and honest numbers. The rest is our job.' },
    ],
  },
  'consulting/management': {
    steps: [
      { title: 'Agree on the goals', text: 'Few enough to remember, and clear enough that two people understand the same thing.' },
      { title: 'Give each an owner', text: 'One name, one date and one measure for every goal.' },
      { title: 'Organize for it', text: 'Teams, meetings and responsibilities follow the plan, not the other way around.' },
      { title: 'Review and correct', text: 'A short, regular look at what is late and why, without looking for somebody to blame.' },
    ],
    questions: [
      { question: 'What is the difference between business and management consulting?', answer: 'Business consulting looks at how the work itself gets done. Management consulting looks at how the organization is led: goals, structure, responsibilities and larger changes. Many projects need some of both.' },
      { question: 'Why do so many changes fail?', answer: 'Often because the people affected hear about them last. Explain the reason early, involve those who do the work, change one thing at a time, and make the first result visible.' },
      { question: 'Can you run a program for us?', answer: 'Yes. We provide program and project management, coordinate the teams involved, and report progress and risks to you.' },
    ],
  },
  'consulting/human-resources': {
    steps: [
      { title: 'Follow a candidate', text: 'We go through your hiring the way an applicant does, and note where good people give up.' },
      { title: 'Repair the basics', text: 'Clear job descriptions, the same questions for every candidate, and quick answers.' },
      { title: 'Prepare the first weeks', text: 'A plan for the first day, week and month, with a person to ask.' },
      { title: 'Train and measure', text: 'Interviewers practice, and a few figures show what improved.' },
    ],
    questions: [
      { question: 'Why should every candidate get the same questions?', answer: 'Because then you compare answers instead of impressions. Structured interviews are fairer to candidates, and they predict later performance better than a free conversation does.' },
      { question: 'What belongs in a good job description?', answer: 'What the person will achieve, what they will do on a normal day, the few skills that are truly required, where and when they work, and what they will be paid. Long lists of wishes keep good people from applying.' },
      { question: 'Do you give legal advice?', answer: 'No. For questions of employment law, we work alongside your attorney.' },
    ],
    article: HIRING_ARTICLE,
  },
  'technology/software-development': {
    steps: [
      { title: 'Write down the result', text: 'Who will use it, for what, and which part would help them soonest.' },
      { title: 'Build the first piece', text: 'A small part that really works, in the hands of real users early.' },
      { title: 'Grow in short rounds', text: 'You see the software regularly and decide what comes next.' },
      { title: 'Release and support', text: 'Tested, documented and monitored, with somebody to call when it matters.' },
    ],
    questions: [
      { question: 'How much does custom software cost?', answer: 'It depends on what it has to do, which systems it connects with, and how many people use it. The most reliable way to find out is to build the smallest useful part first: it costs little, and the rest can be estimated from experience instead of guesses.' },
      { question: 'Should we build software or buy it?', answer: 'Buy it for what every company does, such as payroll, email and accounting. Build it for what makes your company different, or where every product you can buy would force you to work in a worse way.' },
      { question: 'Do we need a mobile app, or is a website enough?', answer: 'A good website is enough for most business applications, and it works on every device. An app is worth it when people use it daily, need it without a connection, or need functions of the phone that a website cannot reach.' },
      { question: 'Who owns the code?', answer: 'Settle that in the contract before work begins, with us or with anybody else. The contract should also cover open source parts, access to the source code and what happens at the end.' },
    ],
    article: 'schema-first-app-development',
  },
};
