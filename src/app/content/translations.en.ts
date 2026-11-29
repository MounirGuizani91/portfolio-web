// Traductions anglaises du contenu, par slug.
// Un champ absent ici reste en français : un contenu ajouté depuis le back-office
// s'affiche donc tel quel sur /en en attendant sa traduction.

import { MissionResult } from './models';

export interface MissionEn {
  client?: string;
  sector?: string;
  role?: string;
  summary?: string;
  context?: string;
  actions?: string[];
  results?: MissionResult[];
}

export interface ProjectEn {
  title?: string;
  summary?: string;
  content?: string;
}

export interface ArticleEn {
  title?: string;
  excerpt?: string;
  html?: string;
}

export const MISSIONS_EN: Record<string, MissionEn> = {
  'migration-full-aws': {
    client: 'Current engagement',
    sector: 'High-volume core business application',
    role: 'Software Engineer',
    summary:
      'Migrating and redesigning a critical, high-volume application to a full AWS serverless architecture to improve performance, scalability and reliability.',
    context:
      'Strategic migration and redesign of a core business application to a full AWS cloud-native serverless ecosystem. Scrum project, team of 5.',
    actions: [
      'High-throughput back-end services for high-volume computations with Java 25, Spring Boot and Spring Batch.',
      'Front-end features with Angular 20.',
      'Cloud-native serverless workflows with AWS Step Functions, AWS Lambda functions and custom Lambda Authorizers.',
      'Event-driven integrations with AWS EventBridge, SQS and SES, and containerised deployments on AWS ECS.',
      'Automated infrastructure provisioning with Terraform and Terragrunt.',
      'Database migration to AWS RDS Aurora.',
      'Redesign of the deployment pipelines for the development, staging and production environments on AWS.',
      'Agentic use of Claude AI across the whole lifecycle (code generation and review, tests, refactoring, documentation).',
      'Production releases and quality follow-up.',
    ],
    results: [
      { value: 'Full AWS', label: 'serverless target architecture' },
      { value: '5', label: 'people in the Scrum team' },
    ],
  },
  'societe-generale-refinancement': {
    sector: 'Treasury and bank refinancing',
    role: 'Senior full stack developer & Scrum Master',
    summary:
      "Redesign of the group's refinancing platform (Collateral Loan Steering System): receivables mobilisation and securitisation, under SAFe.",
    context:
      'Complete redesign of a legacy application for the mobilisation and securitisation of receivables, delivered incrementally to production (SAFe). The team of about ten people was split into two sub-teams; over the last two years I was both senior full stack developer and Scrum Master of my sub-team.',
    actions: [
      'Designed and implemented the dispatch and sequencing of large batches, with efficient communication between microservices, processing millions of records.',
      'REST web services and front-end features (Angular 17).',
      'Development and optimisation of SQL queries.',
      'Migration to a new version of an AWS calculator based on Step Functions, adding new Lambda functions.',
      'Set up a complete pre-production environment: Jenkins CI/CD, Docker, Kubernetes, Vault, Config Server, database and AWS.',
      'Prepared, transformed and delivered data to feed the BI data warehouse.',
      'Unit and functional tests in Behavior Driven Development (BDD) with Gherkin, code review and refactoring.',
      'Facilitated the agile ceremonies (Daily, Backlog Refinement, Planning Poker, Sprint Review, Retrospective) and coached the team.',
    ],
    results: [
      { value: 'Millions', label: 'of records processed by the batches' },
      { value: '40 / 20 / 20 / 20', label: '% back-end / front-end / DevOps-BI / Scrum Master' },
    ],
  },
  'lcl-banque-digitale': {
    sector: 'Retail banking',
    role: 'Software Engineer',
    summary:
      'Enhancements to the LCL website (Personal, Business) and the "Mes Comptes – LCL" mobile app: six projects, including migrating user journeys to microservices.',
    context: "Six projects run in Scrum or Kanban, in teams of 2 to 5, around the bank's digital channels.",
    actions: [
      'Migrated the Transfers and Card Options journeys of the mobile app from a monolith to microservices (REST, GraphQL).',
      'Web services for the www.lcl.fr showcase site, with a MongoDB data access layer (Spring Data).',
      'PayLib for the LCL mobile app: REST web services and GraphQL queries.',
      'Payment Services Directive (PSD2): MongoDB data access, REST web services and refactoring.',
      'Integrated the user session into the new login screen and redesigned the online-sales signature journey (legacy code modernisation).',
      'Code review, unit and functional tests, documentation and production releases.',
    ],
    results: [{ value: '6', label: 'projects run in Scrum or Kanban' }],
  },
  'viamedis-tiers-payant': {
    sector: 'Supplementary health insurance',
    role: 'Software Engineer',
    summary:
      'Maintenance and enhancements of www.viamedis.fr, a third-party payment intermediary between healthcare professionals and insurers.',
    context:
      'Viamedis provides a generalised third-party payment service on behalf of supplementary health insurers. Kanban project, team of 3.',
    actions: [
      'Corrective and evolutive maintenance.',
      'Back-end and front-end development.',
      'SQL Server data access layer with Hibernate.',
      'Legacy code refactoring and code review.',
      'Unit and functional tests, production releases.',
    ],
  },
  'societe-generale-banque-de-detail': {
    sector: 'Retail banking',
    role: 'Software Engineer',
    summary: 'Web space for personal and business customers: management of beneficiaries and payment orders.',
    context:
      'Development and maintenance of a beneficiaries and payment orders management solution. Kanban project, team of 5.',
    actions: [
      'Back-end modules for the traceability of financial transactions.',
      'REST web services (JAX-RS).',
      'Conceptual data models and SQL queries.',
      'Corrective and evolutive maintenance, legacy code refactoring.',
      'Code review, unit and functional tests, production releases.',
    ],
  },
  'rsi-gestion-electronique-dossiers': {
    client: 'RSI – French self-employed social security scheme',
    sector: 'Social protection',
    role: 'Software Engineer',
    summary: 'Third-party maintenance of the electronic records management system for members and contributors.',
    context:
      "Electronic records management (EDM) solution for the scheme's members and contributors. Kanban project, team of 5.",
    actions: [
      'Back-end module development.',
      'Corrective and evolutive maintenance.',
      'Level 2 customer support.',
      'Code review, unit and functional tests, production releases.',
    ],
  },
};

export const PROJECTS_EN: Record<string, ProjectEn> = {
  'portfolio-serverless': {
    title: 'This portfolio: serverless on AWS for a few euros a month',
    summary:
      'Prerendered Angular on S3 and CloudFront, a Spring Boot API compiled to native on Lambda, DynamoDB, Terragrunt infrastructure and keyless GitHub Actions pipelines.',
    content:
      'Three repos, each with its own pipeline:\n' +
      '• portfolio-infra: Terraform and Terragrunt (dev and prod environments), per-repo IAM roles assumed via OIDC from GitHub Actions, nightly drift detection.\n' +
      '• portfolio-api: Java 21 and Spring Boot 3 compiled to native with GraalVM, running on AWS Lambda through Lambda Web Adapter, DynamoDB single-table design.\n' +
      '• portfolio-web: Angular prerendered into static pages, served by S3 and CloudFront.\n\n' +
      'Every deployment goes through dev, then a manual approval before prod, with an automatic Lambda rollback if the health check fails.',
  },
  'orange-customer-care': {
    title: 'Orange: customer care and IN network monitoring',
    summary:
      'Academic project (final-year internship, engineering degree): a solution built from scratch to make customer care autonomous on top-up issues.',
    content:
      'Subscribers with top-up issues called customer care, which often had to escalate them to engineering. This solution lets customer care technicians fix subscriber account issues directly, reducing the load on engineering. Project delivered on my own.\n\n' +
      '• Requirements gathering, functional specifications and UML design.\n' +
      '• Spring MVC back-end, MySQL data access with Hibernate.\n' +
      '• Front-end in HTML5, CSS3 and JavaScript.\n' +
      '• Roles and authentication with Spring Security, monitoring set-up.\n' +
      '• Unit and functional tests, documentation, production release.',
  },
  'ibm-odm-outil-migration': {
    title: 'IBM France: migration tool to Operational Decision Manager',
    summary:
      "Academic project (final-year internship, Master's degree): a tool built from scratch to automate, speed up and make reliable the migration from Eclipse to IBM ODM.",
    content:
      'IBM Operational Decision Manager (ODM) automates and manages the business rules behind operational decisions. The original migration procedure was slow and inefficient: I designed and built a tool on my own to automate, optimise and fix it.\n\n' +
      '• Requirements gathering, functional specifications and UML design.\n' +
      '• Java 7 development, builds with Ant and Maven.\n' +
      '• Continuous integration and deployment with Bamboo.\n' +
      '• Unit and functional tests, functional and technical documentation, production release.',
  },
};

PROJECTS_EN['tweetalytics'] = {
  title: 'Tweetalytics: periodic analysis of the public Twitter stream, on AWS',
  summary:
    'Academic project (Polytech Nice Sophia): a cloud-native application that periodically analyses the public Twitter stream, designed from day one to run on AWS Elastic Beanstalk.',
  content:
    'An application designed cloud native from the start: it collects the public Twitter stream, produces analyses at regular intervals and runs on Amazon Elastic Beanstalk, which handles deployment, scaling and monitoring.\n\n' +
    '• Design of a cloud-native application, hosted on AWS through Elastic Beanstalk.\n' +
    '• Collection of the public Twitter stream and periodic analysis jobs.\n' +
    '• Java 7 development, build and packaging with Maven.\n' +
    '• A first step into the AWS cloud back in 2015, long before the serverless architecture of this portfolio.',
};

PROJECTS_EN['knn-content-addressable-network'] = {
  title: 'Distributed kNN over a Content Addressable Network (CAN)',
  summary:
    'Academic project (Polytech Nice Sophia): efficient k-nearest-neighbours computation over a structured peer-to-peer network, from the baseline implementation to the optimised algorithm and a benchmark on a computing grid.',
  content:
    'The k nearest neighbours (kNN) operation finds, for a given point, its k closest points in a set S. The kNN join is costly: for every point of a set R, all the points of S must be checked against a distance metric. To scale to large sets, the computation has to be distributed, on a cluster or in the cloud.\n\n' +
    'Structured overlays based on distributed hash tables (Chord, Pastry, Kademlia, Cassandra, Content Addressable Network) spread data across peers by hashing and guarantee fast retrieval. The goal: an efficient kNN implementation over CAN (October 2015 – February 2016).\n\n' +
    '• Step 1: a basic, non-optimised kNN over CAN, used as the baseline.\n' +
    '• Step 2: an optimised algorithm that makes the best use of the CAN zone structure.\n' +
    '• Step 3: a benchmark of the solution in a distributed setting, on a computing grid.\n' +
    '• Java 7 development, testing with JUnit.',
};

export const ARTICLES_EN: Record<string, ArticleEn> = {
  'github-actions-aws-oidc-sub': {
    title: 'GitHub Actions and AWS with OIDC: why my AssumeRole was denied',
    excerpt:
      'An IAM trust policy that looked perfect, a rejected pipeline, and a "sub" claim that no longer had the expected format. Diagnosis and fix.',
    html: `<p>To deploy this portfolio, my GitHub Actions pipelines connect to AWS <strong>without any stored key</strong>: each repo assumes an IAM role through OIDC. Yet when I set it all up, the very first deployment was denied.</p>
<h2>How it works</h2>
<p>GitHub issues a signed OIDC token to every job. AWS verifies it, then grants temporary credentials if the role's <strong>trust policy</strong> allows it. The key condition is on the <code>sub</code> claim, which identifies the repo and the job context:</p>
<pre><code class="language-hcl">condition {
  test     = "StringEquals"
  variable = "token.actions.githubusercontent.com:sub"
  values   = ["repo:MounirGuizani91/portfolio-infra:environment:dev"]
}
</code></pre>
<h2>The symptom</h2>
<pre><code>Could not assume role with OIDC: Not authorized to perform sts:AssumeRoleWithWebIdentity
</code></pre>
<p>The OIDC provider existed, the audience was right, and so were the repo name and the environment. Everything looked correct.</p>
<h2>The diagnosis: look at the real token</h2>
<p>Rather than guessing, I added a temporary workflow that requests a token and prints its claims (never the token itself):</p>
<pre><code class="language-yaml">permissions:
  id-token: write
steps:
  - uses: actions/github-script@v7
    with:
      script: |
        const t = await core.getIDToken('sts.amazonaws.com');
        const p = JSON.parse(Buffer.from(t.split('.')[1], 'base64url').toString());
        core.info(JSON.stringify({ sub: p.sub, aud: p.aud }, null, 2));
</code></pre>
<p>Result:</p>
<pre><code>repo:MounirGuizani91@198454566/portfolio-infra@1475569133:environment:dev
</code></pre>
<p>The <code>sub</code> claim contained the <strong>immutable numeric IDs</strong> of the account and the repo. My <code>StringEquals</code> condition expected the old format, without them, so AWS was right to refuse.</p>
<h2>The fix</h2>
<p>In the Terraform bootstrap, the allowed contexts are generated for each repo, in the new format (and the old one, for compatibility):</p>
<pre><code class="language-hcl">values = flatten([
  for prefix in [
    "repo:\${var.github_owner}@\${var.github_owner_id}/\${repo}@\${repo_id}",
    "repo:\${var.github_owner}/\${repo}",
  ] : [for ctx in contexts : "\${prefix}:\${ctx}"]
])
</code></pre>
<p>One <code>terraform apply</code> later, the pipeline went through.</p>
<h2>Takeaways</h2>
<ul>
<li><strong>Diagnose with real data</strong>: printing the token claims takes five minutes and saves hours of guesswork.</li>
<li><strong>Keep conditions strict</strong>: <code>StringEquals</code> with the exact list of contexts (<code>main</code> branch, <code>dev</code> and <code>prod</code> environments) rather than a <code>repo:*</code> wildcard.</li>
<li><strong>The new format is safer</strong>: a repo deleted and recreated under the same name gets a different ID, so it cannot assume the role.</li>
</ul>
`,
  },
};
