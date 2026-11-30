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
  "migration-full-aws": {
    "client": "Current engagement · AWS migration",
    "sector": "High-volume core business application",
    "role": "Senior Java & AWS Consultant",
    "summary": "Moving a critical application off on-premises infrastructure costing €20,000 a month and rebuilding it serverless on AWS: faster, more scalable, more reliable, with cost under control.",
    "context": "The application, core to the business and handling high volumes, ran on costly on-premises infrastructure (about €20,000 a month) that was hard to evolve. The challenge: migrate it to a full AWS ecosystem without service interruption, redesigning the architecture rather than simply moving servers. Scrum team of 5, FinOps work in progress.",
    "actions": [
      "Designed high-throughput back-end services for high-volume computations, in Java 25 with Spring Boot and Spring Batch.",
      "Replaced monolithic processing with orchestrated serverless workflows (Step Functions, Lambda), with custom Lambda Authorizers securing the APIs.",
      "Decoupled components through events (EventBridge, SQS, SES) and containerised long-running jobs on ECS.",
      "Described the whole infrastructure as code with Terraform and Terragrunt: reproducible environments, zero manual configuration.",
      "Migrated the database to AWS RDS Aurora.",
      "Redesigned the deployment pipelines for the development, staging and production environments.",
      "Contributing to FinOps work: right-sizing, managed services and pay-per-use rather than fixed capacity.",
      "Brought agentic Claude AI into the whole lifecycle (code generation and review, tests, refactoring, documentation), with tests as the safety net.",
      "Released deliverables to production and monitored their quality."
    ],
    "results": [
      {
        "value": "€20k / month",
        "label": "of on-premises infrastructure to decommission"
      },
      {
        "value": "Serverless",
        "label": "target architecture: Lambda, Step Functions, ECS, Aurora"
      },
      {
        "value": "FinOps",
        "label": "AWS cost management in progress"
      },
      {
        "value": "100% IaC",
        "label": "infrastructure described in Terraform and Terragrunt"
      }
    ]
  },
  "societe-generale-refinancement": {
    "sector": "Treasury and bank refinancing",
    "role": "Senior full stack Consultant & Scrum Master",
    "summary": "Redesign of the group's refinancing platform: about 4 million receivables processed on average every day, under SAFe, in a dual role of senior developer and Scrum Master.",
    "context": "A legacy application critical to the group's treasury, dedicated to the mobilisation and securitisation of receivables, had to be fully redesigned without interrupting production: about 4 million receivables to process on average every day, complex business rules and a scaled SAFe framework. A team of about ten in two sub-teams; over the last two years I was both senior full stack developer and Scrum Master of my sub-team.",
    "actions": [
      "Designed the dispatch and sequencing of large batches, with efficient communication between microservices, to absorb about 4 million receivables a day.",
      "Optimised SQL queries for mass processing (PostgreSQL, Oracle).",
      "Built REST web services and front-end features in Angular 17.",
      "Migrated an AWS calculator to a new Step Functions-based version, adding new Lambda functions.",
      "Set up a complete pre-production environment: Jenkins CI/CD, Docker, Kubernetes, Vault, Config Server, database and AWS.",
      "Prepared, transformed and delivered the data feeding the BI data warehouse.",
      "Wrote acceptance tests in BDD with Gherkin, on top of unit tests, code review and continuous refactoring.",
      "Facilitated the agile ceremonies (Daily, Backlog Refinement, Planning Poker, Sprint Review, Retrospective) and helped the team grow its skills."
    ],
    "results": [
      {
        "value": "≈ 4M",
        "label": "receivables processed on average every day"
      },
      {
        "value": "Pre-prod",
        "label": "complete environment set up: Jenkins, Docker, Kubernetes, Vault"
      },
      {
        "value": "Dev + SM",
        "label": "senior developer and Scrum Master over the last 2 years"
      },
      {
        "value": "SAFe",
        "label": "a team of about ten, 2 sub-teams"
      }
    ]
  },
  "lcl-banque-digitale": {
    "sector": "Retail banking",
    "role": "Full stack Consultant · Java / Angular",
    "summary": "Evolving the digital channels of a bank with 6 million retail customers: the lcl.fr website and the \"Mes Comptes – LCL\" mobile app. Six projects delivered, including migrating key journeys to microservices and PSD2 compliance.",
    "context": "LCL's digital channels (Personal and Business website, \"Mes Comptes\" mobile app) serve a bank with about 6 million retail customers. Sensitive journeys, transfers, bank cards, online signature, had to be modernised while meeting regulatory and security requirements. Six projects run in Scrum or Kanban, in teams of 2 to 5.",
    "actions": [
      "Migrated the Transfers and Card Options journeys of the mobile app from a monolithic architecture to microservices (REST, GraphQL).",
      "Delivered PSD2 compliance (EU Payment Services Directive): MongoDB data access, REST web services and refactoring.",
      "Integrated PayLib into the mobile app: REST web services and GraphQL queries.",
      "Built the web services of the www.lcl.fr showcase site, with a MongoDB data access layer (Spring Data).",
      "Integrated the user session into the new login screen and redesigned the online-sales signature journey, modernising legacy code.",
      "Ensured the quality of every release: TDD, BDD, code review, documentation and production release."
    ],
    "results": [
      {
        "value": "6M",
        "label": "retail customers served by LCL's digital channels"
      },
      {
        "value": "6",
        "label": "projects delivered in Scrum or Kanban"
      },
      {
        "value": "PSD2",
        "label": "regulatory compliance for payment services"
      },
      {
        "value": "Microservices",
        "label": "Transfers and Card Options journeys migrated"
      }
    ]
  },
  "viamedis-tiers-payant": {
    "sector": "Supplementary health insurance",
    "role": "Full stack Software Consultant",
    "summary": "Making www.viamedis.fr, the third-party payment platform between healthcare professionals and supplementary health insurers, more reliable and evolving it, in a small team where each developer covers the whole chain.",
    "context": "Viamedis runs third-party payment on behalf of supplementary health insurers: a service where every error directly affects reimbursements. In a Kanban team of 3, the site had to evolve while cleaning up legacy code.",
    "actions": [
      "Built the site's enhancements end to end, from back-end to front-end.",
      "Designed the SQL Server data access layer with Hibernate.",
      "Refactored legacy code to make it more reliable and easier to evolve.",
      "Handled corrective and evolutive maintenance, with systematic code review.",
      "Secured every release with unit and functional tests before production."
    ],
    "results": [
      {
        "value": "Full stack",
        "label": "back-end, front-end and SQL Server data access"
      },
      {
        "value": "Legacy",
        "label": "code refactored and made more reliable"
      },
      {
        "value": "Health",
        "label": "third-party payment for supplementary health insurers"
      }
    ]
  },
  "societe-generale-banque-de-detail": {
    "sector": "Retail banking",
    "role": "Full stack Software Consultant",
    "summary": "Société Générale's web space for personal and business customers: management of beneficiaries and payment orders, with full traceability of every transaction required.",
    "context": "A solution at the heart of customer payments: management of beneficiaries and payment orders. Every financial transaction had to be traced end to end. Kanban project, team of 5.",
    "actions": [
      "Built the back-end modules tracing financial transactions.",
      "Exposed REST web services (JAX-RS) to the customer spaces.",
      "Designed the conceptual data models and wrote the related SQL queries.",
      "Modernised legacy code through refactoring, while handling corrective and evolutive maintenance.",
      "Secured releases: code review, unit and functional tests, production release."
    ],
    "results": [
      {
        "value": "Traceability",
        "label": "of financial transactions, end to end"
      },
      {
        "value": "REST",
        "label": "JAX-RS web services exposed to customer spaces"
      },
      {
        "value": "Payments",
        "label": "customer beneficiaries and payment orders"
      }
    ]
  },
  "rsi-gestion-electronique-dossiers": {
    "client": "RSI – French self-employed social security scheme",
    "sector": "Social protection",
    "role": "Java Software Consultant",
    "summary": "Third-party maintenance of the electronic records management system for RSI members and contributors: evolving a production system while providing level 2 support.",
    "context": "The electronic records management (EDM) system for the members and contributors of the self-employed social security scheme: a production system used daily, to be evolved without degrading the service. Kanban project, team of 5.",
    "actions": [
      "Built new back-end modules (Spring MVC, Spring Batch, JAX-RS).",
      "Handled corrective and evolutive maintenance of a production system.",
      "Provided level 2 customer support: incident analysis and resolution.",
      "Secured releases: code review, unit and functional tests, production release."
    ],
    "results": [
      {
        "value": "EDM",
        "label": "member and contributor records"
      },
      {
        "value": "L2",
        "label": "level 2 customer support"
      },
      {
        "value": "Prod",
        "label": "enhancements delivered on a production system"
      }
    ]
  }
};

export const PROJECTS_EN: Record<string, ProjectEn> = {
  "portfolio-serverless": {
    "title": "This portfolio: a serverless platform on AWS, industrialised end to end",
    "summary": "A personal project built like a real product: prerendered bilingual Angular site, Spring Boot API compiled to native on Lambda, DynamoDB, 100% Terraform and Terragrunt infrastructure, keyless GitHub Actions pipelines. Idle cost: close to zero.",
    "content": "The stakes\nShow my work the way I would for a client: a product in production, secure, observable and cheap to run, rather than just an online CV.\n\nThe solution\n• Front end: Angular 20 prerendered into static pages (SEO, speed), bilingual French/English, served by S3 and CloudFront.\n• API: Java 21 and Spring Boot 3 compiled to native with GraalVM, running on AWS Lambda: fast start-up, no servers to manage.\n• Data: DynamoDB single-table design, within the always-free tier.\n• Infrastructure: 100% Terraform and Terragrunt, dev and prod environments, nightly drift detection.\n• Delivery: three repos, three GitHub Actions pipelines, OIDC authentication to AWS (no stored key), manual approval before prod and automatic rollback.\n• An Angular back-office to publish missions, projects and articles.\n\nWhat it demonstrates\nThe ability to design, secure, industrialise and run a complete cloud platform on my own, with the same standards as on client missions."
  },
  "tweetalytics": {
    "title": "Tweetalytics: periodic analysis of the public Twitter stream, cloud native on AWS",
    "summary": "Academic project: a cloud-native application that collects the public Twitter stream and produces analyses at regular intervals, hosted on AWS Elastic Beanstalk. My first step on AWS, back in 2015.",
    "content": "The stakes\nTurn a continuous, massive data stream, the public Twitter stream, into usable information, without administering servers.\n\nThe solution\n• Continuous collection of the public stream through the Twitter API.\n• Periodic analysis jobs, developed in Java 7.\n• Hosting on AWS Elastic Beanstalk, which handles deployment, scaling and monitoring.\n• Build and packaging with Maven.\n\nWhat it demonstrates\nA cloud-native approach as early as 2015: designing the application for the cloud, delegating operations to a managed service, and processing streaming data. The starting point of my journey on AWS."
  },
  "knn-content-addressable-network": {
    "title": "Distributed kNN over a Content Addressable Network (CAN)",
    "summary": "Academic project: computing the k nearest neighbours efficiently over a structured peer-to-peer network, from the baseline implementation to the optimised algorithm, measured on a computing grid. The same principles as the vector search used in AI today.",
    "content": "The stakes\nThe k-nearest-neighbours (kNN) join is costly: for every point of a set R, all the points of S must be compared. At large volumes, the computation must be distributed, and how data is organised across machines is what drives performance. kNN is at the heart of recommendation, similarity search and, today, the vector search used in AI.\n\nThe solution (October 2015 – February 2016)\n• Step 1: a baseline kNN over a Content Addressable Network (CAN), a distributed hash table that splits the space into zones assigned to peers.\n• Step 2: an optimised algorithm that uses the CAN zone structure to visit only the relevant zones.\n• Step 3: a benchmark in a distributed setting, on a computing grid.\n• Java 7 development, testing with JUnit.\n\nWhat it demonstrates\nSolid foundations in algorithms and distributed systems: data distribution, routing, trade-offs between accuracy and cost. The same principles as the MongoDB sharding or DynamoDB partitions I use today."
  },
  "orange-customer-care": {
    "title": "Orange: making customer care autonomous on top-up incidents",
    "summary": "Final-year internship at Orange: a web application designed and delivered end to end on my own, letting customer care resolve subscribers' top-up incidents directly, with no escalation to engineering.",
    "content": "The stakes\nSubscribers with a top-up problem called customer care, which had to pass the incident on to engineering. The result: delays for subscribers and unnecessary workload for engineers.\n\nThe solution\n• Requirements gathering, functional specifications and UML design.\n• Spring MVC web application, MySQL data access with Hibernate, HTML5, CSS3 and JavaScript front end.\n• Roles and authentication with Spring Security, so each technician only accesses what concerns them.\n• Monitoring of the IN network.\n• Unit and functional tests, documentation, production release.\n\nWhat it demonstrates\nThe ability to start from a real business problem and deliver a complete production solution on my own, from requirements to go-live."
  },
  "ibm-odm-outil-migration": {
    "title": "IBM France: automating the migration to Operational Decision Manager",
    "summary": "Final-year internship at IBM France: a tool delivered to production that automates, speeds up and makes reliable the migration of business rules to IBM Operational Decision Manager.",
    "content": "The stakes\nIBM Operational Decision Manager (ODM) automates the business rules behind operational decisions. The existing migration procedure was manual, slow and error-prone: a brake on migration projects.\n\nThe solution\n• Requirements gathering, functional specifications and UML design.\n• A tool developed in Java 7 that analyses, converts and automatically fixes the rules before import into ODM.\n• Automated build with Ant and Maven, JUnit tests.\n• Continuous integration and deployment with Bamboo.\n• Functional and technical documentation, production release.\n\nWhat it demonstrates\nThe reflex to automate a repetitive, risky task, and to deliver an industrialised tool (build, tests, CI) in a large-enterprise environment."
  },
  "dj-mixer-node": {
    "title": "In-browser DJ mixer: Node.js, Express, AngularJS and MongoDB",
    "summary": "Personal project: a real-time web application to mix music directly in the browser, full JavaScript end to end, from the Node.js API to the AngularJS interface.",
    "content": "The stakes\nDeliver a smooth mixing experience in a plain browser, with no software to install: the sound must react instantly to the user's gestures.\n\nThe solution\n• A JavaScript stack end to end (MEAN): MongoDB, Express.js, AngularJS and Node.js.\n• An Express REST API on Node.js to manage tracks and mixing sessions.\n• An AngularJS interface: two decks, crossfader, volume and tempo controls.\n• Audio processing in the browser with the Web Audio API.\n• Libraries and sessions persisted in MongoDB.\n\nWhat it demonstrates\nCommand of a full JavaScript stack back in 2015, from server to interface, and attention to user experience in an interactive, real-time application."
  }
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

// Articles ajoutés le 29/11/2026
ARTICLES_EN['tdd-ecrire-le-test-en-premier'] = {
  title: "TDD: why writing the test before the code changes everything",
  excerpt: "Red, green, refactor: a few-minute loop that improves design, makes refactoring safe and documents the code. Compared with tests written afterwards.",
  html: `<p>Writing the test <strong>before</strong> the code feels counter-intuitive. After ten years of banking projects where a regression is expensive, it is nonetheless the practice that has saved me the most time. Here is why, without dogma.</p>
<h2>The principle in 30 seconds</h2>
<p>TDD (Test-Driven Development) is a short loop, repeated dozens of times a day:</p>
<ol>
<li><strong>Red</strong>: I write a small test describing the expected behaviour. It fails, since the code doesn't exist.</li>
<li><strong>Green</strong>: I write the minimum code to make it pass.</li>
<li><strong>Refactor</strong>: I clean up the code (and the test) while keeping everything green.</li>
</ol>
<p>Each loop takes a few minutes. The test is not an after-the-fact check: it is <strong>the specification</strong> the code must satisfy.</p>
<h2>A concrete example</h2>
<p>A simple business rule: an instant transfer costs €1, a standard transfer is free.</p>
<pre><code class="language-java">class FeeCalculatorTest {

    private final FeeCalculator calculator = new FeeCalculator();

    @Test
    void an_instant_transfer_costs_one_euro() {
        var transfer = Transfer.instant(new BigDecimal(&quot;500&quot;));
        assertEquals(new BigDecimal(&quot;1.00&quot;), calculator.feeFor(transfer));
    }

    @Test
    void a_standard_transfer_is_free() {
        var transfer = Transfer.standard(new BigDecimal(&quot;500&quot;));
        assertEquals(BigDecimal.ZERO, calculator.feeFor(transfer));
    }
}
</code></pre>
<p>Before writing a single line of production code, I already had to decide on the <strong>names</strong> (<code>Transfer</code>, <code>FeeCalculator</code>), the <strong>API</strong> (<code>feeFor</code>) and the <strong>cases</strong> to cover. That is where TDD works: it forces you to design from the point of view of the code's user.</p>
<h2>TDD, tests written afterwards, manual tests: the real difference</h2>
<table>
<thead>
<tr>
<th></th>
<th>Manual tests</th>
<th>Tests written afterwards</th>
<th>TDD</th>
</tr>
</thead>
<tbody>
<tr>
<td>When the bug is found</td>
<td>in acceptance, or even in prod</td>
<td>a few days later</td>
<td>within a minute</td>
</tr>
<tr>
<td>Effect on design</td>
<td>none</td>
<td>low: you test what exists</td>
<td>strong: code is born testable</td>
</tr>
<tr>
<td>Coverage</td>
<td>varies</td>
<td>gaps on the "obvious" cases</td>
<td>every behaviour has its test</td>
</tr>
<tr>
<td>Fear of change</td>
<td>high</td>
<td>medium</td>
<td>low: the safety net is there</td>
</tr>
<tr>
<td>Upfront cost</td>
<td>none</td>
<td>medium</td>
<td>higher in the first weeks</td>
</tr>
</tbody>
</table>
<p>The key point: tests written afterwards <strong>test the code as it is</strong>, design flaws included. TDD does the opposite: it <strong>shapes the code</strong> so that it is easy to test, and therefore decoupled.</p>
<h2>What I gain every day</h2>
<ul>
<li><strong>Immediate feedback.</strong> I know within seconds if my change breaks something, not three days later in acceptance.</li>
<li><strong>Fearless refactoring.</strong> On a legacy application, this safety net is what lets you modernise without breaking everything.</li>
<li><strong>Executable documentation.</strong> <code>an_instant_transfer_costs_one_euro</code> says what the code does, and stays true as long as the test passes.</li>
<li><strong>Small steps.</strong> You move forward in verified increments: less debugging, fewer big surprises.</li>
</ul>
<h2>Common objections</h2>
<p><strong>"It slows you down."</strong> At first, yes. But the time spent writing tests is won back on debugging, acceptance testing and production fixes. On a batch job handling millions of rows, a bug found in prod costs far more than ten tests.</p>
<p><strong>"I don't have time to test everything."</strong> TDD doesn't ask you to test everything: it asks you to test <strong>what you write</strong>, when you write it.</p>
<p><strong>"It doesn't work for everything."</strong> True. For a throwaway prototype or a UI exploration, I don't do TDD. For a business rule, a calculation or a data transformation: always.</p>
<h2>TDD and BDD: complementary</h2>
<p>TDD works at the <strong>code</strong> level (a class, a function). BDD works at the <strong>business behaviour</strong> level, in a language the business understands. In practice I use both: a BDD scenario describes the need, then TDD cycles build the code that satisfies it.</p>
<h2>To start tomorrow</h2>
<ol>
<li>Pick a simple business rule in your next task.</li>
<li>Write a single failing test, with a name that reads like a sentence.</li>
<li>Make it pass with the simplest possible code, then clean up.</li>
<li>Start again with the next case.</li>
</ol>
<p>TDD isn't decreed, it's practised. After two weeks, going back becomes hard.</p>
`,
};

ARTICLES_EN['bdd-gherkin-cucumber'] = {
  title: "BDD with Gherkin and Cucumber: specifications that run",
  excerpt: "Getting business, developers and testers to agree through concrete examples, written in Gherkin and run by Cucumber. Lessons from a SAFe project.",
  html: `<p>How many bugs come from wrong code? And how many from a <strong>misunderstood requirement</strong>? On Société Générale's refinancing platform, we wrote our acceptance tests in Gherkin. Here is what BDD brings, and how to use it without falling into its traps.</p>
<h2>BDD is a conversation first</h2>
<p>Behavior-Driven Development (BDD) starts from a simple observation: business people, developers and testers don't use the same words. BDD brings them together (the "Three Amigos": business, dev, test) to describe the expected behaviour <strong>with concrete examples</strong>, before writing the code.</p>
<p>These examples are written in a format everyone can read: <strong>Gherkin</strong>. Then a tool, <strong>Cucumber</strong>, runs them as automated tests.</p>
<h2>Gherkin: specifications everyone reads</h2>
<p>A simplified example, inspired by a receivables eligibility rule:</p>
<pre><code class="language-gherkin">Feature: Eligibility of a receivable for mobilisation

  Scenario: A long-term receivable is eligible
    Given a receivable of 250000 euros
    And a maturity in 400 days
    When the system checks its eligibility
    Then the receivable is eligible

  Scenario: A receivable close to maturity is not eligible
    Given a receivable of 250000 euros
    And a maturity in 15 days
    When the system checks its eligibility
    Then the receivable is rejected with the reason &quot;maturity too close&quot;
</code></pre>
<p>Three keywords structure everything:</p>
<ul>
<li><strong>Given</strong>: the starting context.</li>
<li><strong>When</strong>: the action.</li>
<li><strong>Then</strong>: the expected, observable outcome.</li>
</ul>
<p>A business expert can read this file, correct it, and add the edge case nobody had seen. That is exactly the point.</p>
<h2>Cucumber: linking sentences to code</h2>
<p>Each sentence is linked to Java code by a <strong>step definition</strong>:</p>
<pre><code class="language-java">public class EligibilitySteps {

    private final EligibilityService service = new EligibilityService();
    private BigDecimal amount;
    private LocalDate maturity;
    private Decision decision;

    @Given(&quot;a receivable of {int} euros&quot;)
    public void a_receivable(int euros) {
        amount = BigDecimal.valueOf(euros);
    }

    @Given(&quot;a maturity in {int} days&quot;)
    public void a_maturity(int days) {
        maturity = LocalDate.now().plusDays(days);
    }

    @When(&quot;the system checks its eligibility&quot;)
    public void check() {
        decision = service.check(new Receivable(amount, maturity));
    }

    @Then(&quot;the receivable is eligible&quot;)
    public void eligible() {
        assertTrue(decision.eligible());
    }

    @Then(&quot;the receivable is rejected with the reason {string}&quot;)
    public void rejected(String reason) {
        assertFalse(decision.eligible());
        assertEquals(reason, decision.reason());
    }
}
</code></pre>
<p>The result: the specification <strong>is</strong> the test. If the rule changes, the scenario changes, and the code has to follow. You get <strong>living documentation</strong>, always up to date, because it fails as soon as it lies.</p>
<h2>BDD and TDD: two complementary levels</h2>
<table>
<thead>
<tr>
<th></th>
<th>TDD</th>
<th>BDD</th>
</tr>
</thead>
<tbody>
<tr>
<td>Question asked</td>
<td>"Is the code doing things right?"</td>
<td>"Are we doing the right thing?"</td>
</tr>
<tr>
<td>Level</td>
<td>class, function</td>
<td>feature, business journey</td>
</tr>
<tr>
<td>Readers</td>
<td>developers</td>
<td>business, testers, developers</td>
</tr>
<tr>
<td>Tools</td>
<td>JUnit, Mockito</td>
<td>Gherkin, Cucumber</td>
</tr>
</tbody>
</table>
<p>I combine them <strong>outside-in</strong>: a failing Gherkin scenario describes the need, then TDD cycles build the code until the scenario passes.</p>
<h2>Traps I learned to avoid</h2>
<ul>
<li><strong>Overly technical scenarios.</strong> "When I click the #submit button" describes the UI, not the behaviour. Write what the user does, not how.</li>
<li><strong>Too many scenarios.</strong> BDD covers business rules and their edge cases, not every combination: unit tests handle that.</li>
<li><strong>Steps coupled to the UI.</strong> Prefer testing at the service or API level: faster, more stable.</li>
<li><strong>Writing alone.</strong> A Gherkin file written by a developer without the business is just a more verbose test. The value is in the conversation.</li>
</ul>
<h2>What it changes on a project</h2>
<p>On a high-volume SAFe project, the Gherkin scenarios acted as a <strong>contract</strong> between the business and the team. Ambiguities surfaced in workshops, before development, not in acceptance testing. Every mobilisation rule had its executable examples: when in doubt about a behaviour, we read the scenario rather than the code.</p>
<p>BDD doesn't replace other tests. It ensures we build <strong>the right thing</strong>, and that everyone shares the same definition of it.</p>
`,
};

ARTICLES_EN['dynamodb-sql-mongodb'] = {
  title: "DynamoDB, SQL or MongoDB: field notes and comparison",
  excerpt: "Three ways of modelling: the data, the documents, or the access patterns. What I learned with Oracle and PostgreSQL in banking, MongoDB at LCL and DynamoDB for this portfolio.",
  html: `<p>I've used relational databases (Oracle, PostgreSQL, SQL Server) on banking applications, MongoDB at LCL, and DynamoDB for this portfolio. Three worlds, three ways of thinking. Here is my pragmatic take.</p>
<h2>The fundamental difference: what do you model?</h2>
<ul>
<li><strong>SQL</strong>: you model <strong>the data</strong>, normalised into related tables. Queries come later, and you can write new ones at any time thanks to joins.</li>
<li><strong>MongoDB</strong>: you model <strong>documents</strong> close to the application's objects. Queries stay rich (filters, secondary indexes, aggregations).</li>
<li><strong>DynamoDB</strong>: you model <strong>the access patterns</strong>. You first list the questions the application will ask, then build the keys to answer each in a single read.</li>
</ul>
<p>That last sentence changes everything. With DynamoDB, a question you didn't plan for can cost a redesign of the keys.</p>
<h2>Field notes: DynamoDB for this portfolio</h2>
<p>The site has few access patterns, all known: list missions, read a mission, list content for a technology, list contact messages by status. I chose <strong>single-table design</strong>:</p>
<table>
<thead>
<tr>
<th>Access</th>
<th>Key used</th>
</tr>
</thead>
<tbody>
<tr>
<td>Read a mission</td>
<td><code>PK = MISSION#&lt;slug&gt;</code>, <code>SK = META</code></td>
</tr>
<tr>
<td>List missions</td>
<td>secondary index <code>GSI1PK = MISSION</code></td>
</tr>
<tr>
<td>Content for a technology</td>
<td><code>PK = TAG#&lt;tech&gt;</code></td>
</tr>
<tr>
<td>Messages by status (new, read…)</td>
<td>secondary index <code>GSI1PK = MESSAGE#NEW</code></td>
</tr>
<tr>
<td>Contact form anti-spam quota</td>
<td><code>PK = QUOTA#&lt;day&gt;</code>, with automatic expiry (TTL)</td>
</tr>
</tbody>
</table>
<p>The result: every page is served by <strong>a single query</strong>, with stable latency, in provisioned mode within AWS's always-free tier. For a site like this one, it's unbeatable: no database server, no connections to manage from Lambda, and zero cost.</p>
<p>The trade-off: if tomorrow I want "missions longer than two years, sorted by industry", I'll need a new index or filtering in the application.</p>
<h2>Field notes: MongoDB at LCL</h2>
<p>For the services behind the showcase site and the mobile app, MongoDB with Spring Data offered exactly what was needed: documents that look like the Java objects, a schema that evolves without heavy migrations, and flexible queries. For content and journey data whose shape changes often, it's very productive.</p>
<p>The watch-out is <strong>modelling</strong>: embed or reference, keep document size under control, and create the right indexes to avoid full collection scans.</p>
<h2>Field notes: SQL in banking</h2>
<p>In treasury and refinancing, relational is king: <strong>ACID transactions</strong>, integrity constraints, complex joins and, above all, ad hoc queries for the business, BI and controls. When data is highly related and the questions change often, nothing beats SQL. The challenge shifts to optimisation: indexes, execution plans, batch queries over millions of rows.</p>
<h2>The comparison</h2>
<table>
<thead>
<tr>
<th></th>
<th>SQL (PostgreSQL, Oracle, Aurora)</th>
<th>MongoDB</th>
<th>DynamoDB</th>
</tr>
</thead>
<tbody>
<tr>
<td>Model</td>
<td>tables and relations</td>
<td>JSON documents</td>
<td>key-value / documents</td>
</tr>
<tr>
<td>Queries</td>
<td>free-form, joins</td>
<td>rich, aggregations</td>
<td>by key and index, planned upfront</td>
</tr>
<tr>
<td>Transactions</td>
<td>full ACID</td>
<td>multi-document possible</td>
<td>possible, limited in number of items</td>
</tr>
<tr>
<td>Schema changes</td>
<td>migrations</td>
<td>flexible</td>
<td>flexible, but keys are fixed</td>
</tr>
<tr>
<td>Scaling</td>
<td>vertical first, read replicas</td>
<td>sharding</td>
<td>automatic, virtually unlimited</td>
</tr>
<tr>
<td>Operations</td>
<td>server to size (or Aurora)</td>
<td>cluster (or Atlas)</td>
<td>none: fully managed</td>
</tr>
<tr>
<td>Idle cost</td>
<td>running instance</td>
<td>running cluster</td>
<td>zero on-demand, free at small provisioned capacity</td>
</tr>
</tbody>
</table>
<h2>How I choose</h2>
<ul>
<li><strong>Highly relational data, unpredictable queries, reporting</strong>: SQL, no hesitation.</li>
<li><strong>Rich objects whose shape evolves, varied queries</strong>: MongoDB.</li>
<li><strong>Known access patterns, unpredictable volume or traffic, serverless architecture</strong>: DynamoDB.</li>
</ul>
<p>There is no best database, only the one that fits the <strong>questions</strong> you'll ask. Write them down first; the answer often follows on its own.</p>
`,
};

ARTICLES_EN['mvp-spring-webflux-mongodb'] = {
  title: "A reactive MVP with Spring WebFlux and MongoDB",
  excerpt: "A complete API in four files: model, reactive repository, controller with an atomic increment and a Testcontainers integration test. And when reactive is really worth it.",
  html: `<p>An MVP has to ship fast without mortgaging the future. Spring WebFlux and MongoDB make an effective pair for an API that must handle many concurrent requests with few resources. Here is a complete MVP in four files, and the questions to ask before choosing reactive.</p>
<h2>Why WebFlux + MongoDB</h2>
<ul>
<li><strong>WebFlux</strong> handles requests in a non-blocking way, on a small number of threads (Netty). A thread never waits for a network response: it moves on to the next request.</li>
<li><strong>MongoDB</strong> has a native reactive driver: the database follows the same model end to end, with no blocked thread.</li>
<li><strong>Spring Data</strong> derives queries from method names: the MVP needs very little code.</li>
</ul>
<p>The example: an idea box where people submit and vote for ideas.</p>
<h2>1. The model</h2>
<pre><code class="language-java">@Document(&quot;ideas&quot;)
public record Idea(@Id String id, String title, int votes, Instant createdAt) {}

public record NewIdea(@NotBlank @Size(max = 120) String title) {}
</code></pre>
<p>A Java <code>record</code> is enough: immutable, readable, no boilerplate.</p>
<h2>2. The reactive repository</h2>
<pre><code class="language-java">public interface IdeaRepository extends ReactiveMongoRepository&lt;Idea, String&gt; {
    Flux&lt;Idea&gt; findByVotesGreaterThanOrderByVotesDesc(int votes);
}
</code></pre>
<p><code>Mono&lt;T&gt;</code> represents zero or one result, <code>Flux&lt;T&gt;</code> zero to N results, emitted as they come.</p>
<h2>3. The controller</h2>
<pre><code class="language-java">@RestController
@RequestMapping(&quot;/ideas&quot;)
class IdeaController {

    private final IdeaRepository repository;
    private final ReactiveMongoTemplate template;

    IdeaController(IdeaRepository repository, ReactiveMongoTemplate template) {
        this.repository = repository;
        this.template = template;
    }

    @GetMapping
    Flux&lt;Idea&gt; all() {
        return repository.findAll(Sort.by(Sort.Direction.DESC, &quot;votes&quot;));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    Mono&lt;Idea&gt; create(@Valid @RequestBody NewIdea body) {
        return repository.save(new Idea(null, body.title(), 0, Instant.now()));
    }

    @PostMapping(&quot;/{id}/vote&quot;)
    Mono&lt;Idea&gt; vote(@PathVariable String id) {
        // Atomic increment in the database: no concurrent read-modify-write
        return template.findAndModify(
                        Query.query(Criteria.where(&quot;id&quot;).is(id)),
                        new Update().inc(&quot;votes&quot;, 1),
                        FindAndModifyOptions.options().returnNew(true),
                        Idea.class)
                .switchIfEmpty(Mono.error(new ResponseStatusException(HttpStatus.NOT_FOUND)));
    }
}
</code></pre>
<p>The classic trap is the vote: reading the idea, adding 1, then saving loses votes when two requests arrive at the same time. MongoDB's <code>$inc</code> operator makes the increment <strong>atomic</strong>.</p>
<h2>4. An integration test against a real database</h2>
<pre><code class="language-java">@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@Testcontainers
class IdeaApiTest {

    @Container
    @ServiceConnection
    static MongoDBContainer mongo = new MongoDBContainer(&quot;mongo:7&quot;);

    @Autowired
    WebTestClient client;

    @Test
    void creates_then_lists_an_idea() {
        client.post().uri(&quot;/ideas&quot;).bodyValue(new NewIdea(&quot;Serverless portfolio&quot;))
                .exchange().expectStatus().isCreated();

        client.get().uri(&quot;/ideas&quot;).exchange()
                .expectStatus().isOk()
                .expectBodyList(Idea.class).hasSize(1);
    }
}
</code></pre>
<p>Testcontainers starts a real MongoDB in Docker and <code>@ServiceConnection</code> wires Spring to it automatically: no configuration, no database mocks.</p>
<h2>Reactive, yes, but when?</h2>
<table>
<thead>
<tr>
<th>Situation</th>
<th>My choice</th>
</tr>
</thead>
<tbody>
<tr>
<td>Many concurrent connections, slow network calls (third-party APIs, streaming)</td>
<td>WebFlux</td>
</tr>
<tr>
<td>Fully non-blocking chain available (reactive driver, reactive HTTP client)</td>
<td>WebFlux</td>
</tr>
<tr>
<td>Team new to Reactor, complex business logic</td>
<td>Spring MVC</td>
</tr>
<tr>
<td>Blocking JDBC access, classic SQL transactions</td>
<td>Spring MVC, possibly with Java 21 virtual threads</td>
</tr>
</tbody>
</table>
<p>Since Java 21, <strong>virtual threads</strong> deliver much of the concurrency gain with plain imperative code. Reactive keeps the edge for streaming, backpressure and composing asynchronous calls.</p>
<h2>Golden rules</h2>
<ol>
<li><strong>Never block</strong> in a reactive chain (no <code>block()</code>, no JDBC, no synchronous call).</li>
<li><strong>Stay reactive end to end</strong>: a single blocking link cancels the benefit.</li>
<li><strong>Test with <code>StepVerifier</code> and <code>WebTestClient</code></strong>, and a real database through Testcontainers.</li>
<li><strong>Index</strong> the filtered and sorted fields in MongoDB from the MVP onwards.</li>
</ol>
<p>In a day you get a tested, concurrent and resource-efficient API. The MVP can then grow without a rewrite.</p>
`,
};

ARTICLES_EN['ia-llm-rag-mcp-skills'] = {
  title: "LLM, RAG, MCP, agents, skills: the AI glossary made simple",
  excerpt: "The generative AI terms that really matter to a developer, from the context window to the Model Context Protocol, and what they change day to day.",
  html: `<p>LLM, RAG, MCP, agents, skills… The generative AI vocabulary moves faster than projects do. I use Claude in agentic mode on my current mission: here are the terms that really matter, explained simply, with what they change for a developer.</p>
<h2>The foundations</h2>
<p><strong>LLM (Large Language Model)</strong>: a model trained on huge volumes of text to predict the most likely continuation of a text. Claude, GPT and Gemini are LLMs. It doesn't "look up" an answer in a database: it <strong>generates</strong> it.</p>
<p><strong>Token</strong>: the unit of text the model works with (a word, part of a word, a symbol). Costs and limits are counted in tokens.</p>
<p><strong>Context window</strong>: the amount of text (in tokens) the model can take into account at once: the question, the history, the documents provided. Whatever isn't in it, the model doesn't see.</p>
<p><strong>Prompt</strong>: the instruction sent to the model. The <strong>system prompt</strong> sets the frame (role, rules, tone) before the user's messages.</p>
<p><strong>Hallucination</strong>: a plausible but wrong answer. It's the direct consequence of generation: the model produces likely text, not necessarily true text. Hence the value of giving it sources.</p>
<p><strong>Temperature</strong>: the creativity setting. Low for code or facts, higher for writing.</p>
<h2>Giving the model knowledge</h2>
<p><strong>Embedding</strong>: turning a text into a vector of numbers that captures its meaning. Two texts with similar meaning have close vectors.</p>
<p><strong>Vector database</strong>: a database that stores these vectors and finds the ones closest to a question (pgvector on PostgreSQL, OpenSearch, etc.).</p>
<p><strong>RAG (Retrieval-Augmented Generation)</strong>: the most useful technique in companies. Before answering, you <strong>retrieve</strong> the relevant passages from your own documents (via embeddings), then <strong>inject</strong> them into the prompt. The model answers from those sources, which can be cited.</p>
<table>
<thead>
<tr>
<th></th>
<th>RAG</th>
<th>Fine-tuning</th>
</tr>
</thead>
<tbody>
<tr>
<td>Principle</td>
<td>provide the documents at question time</td>
<td>retrain the model on your data</td>
</tr>
<tr>
<td>Updating knowledge</td>
<td>immediate: change the documents</td>
<td>new training run</td>
</tr>
<tr>
<td>Traceability</td>
<td>citable sources</td>
<td>none</td>
</tr>
<tr>
<td>Cost</td>
<td>low to moderate</td>
<td>high</td>
</tr>
<tr>
<td>Typical use</td>
<td>FAQ, documentation, knowledge base</td>
<td>style, format, very specific task</td>
</tr>
</tbody>
</table>
<p>In the vast majority of projects, you start with RAG.</p>
<h2>From answers to actions: agents</h2>
<p><strong>Tool use</strong>: the model doesn't just answer, it can ask to call a function you expose ("find a customer", "run the tests"). Your code executes it, returns the result, and the model carries on.</p>
<p><strong>Agent</strong>: an LLM that chains the steps itself: it plans, calls tools, observes the results, corrects course, until it reaches the goal. A coding agent reads the project, edits files, runs the tests and iterates.</p>
<p><strong>MCP (Model Context Protocol)</strong>: an open standard, launched by Anthropic, for connecting an AI application to tools and data. An <strong>MCP server</strong> exposes tools (actions), resources (data) and prompts; any compatible client can connect to it. It's the USB port of AI: you write the integration once (Jira, a database, AWS, a Git repo) and every agent can use it.</p>
<p><strong>Skills</strong>: packages of instructions and scripts that an agent loads <strong>only when the task needs them</strong>, for example "how to produce an Excel file" or "our code review conventions". A folder with a <code>SKILL.md</code> file describes when and how to use it. The benefit: the agent keeps a light context window and applies precise, repeatable know-how.</p>
<h2>What it changes for a developer</h2>
<p>On my AWS migration mission, agentic AI is used throughout the lifecycle: code generation and review, writing tests, refactoring, documentation. My takeaways:</p>
<ul>
<li><strong>AI speeds things up, it doesn't sign off.</strong> Tests, review and understanding the business remain the engineer's responsibility. TDD becomes even more valuable: it gives the agent an objective definition of success.</li>
<li><strong>Context drives quality.</strong> An agent with access to the right documents (RAG), the right tools (MCP) and the right conventions (skills) does far better work than an isolated prompt.</li>
<li><strong>Security is designed in from the start.</strong> What an agent can read, change or trigger must be limited, like any technical account.</li>
</ul>
<h2>The cheat sheet</h2>
<table>
<thead>
<tr>
<th>Term</th>
<th>In one sentence</th>
</tr>
</thead>
<tbody>
<tr>
<td>LLM</td>
<td>a model that generates text from a context</td>
</tr>
<tr>
<td>Token</td>
<td>the unit of text used as a measure</td>
</tr>
<tr>
<td>Context window</td>
<td>everything the model sees at once</td>
</tr>
<tr>
<td>Embedding</td>
<td>meaning turned into a vector</td>
</tr>
<tr>
<td>RAG</td>
<td>search your documents, then answer with them</td>
</tr>
<tr>
<td>Fine-tuning</td>
<td>retraining a model on your data</td>
</tr>
<tr>
<td>Tool use</td>
<td>the model asks to run a function</td>
</tr>
<tr>
<td>Agent</td>
<td>an LLM chaining actions towards a goal</td>
</tr>
<tr>
<td>MCP</td>
<td>the standard for plugging tools and data into AI</td>
</tr>
<tr>
<td>Skill</td>
<td>know-how loaded on demand by the agent</td>
</tr>
</tbody>
</table>
`,
};

ARTICLES_EN['ecs-spring-boot-spring-batch-vs-eks'] = {
  title: "ECS for Spring Boot and Spring Batch, compared with EKS",
  excerpt: "APIs as ECS services, batch jobs as standalone tasks triggered by EventBridge or Step Functions, IAM roles, and when to prefer Kubernetes with EKS.",
  html: `<p>On my AWS migration mission, part of the workload runs on <strong>Amazon ECS</strong>: Spring Boot APIs that answer continuously, and Spring Batch jobs that start, compute, then stop. Two very different profiles, one orchestrator. Here is how I deploy them, and why ECS rather than EKS in this context.</p>
<h2>ECS in four words</h2>
<ul>
<li><strong>Cluster</strong>: the logical grouping where containers run.</li>
<li><strong>Task definition</strong>: the recipe for a container (image, CPU, memory, variables, secrets, IAM role, logs).</li>
<li><strong>Task</strong>: a running instance of that recipe.</li>
<li><strong>Service</strong>: ECS keeps N tasks alive at all times, replaces them if they fail, and attaches them to a load balancer.</li>
</ul>
<p>The key distinction is between a <strong>service</strong> (long-running) and a <strong>standalone task</strong> (one-off run).</p>
<h2>Case 1: a Spring Boot API as an ECS service</h2>
<p>An API must always be available, so it runs as a <strong>service</strong>:</p>
<ul>
<li>behind an <strong>Application Load Balancer</strong>, which checks health through <code>/actuator/health</code>;</li>
<li>with a <strong>rolling update</strong>: new tasks start and pass the health check before the old ones stop;</li>
<li>with <strong>auto scaling</strong> on CPU or requests per task.</li>
</ul>
<p>Two settings that prevent many surprises:</p>
<ul>
<li>a <strong>grace period</strong> on the health check, while Spring starts up;</li>
<li>a clean shutdown (<code>server.shutdown=graceful</code>) to finish in-flight requests during a redeployment.</li>
</ul>
<h2>Case 2: a Spring Batch job as a standalone task</h2>
<p>A batch job has no business running as a service: it must <strong>start, process, stop</strong>, and report whether it succeeded. It runs as a <strong>standalone task</strong> (<code>RunTask</code>):</p>
<ul>
<li>triggered on a schedule by <strong>EventBridge Scheduler</strong>, or orchestrated by <strong>Step Functions</strong>, which waits for the task to finish and chains the next step;</li>
<li>the container stops when the job ends: <strong>you only pay for the processing time</strong>;</li>
<li>the container's <strong>exit code</strong> reflects the job status, so the orchestrator can react to failures.</li>
</ul>
<pre><code class="language-java">@SpringBootApplication
public class BatchApplication {
    public static void main(String[] args) {
        // The container's exit code reflects the Spring Batch job status
        System.exit(SpringApplication.exit(SpringApplication.run(BatchApplication.class, args)));
    }
}
</code></pre>
<p>Watch-outs:</p>
<ul>
<li>the Spring Batch <strong>JobRepository</strong> needs a database (here RDS Aurora) to store state and allow restarts;</li>
<li>large volumes are split into <strong>partitions</strong>, processed in parallel by several tasks;</li>
<li>secrets (database passwords) come from <strong>Secrets Manager</strong> or <strong>SSM</strong>, injected by the task definition, never baked into the image.</li>
</ul>
<h2>The two IAM roles not to mix up</h2>
<table>
<thead>
<tr>
<th>Role</th>
<th>Used by</th>
<th>For</th>
</tr>
</thead>
<tbody>
<tr>
<td>Execution role</td>
<td>the ECS agent</td>
<td>pulling the image from ECR, reading secrets, writing logs</td>
</tr>
<tr>
<td>Task role</td>
<td>your code</td>
<td>calling S3, SQS, DynamoDB… with only the permissions needed</td>
</tr>
</tbody>
</table>
<p>Each service has its own task role: an API doesn't get the batch's permissions, and vice versa.</p>
<h2>ECS or EKS?</h2>
<p>I've also worked with Kubernetes (a complete pre-production environment with Jenkins, Docker and Kubernetes at Société Générale). Both are good choices, for different contexts:</p>
<table>
<thead>
<tr>
<th></th>
<th>ECS</th>
<th>EKS (Kubernetes)</th>
</tr>
</thead>
<tbody>
<tr>
<td>Control plane</td>
<td>included, no charge</td>
<td>billed, about $73 per month per cluster</td>
</tr>
<tr>
<td>Learning curve</td>
<td>short</td>
<td>long (objects, networking, RBAC, upgrades)</td>
</tr>
<tr>
<td>AWS integration</td>
<td>native (IAM per task, ALB, CloudWatch)</td>
<td>through add-ons and controllers</td>
</tr>
<tr>
<td>Ecosystem</td>
<td>AWS</td>
<td>huge: Helm, operators, service mesh</td>
</tr>
<tr>
<td>Portability</td>
<td>tied to AWS</td>
<td>multi-cloud and on-premises</td>
</tr>
<tr>
<td>Batch jobs</td>
<td>standalone tasks + EventBridge / Step Functions</td>
<td>Jobs and CronJobs</td>
</tr>
<tr>
<td>Operations</td>
<td>light</td>
<td>a discipline of its own</td>
</tr>
</tbody>
</table>
<p>My rule of thumb: <strong>ECS</strong> when the team wants to ship fast on AWS with little operational overhead. <strong>EKS</strong> when the organisation already has a Kubernetes platform, needs portability, or needs the ecosystem (operators, service mesh, standard tooling).</p>
<p>On a full AWS migration with a team of five, ECS delivers most of the benefits of containers without turning Kubernetes into a project of its own.</p>
`,
};

ARTICLES_EN['fargate-avantages-inconvenients'] = {
  title: "Fargate on AWS: pros, cons and a decision grid",
  excerpt: "Containers with no servers to manage, billed per second: ideal for batch jobs and variable-traffic APIs, less so for steady loads. The numbers and the Spring Boot settings.",
  html: `<p>With ECS (or EKS), you have to choose <strong>where</strong> containers run: on EC2 instances you manage, or on <strong>Fargate</strong>, AWS's serverless mode for containers. The choice directly affects cost, operations and performance. Here is a pragmatic decision grid.</p>
<h2>Fargate in one sentence</h2>
<p>You declare the CPU and memory of each task, and AWS provides the capacity. <strong>No servers to manage</strong>: no AMIs, no patching, no cluster sizing, no half-empty instances.</p>
<h2>The advantages</h2>
<ul>
<li><strong>Zero servers to administer.</strong> No more OS updates or cluster capacity management.</li>
<li><strong>Per-second billing</strong>, for the CPU and memory actually reserved per task, with a one-minute minimum. Ideal for <strong>batch jobs</strong>: the task runs twenty minutes, you pay for twenty minutes.</li>
<li><strong>Strong isolation</strong>: each task gets its own execution environment, with no neighbours on the same machine.</li>
<li><strong>Simple scaling</strong>: you increase the number of tasks without wondering whether the instances have room left.</li>
<li><strong>Fargate Spot</strong> for interruptible workloads, with a discount of up to 70%.</li>
<li><strong>Graviton (ARM)</strong> available, cheaper at equivalent performance for compatible images.</li>
</ul>
<h2>The drawbacks</h2>
<ul>
<li><strong>A higher unit price</strong> than a well-packed EC2 instance. For a steady 24/7 load, reserved EC2 instances or Savings Plans are often cheaper.</li>
<li><strong>No GPUs</strong>, and no privileged containers.</li>
<li><strong>Capped sizes</strong>: at most 16 vCPU and 120 GB of memory per task.</li>
<li><strong>Slower start-up</strong>: the image is downloaded every time a task launches, with no local cache. A Spring Boot image of several hundred MB shows it. Lean images (and SOCI lazy loading) narrow the gap.</li>
<li><strong>Less control</strong> over the machine: no host access, no DaemonSets on EKS, limited ephemeral storage (20 GB by default, up to 200 GB).</li>
</ul>
<h2>The decision grid</h2>
<table>
<thead>
<tr>
<th>Situation</th>
<th>My choice</th>
</tr>
</thead>
<tbody>
<tr>
<td>One-off batch (Spring Batch triggered by EventBridge or Step Functions)</td>
<td>Fargate</td>
</tr>
<tr>
<td>API with variable traffic, small team</td>
<td>Fargate</td>
</tr>
<tr>
<td>Steady, heavy 24/7 load, cost optimisation</td>
<td>EC2 (reserved or Savings Plans)</td>
</tr>
<tr>
<td>Need for GPUs, privileged containers, host agents</td>
<td>EC2</td>
</tr>
<tr>
<td>Interruptible, restartable workloads</td>
<td>Fargate Spot</td>
</tr>
<tr>
<td>Very large volume of short, identical tasks</td>
<td>measure it: EC2 may be cheaper</td>
</tr>
</tbody>
</table>
<p>You can also <strong>mix</strong> them: ECS lets you define several capacity providers and spread tasks across Fargate, Fargate Spot and EC2.</p>
<h2>My settings for Spring Boot on Fargate</h2>
<ul>
<li><strong>Size the container memory</strong>, and let the JVM adapt with <code>-XX:MaxRAMPercentage=75</code>.</li>
<li><strong>Shrink the image</strong>: minimal JRE or GraalVM native image, to start faster.</li>
<li><strong>Account for start-up time</strong> in the health check grace period.</li>
<li><strong>Measure before optimising</strong>: CPU and memory actually used (CloudWatch Container Insights), then adjust task sizes. A task oversized by half is a doubled bill.</li>
</ul>
<h2>In short</h2>
<p>Fargate trades a little unit price for <strong>a lot of operational time</strong>. For a product team, it is almost always the right starting point. You move to EC2 when the numbers, not intuition, show the load is steady enough to justify it.</p>
`,
};

ARTICLES_EN['scalabilite-horizontale-verticale-aws'] = {
  title: "Horizontal or vertical scaling on AWS: the pragmatic approach",
  excerpt: "Add power or add machines? Service by service on AWS, with three concrete examples: this portfolio, a Spring Boot API on ECS and a Spring Batch job.",
  html: `<p>"Will it handle the load?" is often a client's first question. On AWS there are two answers, <strong>vertical scaling</strong> and <strong>horizontal scaling</strong>, and the right choice depends less on the technology than on the nature of the application. Here is how I reason about it, with concrete examples, including this portfolio.</p>
<h2>The two directions</h2>
<ul>
<li><strong>Vertical (scale up)</strong>: give <strong>more power</strong> to the same machine: more CPU, more memory.</li>
<li><strong>Horizontal (scale out)</strong>: add <strong>more identical machines</strong>, and spread the work across them.</li>
</ul>
<table>
<thead>
<tr>
<th></th>
<th>Vertical</th>
<th>Horizontal</th>
</tr>
</thead>
<tbody>
<tr>
<td>Implementation</td>
<td>simple: change a size</td>
<td>requires a stateless application</td>
</tr>
<tr>
<td>Ceiling</td>
<td>the largest machine available</td>
<td>virtually unlimited</td>
</tr>
<tr>
<td>Interruption</td>
<td>often a restart</td>
<td>none: instances are added live</td>
</tr>
<tr>
<td>Resilience</td>
<td>a single point of failure</td>
<td>one instance fails, the others carry on</td>
</tr>
<tr>
<td>Cost</td>
<td>sometimes steep steps</td>
<td>proportional to the load</td>
</tr>
<tr>
<td>Ideal for</td>
<td>relational databases, monolithic jobs</td>
<td>APIs, workers, parallelisable jobs</td>
</tr>
</tbody>
</table>
<h2>On AWS, service by service</h2>
<table>
<thead>
<tr>
<th>Service</th>
<th>Vertical</th>
<th>Horizontal</th>
</tr>
</thead>
<tbody>
<tr>
<td>EC2</td>
<td>change the instance type</td>
<td>auto scaling group behind a load balancer</td>
</tr>
<tr>
<td>ECS / Fargate</td>
<td>increase the task's CPU and memory</td>
<td>increase the number of tasks (service auto scaling)</td>
</tr>
<tr>
<td>Lambda</td>
<td>increase memory (CPU follows, up to 10 GB)</td>
<td>automatic: one execution per concurrent request</td>
</tr>
<tr>
<td>RDS / Aurora</td>
<td>change the instance class</td>
<td>read replicas (up to 15 with Aurora)</td>
</tr>
<tr>
<td>DynamoDB</td>
<td>not applicable</td>
<td>automatic (partitions, on-demand mode)</td>
</tr>
<tr>
<td>SQS</td>
<td>not applicable</td>
<td>unlimited queue, consumers added at will</td>
</tr>
</tbody>
</table>
<h2>The condition for horizontal: being stateless</h2>
<p>Adding instances is pointless if each one keeps information the others don't have. The rules:</p>
<ul>
<li><strong>no in-memory sessions</strong>: a token (JWT) or shared storage (Redis, DynamoDB);</li>
<li><strong>no durable local files</strong>: S3;</li>
<li><strong>idempotent processing</strong>: a message processed twice must not produce two effects;</li>
<li><strong>distributed locks</strong> when only one instance must act (a scheduled task, for example).</li>
</ul>
<h2>Example 1: this portfolio</h2>
<p>The site is built for horizontal scaling, with nothing to tune:</p>
<ul>
<li>pages are static files on <strong>S3</strong>, served by <strong>CloudFront</strong> from hundreds of points of presence;</li>
<li>the API is a <strong>Lambda</strong>: AWS creates as many executions as there are concurrent requests;</li>
<li>data lives in <strong>DynamoDB</strong>, which spreads the load across its partitions.</li>
</ul>
<p>A traffic spike needs no intervention, and cost follows traffic.</p>
<h2>Example 2: a Spring Boot API on ECS</h2>
<p>A <strong>target tracking</strong> policy keeps, for instance, average CPU around 60%: ECS adds tasks when the load rises and removes them when it drops. You set a minimum (availability) and a maximum (budget, and protecting the database behind it).</p>
<h2>Example 3: a high-volume Spring Batch job</h2>
<p>A job processing millions of rows can scale both ways:</p>
<ul>
<li><strong>vertically</strong>: a bigger task, more threads, larger chunks;</li>
<li><strong>horizontally</strong>: Spring Batch <strong>partitioning</strong> splits the data into ranges, each processed by its own ECS task in parallel.</li>
</ul>
<p>The real ceiling is often <strong>the database</strong>: ten workers in parallel also multiply the write load. Size both together.</p>
<h2>Common traps</h2>
<ul>
<li><strong>Scaling the API without scaling the database</strong>: the bottleneck simply moves one step.</li>
<li><strong>Scaling on the wrong metric</strong>: CPU says nothing about a service waiting on network calls; prefer request count or SQS queue depth.</li>
<li><strong>Forgetting start-up time</strong>: an instance that takes a minute to start arrives after the peak. Anticipate (lower thresholds, scheduled scaling) or start faster (native image).</li>
<li><strong>Never testing</strong>: a load test before going live beats any assumption.</li>
</ul>
<h2>My pragmatic rule</h2>
<ol>
<li><strong>Start simple</strong>: a reasonable, measured size.</li>
<li><strong>Design stateless from day one</strong>, even if you don't scale right away: that's what is expensive to fix later.</li>
<li><strong>Scale compute horizontally</strong> (APIs, workers), <strong>the relational database vertically then with replicas</strong>, and let managed services (Lambda, DynamoDB, SQS, S3) do the work when they can.</li>
<li><strong>Measure, then adjust</strong>: CloudWatch before intuition.</li>
</ol>
`,
};

ARTICLES_EN['mongodb-sharding-shards-chunks-partitions'] = {
  title: "MongoDB sharding: what it's for, and shards, chunks, replicas, partitions",
  excerpt: "Replicating is copying; sharding is splitting. The role of each component of a sharded cluster, choosing the shard key, and how it differs from chunks, replica sets and SQL partitions.",
  html: `<p>When a MongoDB collection grows to the point where a single server is no longer enough, two reflexes come up: "let's add replicas" or "let's partition". They are not the same thing, and MongoDB adds its own vocabulary: shards, chunks, replica sets. Here is what sharding is really for, and how not to confuse the different "segments" of data.</p>
<h2>Sharding in one sentence</h2>
<p>Sharding <strong>spreads a collection across several servers</strong>, each storing only part of the documents. It is <strong>horizontal scaling</strong>: more data or more writes, you add shards rather than a bigger machine.</p>
<h2>The parts of a sharded cluster</h2>
<table>
<thead>
<tr>
<th>Component</th>
<th>Role</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Shard</strong></td>
<td>a server (in practice a replica set) storing part of the data</td>
</tr>
<tr>
<td><strong>mongos</strong></td>
<td>the router: the application talks to it as to a single database, it sends each query to the right shard</td>
</tr>
<tr>
<td><strong>Config servers</strong></td>
<td>they know which range of data lives on which shard</td>
</tr>
<tr>
<td><strong>Shard key</strong></td>
<td>the field or fields that decide where each document goes</td>
</tr>
<tr>
<td><strong>Chunk (range)</strong></td>
<td>a contiguous segment of shard key values, the unit MongoDB moves between shards</td>
</tr>
<tr>
<td><strong>Balancer</strong></td>
<td>the process that redistributes chunks to keep shards balanced</td>
</tr>
</tbody>
</table>
<h2>The "segments": don't mix them up</h2>
<p>This is where confusion starts. Four notions split data, but not for the same purpose:</p>
<table>
<thead>
<tr>
<th>Notion</th>
<th>What it splits</th>
<th>Across how many machines</th>
<th>Goal</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Replica set</strong></td>
<td>nothing: each member holds <strong>all</strong> the data</td>
<td>several</td>
<td>availability, fault tolerance, reads</td>
</tr>
<tr>
<td><strong>Shard</strong></td>
<td>the collection, into disjoint pieces</td>
<td>several</td>
<td>volume and write throughput</td>
</tr>
<tr>
<td><strong>Chunk / range</strong></td>
<td>the shard key values, into contiguous segments</td>
<td>spread across shards</td>
<td>unit of distribution and balancing</td>
</tr>
<tr>
<td><strong>SQL partition</strong> (PostgreSQL, Oracle)</td>
<td>a table, by range, list or hash</td>
<td>usually <strong>one</strong></td>
<td>maintenance, purging, query pruning</td>
</tr>
</tbody>
</table>
<p>Key takeaways:</p>
<ul>
<li><strong>Replicating is copying</strong>; <strong>sharding is splitting</strong>. A production cluster does both: each shard is itself a replica set.</li>
<li>A <strong>chunk</strong> is not a shard: a shard holds many chunks, and the balancer moves them from one shard to another.</li>
<li><strong>SQL partitioning</strong> splits a table, often on the same server: it speeds up data management (archiving a month, skipping partitions in a query); it doesn't multiply write capacity.</li>
</ul>
<h2>Everything hinges on the shard key</h2>
<p>A good shard key has three qualities:</p>
<ol>
<li><strong>High cardinality</strong>: many possible values, so data can be split finely.</li>
<li><strong>Good distribution</strong>: no ultra-frequent value concentrating the documents.</li>
<li><strong>A fit with the queries</strong>: frequent queries include it, so they are routed to <strong>a single shard</strong>.</li>
</ol>
<p>Two main strategies:</p>
<pre><code class="language-javascript">// Ranged: efficient for interval queries on the key
sh.shardCollection(&quot;bank.operations&quot;, { customerId: 1, operationDate: 1 })

// Hashed: spreads writes evenly
sh.shardCollection(&quot;bank.events&quot;, { _id: &quot;hashed&quot; })
</code></pre>
<p>Classic traps:</p>
<ul>
<li><strong>An increasing key</strong> (date, <code>ObjectId</code>) with ranged sharding: every insert lands on the last chunk, so on a single shard. Hashing solves this.</li>
<li><strong>A low-cardinality key</strong> (country, status): chunks that can't be split ("jumbo chunks") and unbalanced shards.</li>
<li><strong>Queries without the shard key</strong>: mongos sends them to <strong>every</strong> shard (scatter-gather), cancelling part of the benefit.</li>
</ul>
<p>Good news: recent MongoDB versions let you refine a shard key, or even reshard a collection online. But the initial choice remains the most structuring decision.</p>
<h2>When to shard… and when not to</h2>
<p><strong>Sharding is worth it when:</strong></p>
<ul>
<li>the data volume exceeds what one server can reasonably carry;</li>
<li><strong>write</strong> throughput saturates a single primary node (replicas don't help: every write goes through the primary);</li>
<li>the working set no longer fits in memory;</li>
<li>data residency rules require keeping some data in a given region (with zones).</li>
</ul>
<p><strong>Better to wait when:</strong></p>
<ul>
<li>suitable <strong>indexes</strong> and a revised <strong>data model</strong> solve the problem;</li>
<li>a bigger machine (vertical scaling) is enough for several years;</li>
<li>the team can't operate a cluster: a managed service like MongoDB Atlas greatly reduces that cost.</li>
</ul>
<p>Sharding adds components, choices that are hard to undo and operational complexity. It is justified by <strong>numbers</strong> (volume, throughput, latency), not by anticipation.</p>
<h2>What about DynamoDB?</h2>
<p>DynamoDB does <strong>automatic, invisible</strong> partitioning: the partition key plays the role of the shard key, and AWS splits and spreads partitions on its own. The design rules are the same (high cardinality, no "hot" key), without a cluster to administer. MongoDB gives more query freedom, DynamoDB more operational peace of mind.</p>
<h2>In short</h2>
<ul>
<li>The <strong>replica set</strong> protects (availability), <strong>sharding</strong> grows (volume, writes).</li>
<li><strong>Chunks</strong> are the segments MongoDB moves between shards; <strong>SQL partitions</strong> organise a table, without necessarily changing machine.</li>
<li>The <strong>shard key</strong> decides everything: cardinality, distribution, fit with the queries.</li>
<li>Shard when measurements demand it, after exhausting indexes, data modelling and vertical scaling.</li>
</ul>
`,
};

ARTICLES_EN['scalabilite-kubernetes-hpa-vpa'] = {
  title: "Horizontal and vertical scaling on Kubernetes: HPA, VPA and nodes",
  excerpt: "The three levels of scaling on Kubernetes (pods, resources, nodes), the requests that drive everything, HPA, VPA, KEDA, Karpenter, and Spring Batch jobs as indexed Jobs.",
  html: `<p>On AWS, scaling often relies on managed services that do the work on their own. On <strong>Kubernetes</strong>, it's up to you to wire the mechanisms, at three levels: the <strong>pods</strong>, their <strong>resources</strong>, and the cluster's <strong>nodes</strong>. I set up a complete pre-production environment on Kubernetes at Société Générale; here is the pragmatic approach I took away from it.</p>
<h2>The three levels of scaling</h2>
<table>
<thead>
<tr>
<th>Level</th>
<th>Horizontal</th>
<th>Vertical</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Pods</strong></td>
<td>HPA: more replicas of a Deployment</td>
<td>VPA: more CPU and memory per pod</td>
</tr>
<tr>
<td><strong>Nodes</strong></td>
<td>Cluster Autoscaler or Karpenter: more machines</td>
<td>bigger machines (instance type)</td>
</tr>
<tr>
<td><strong>Events</strong></td>
<td>KEDA: replicas based on a queue, a topic, a cron</td>
<td>—</td>
</tr>
</tbody>
</table>
<p>The levels chain together: the HPA creates pods; if they can't find room, they stay <code>Pending</code>; the node autoscaler then adds a machine.</p>
<h2>It all starts with requests</h2>
<p>Kubernetes places and scales pods based on their <strong>requests</strong> (what the pod reserves) and their <strong>limits</strong> (what it can't exceed):</p>
<pre><code class="language-yaml">resources:
  requests:
    cpu: &quot;500m&quot;
    memory: &quot;768Mi&quot;
  limits:
    memory: &quot;768Mi&quot;
</code></pre>
<ul>
<li>The HPA computes CPU percentage <strong>relative to requests</strong>: made-up requests give made-up scaling.</li>
<li>For a JVM, the container memory must cover the heap and everything else (metaspace, threads). <code>-XX:MaxRAMPercentage=75</code> lets the JVM adapt to the container size.</li>
<li>A CPU limit set too low causes <strong>throttling</strong>: the application slows down with no visible error. Many teams set a memory limit but no CPU limit.</li>
</ul>
<h2>Horizontal: the HPA</h2>
<p>The Horizontal Pod Autoscaler adjusts the number of replicas to hold a target:</p>
<pre><code class="language-yaml">apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: api
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: api
  minReplicas: 2
  maxReplicas: 10
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 60
</code></pre>
<p>What it takes to work well:</p>
<ul>
<li>a <strong>stateless</strong> application (sessions and files outside the pod);</li>
<li>a reliable <strong>readiness probe</strong>: a pod only gets traffic once Spring is really ready;</li>
<li>a <strong>minimum of 2 replicas</strong> and a PodDisruptionBudget to survive maintenance;</li>
<li>the <strong>right metric</strong>: for a service waiting on network calls or consuming a queue, CPU lies. <strong>KEDA</strong> lets you scale on queue length (SQS, RabbitMQ, Kafka), even down to zero.</li>
</ul>
<h2>Vertical: the VPA</h2>
<p>The Vertical Pod Autoscaler watches actual usage and recommends (or applies) better requests. How I use it:</p>
<ul>
<li><strong>in recommendation mode</strong> (<code>updateMode: "Off"</code>) to size requests correctly from real measurements;</li>
<li><strong>never with an HPA on the same metric</strong> (CPU or memory): the two mechanisms contradict each other;</li>
<li>carefully in automatic mode, which may recreate pods to apply the new values.</li>
</ul>
<p>Vertical scaling is ideal for workloads that are hard to parallelise, or simply to stop guessing sizes.</p>
<h2>Nodes: Cluster Autoscaler or Karpenter</h2>
<p>When pods stay pending for lack of room, you need machines:</p>
<ul>
<li><strong>Cluster Autoscaler</strong> adds or removes nodes within predefined groups;</li>
<li><strong>Karpenter</strong> (widely used on EKS) picks the instance type that fits the pending pods directly, and consolidates under-used nodes.</li>
</ul>
<p>A node takes tens of seconds, even minutes, to start: keep some headroom, or anticipate known peaks.</p>
<h2>What about batch jobs?</h2>
<p>For a high-volume Spring Batch job, horizontal scaling goes through a <strong>Kubernetes Job</strong>:</p>
<ul>
<li><code>parallelism</code> sets how many pods work at the same time;</li>
<li>an <strong>indexed Job</strong> (<code>completionMode: Indexed</code>) gives each pod a number, ideal for processing one data partition per pod;</li>
<li>the real ceiling is often <strong>the database</strong>: ten pods in parallel also means ten times more writes.</li>
</ul>
<h2>Kubernetes or AWS managed services?</h2>
<table>
<thead>
<tr>
<th></th>
<th>Kubernetes (EKS)</th>
<th>ECS / Fargate / Lambda</th>
</tr>
</thead>
<tbody>
<tr>
<td>Scaling mechanisms</td>
<td>HPA, VPA, KEDA, Karpenter: powerful, to configure</td>
<td>built in, few settings</td>
</tr>
<tr>
<td>Control granularity</td>
<td>maximum</td>
<td>enough in most cases</td>
</tr>
<tr>
<td>Operational effort</td>
<td>significant</td>
<td>low</td>
</tr>
<tr>
<td>Portability</td>
<td>multi-cloud and on-premises</td>
<td>tied to AWS</td>
</tr>
</tbody>
</table>
<p>Kubernetes gives the finest control, at the cost of real operational expertise. If the platform already exists in the company, it's an excellent choice. Otherwise, managed services often deliver the same elasticity with far fewer moving parts.</p>
<h2>My checklist</h2>
<ol>
<li><strong>Measured requests</strong> (the VPA in recommendation mode helps), not guessed ones.</li>
<li><strong>Stateless</strong> applications, with a readiness probe and graceful shutdown.</li>
<li>An <strong>HPA</strong> on the right metric, or <strong>KEDA</strong> for queues and events.</li>
<li>A <strong>node autoscaler</strong> and headroom to absorb peaks.</li>
<li>A <strong>load test</strong> before production, with the database in scope.</li>
</ol>
`,
};

ARTICLES_EN['scrum-kanban-difference-simple'] = {
  title: "Scrum or Kanban: the difference made simple",
  excerpt: "Short trips or a continuous flow like a restaurant kitchen: the difference between Scrum and Kanban in one picture, a comparison table, and when I choose which.",
  html: `<p>"Do you work in Scrum or Kanban?" I get asked this a lot in interviews. Over ten years in banking and insurance, I have practised both, and I have even been a Scrum Master. Here is the difference, explained simply, without unnecessary jargon.</p>
<h2>Scrum: moving forward in short trips</h2>
<p>Imagine a team that organises its work as a series of <strong>short trips</strong>. Before each departure, you pick the destination and what to pack. During the trip, you avoid changing the route. When you get back, you show what you brought home and look for ways to travel better next time.</p>
<p>That is Scrum. Each trip is called a <strong>Sprint</strong> and lasts one month at most (often two weeks). The team has three accountabilities: the <strong>Product Owner</strong> decides what brings the most value, the <strong>Scrum Master</strong> helps the team apply the framework well and removes obstacles, and the <strong>Developers</strong> do the work.</p>
<p>The rhythm comes from fixed events: <strong>Sprint Planning</strong> (preparing the trip), <strong>Daily Scrum</strong> (a fifteen-minute check-in every day), <strong>Sprint Review</strong> (showing the result) and <strong>Sprint Retrospective</strong> (improving the way we work).</p>
<h2>Kanban: a continuous flow, like a kitchen</h2>
<p>Now picture a restaurant kitchen. Orders land on a ticket rail, with no warning. A ticket moves from "to prepare" to "cooking" to "served". And above all, a cook does not start ten dishes at once: there is a <strong>limit</strong> on how many dishes are in progress.</p>
<p>That is Kanban. No sprints, no mandatory roles. It relies on a few principles: <strong>visualise the work</strong> on a board, <strong>limit work in progress</strong> (WIP), <strong>manage the flow</strong> so tasks move without bottlenecks, make <strong>policies explicit</strong> (for example: when is a task "done"?) and <strong>improve continuously</strong>.</p>
<h2>The comparison at a glance</h2>
<table>
<thead>
<tr>
<th></th>
<th>Scrum</th>
<th>Kanban</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Rhythm</strong></td>
<td>Sprints of 1 to 4 weeks</td>
<td>Continuous flow</td>
</tr>
<tr>
<td><strong>Roles</strong></td>
<td>Product Owner, Scrum Master, Developers</td>
<td>No mandatory roles</td>
</tr>
<tr>
<td><strong>Ceremonies</strong></td>
<td>Sprint Planning, Daily Scrum, Sprint Review, Sprint Retrospective</td>
<td>None mandatory, regular reviews recommended</td>
</tr>
<tr>
<td><strong>Planning unit</strong></td>
<td>The Sprint</td>
<td>The task, one at a time</td>
</tr>
<tr>
<td><strong>Change along the way</strong></td>
<td>Avoided during the Sprint</td>
<td>Possible anytime if capacity allows</td>
</tr>
<tr>
<td><strong>Key metric</strong></td>
<td>Velocity</td>
<td>Lead time, cycle time, throughput</td>
</tr>
<tr>
<td><strong>Work-in-progress limit</strong></td>
<td>Implicit, via the Sprint scope</td>
<td>Explicit, per board column</td>
</tr>
<tr>
<td><strong>Best for</strong></td>
<td>Building a product with a backlog to explore</td>
<td>Run, maintenance, support</td>
</tr>
</tbody>
</table>
<h2>When I choose which</h2>
<p>My rule of thumb is simple: <strong>is the work predictable?</strong></p>
<p>When we are building a product with a backlog to explore, I choose Scrum. On Société Générale's refinancing platform, within a SAFe framework, I facilitated the Daily, Backlog Refinement, Planning Poker, Sprint Review and Retrospective for my team, while remaining a senior developer. My current mission, a migration to AWS with a team of five, also runs in Scrum.</p>
<p>When work arrives unpredictably, I prefer Kanban. On maintenance-heavy missions, such as at RSI (records management, level 2 support), Viamedis (health third-party payment) or Société Générale's retail banking (payments), an incident cannot wait for the next sprint. A continuous flow feels more natural there.</p>
<p>At LCL, I worked on six projects, run in Scrum or Kanban depending on the project. There is also a blend of the two, <strong>Scrumban</strong>: you keep some Scrum events while steering the flow with a Kanban board and WIP limits.</p>
<h2>Misconceptions to forget</h2>
<p><strong>"Kanban means no process."</strong> Wrong. WIP limits and explicit policies require a lot of discipline.</p>
<p><strong>"The Daily is a status report to the manager."</strong> No. It is a meeting between Developers to plan the day and spot blockers.</p>
<p><strong>"Scrum is just mini-waterfalls."</strong> Not either. A Sprint does not chain specification, then development, then testing: it aims for a usable increment, tested as you go.</p>
<p><strong>"Velocity measures productivity."</strong> Definitely not. It is a forecasting tool specific to each team. Comparing the velocity of two teams makes no sense.</p>
<h2>In short</h2>
<ul>
<li><strong>Scrum</strong>: fixed-length sprints, three accountabilities and regular events.</li>
<li><strong>Kanban</strong>: a continuous flow, a visible board and limits on work in progress.</li>
<li>Scrum for building a product, Kanban for run and support.</li>
<li>The right choice depends on the work, not on trends.</li>
</ul>
`,
};

ARTICLES_EN['kubernetes-mvp-manifests-helm'] = {
  title: 'Kubernetes MVP: the right objects, dev and prod, from manifests to Helm',
  excerpt: 'About ten object types are enough to deploy an API properly. The MVP manifests, what changes between dev and prod, then Helm for one template and values per environment.',
  html: `<p>To deploy an API on Kubernetes, you do not need to know the fifty object types of the API. A solid MVP uses about ten. Here is the approach I apply: the right object types, clear YAML manifests, then Helm to manage <strong>dev</strong> and <strong>prod</strong> without duplication. Example: a Spring Boot API.</p>
<h2>The essential object types</h2>
<table>
<thead>
<tr>
<th>Object</th>
<th>What it does</th>
<th>In the MVP</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Namespace</strong></td>
<td>isolates an environment or a team</td>
<td>one per environment: <code>app-dev</code>, <code>app-prod</code></td>
</tr>
<tr>
<td><strong>Deployment</strong></td>
<td>runs N identical pods and updates them without downtime</td>
<td>yes, the core of the application</td>
</tr>
<tr>
<td><strong>Service</strong></td>
<td>a stable address in front of short-lived pods</td>
<td>yes</td>
</tr>
<tr>
<td><strong>ConfigMap</strong></td>
<td>non-sensitive configuration</td>
<td>yes</td>
</tr>
<tr>
<td><strong>Secret</strong></td>
<td>passwords, keys, tokens</td>
<td>yes</td>
</tr>
<tr>
<td><strong>Ingress</strong></td>
<td>exposes the API over HTTP(S) with a domain name</td>
<td>yes</td>
</tr>
<tr>
<td><strong>HorizontalPodAutoscaler</strong></td>
<td>adjusts the number of pods to the load</td>
<td>in prod</td>
</tr>
<tr>
<td><strong>PodDisruptionBudget</strong></td>
<td>keeps pods alive during maintenance</td>
<td>in prod</td>
</tr>
<tr>
<td><strong>ServiceAccount</strong></td>
<td>the pod's identity (cloud access, permissions)</td>
<td>as soon as you call AWS or the Kubernetes API</td>
</tr>
</tbody>
</table>
<h3>Picking the right workload type</h3>
<ul>
<li><strong>Deployment</strong>: a stateless application (REST API, front-end). That is 90% of cases.</li>
<li><strong>StatefulSet</strong>: pods with a stable identity and disk (database, Kafka). For an MVP, I prefer a managed database (RDS, Cloud SQL) over a database inside the cluster.</li>
<li><strong>DaemonSet</strong>: one pod on every node (log or monitoring agent).</li>
<li><strong>Job</strong> / <strong>CronJob</strong>: a task that finishes, one-off or scheduled (Spring Batch job, purge).</li>
</ul>
<h3>Picking the right Service type</h3>
<ul>
<li><strong>ClusterIP</strong> (default): reachable only inside the cluster. The right choice behind an Ingress.</li>
<li><strong>NodePort</strong>: a port opened on every node. Handy locally, rarely in prod.</li>
<li><strong>LoadBalancer</strong>: creates one cloud load balancer per Service. Simple, but one load balancer per application quickly gets expensive: a shared Ingress is cheaper.</li>
</ul>
<h2>The MVP manifests</h2>
<p>The <strong>Deployment</strong>, with what prod needs from day one: requests and limits, health probes, and an image identified by an immutable tag.</p>
<pre><code class="language-yaml">apiVersion: apps/v1
kind: Deployment
metadata:
  name: orders-api
  labels: { app: orders-api }
spec:
  replicas: 2
  selector:
    matchLabels: { app: orders-api }
  template:
    metadata:
      labels: { app: orders-api }
    spec:
      containers:
        - name: orders-api
          image: registry.example.com/orders-api:1.4.2
          ports:
            - containerPort: 8080
          envFrom:
            - configMapRef: { name: orders-api-config }
            - secretRef: { name: orders-api-secrets }
          resources:
            requests: { cpu: &quot;250m&quot;, memory: &quot;512Mi&quot; }
            limits: { memory: &quot;512Mi&quot; }
          readinessProbe:
            httpGet: { path: /actuator/health/readiness, port: 8080 }
          livenessProbe:
            httpGet: { path: /actuator/health/liveness, port: 8080 }
            initialDelaySeconds: 30
</code></pre>
<p>The <strong>Service</strong> and the <strong>Ingress</strong>:</p>
<pre><code class="language-yaml">apiVersion: v1
kind: Service
metadata:
  name: orders-api
spec:
  selector: { app: orders-api }
  ports:
    - port: 80
      targetPort: 8080
---
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: orders-api
spec:
  ingressClassName: nginx
  rules:
    - host: api.dev.example.com
      http:
        paths:
          - path: /
            pathType: Prefix
            backend:
              service: { name: orders-api, port: { number: 80 } }
</code></pre>
<p>And the configuration:</p>
<pre><code class="language-yaml">apiVersion: v1
kind: ConfigMap
metadata:
  name: orders-api-config
data:
  SPRING_PROFILES_ACTIVE: &quot;k8s&quot;
  LOGGING_LEVEL_ROOT: &quot;INFO&quot;
</code></pre>
<p>Three rules I never compromise on:</p>
<ul>
<li><strong>Separate probes.</strong> Readiness takes the pod out of traffic while it is not ready; liveness restarts it if it is stuck. Spring Boot Actuator exposes both.</li>
<li><strong>Realistic requests.</strong> The scheduler places pods, and the HPA computes load, from them.</li>
<li><strong>Never the <code>latest</code> tag.</strong> You must always know which version is running, and be able to go back to the previous one.</li>
</ul>
<h2>Dev and prod: what really changes</h2>
<table>
<thead>
<tr>
<th></th>
<th>Dev</th>
<th>Prod</th>
</tr>
</thead>
<tbody>
<tr>
<td>Replicas</td>
<td>1</td>
<td>at least 2, then HPA</td>
</tr>
<tr>
<td>Resources</td>
<td>small</td>
<td>sized after a load test</td>
</tr>
<tr>
<td>Autoscaling</td>
<td>no</td>
<td>HPA (and a node autoscaler)</td>
</tr>
<tr>
<td>PodDisruptionBudget</td>
<td>no</td>
<td><code>minAvailable: 1</code></td>
</tr>
<tr>
<td>Domain name</td>
<td><code>api.dev.example.com</code></td>
<td><code>api.example.com</code></td>
</tr>
<tr>
<td>Logs</td>
<td>DEBUG allowed</td>
<td>INFO</td>
</tr>
<tr>
<td>Secrets</td>
<td>test values</td>
<td>a secrets manager (AWS Secrets Manager, Vault)</td>
</tr>
<tr>
<td>Image</td>
<td>the same</td>
<td><strong>the same</strong>, promoted after validation in dev</td>
</tr>
</tbody>
</table>
<p>The last line is key: you do not rebuild the image for prod. You deploy <strong>exactly</strong> the one that was tested in dev.</p>
<h2>The copy-paste manifests problem</h2>
<p>With raw YAML, you end up with <code>dev/</code> and <code>prod/</code> folders that are almost identical. A fix made on one side is forgotten on the other, and the environments drift without anyone noticing. You need <strong>one template</strong> and <strong>values per environment</strong>. That is exactly what Helm does.</p>
<h2>Helm: one chart, values per environment</h2>
<p>A Helm chart is a folder of parameterised manifests:</p>
<pre><code class="language-text">orders-api/
  Chart.yaml
  values.yaml          # defaults
  values-dev.yaml      # dev overrides
  values-prod.yaml     # prod overrides
  templates/
    deployment.yaml
    service.yaml
    ingress.yaml
    configmap.yaml
    hpa.yaml
    pdb.yaml
</code></pre>
<p>In the templates, values replace whatever changes:</p>
<pre><code class="language-yaml">spec:
  {{- if not .Values.autoscaling.enabled }}
  replicas: {{ .Values.replicaCount }}
  {{- end }}
  template:
    spec:
      containers:
        - name: {{ .Chart.Name }}
          image: &quot;{{ .Values.image.repository }}:{{ .Values.image.tag }}&quot;
          resources:
            {{- toYaml .Values.resources | nindent 12 }}
</code></pre>
<p>And each environment only describes its differences:</p>
<pre><code class="language-yaml"># values-prod.yaml
replicaCount: 2
resources:
  requests: { cpu: &quot;500m&quot;, memory: &quot;1Gi&quot; }
  limits: { memory: &quot;1Gi&quot; }
autoscaling:
  enabled: true
  minReplicas: 2
  maxReplicas: 8
  targetCPUUtilizationPercentage: 70
podDisruptionBudget:
  enabled: true
ingress:
  host: api.example.com
</code></pre>
<p>Deploying becomes a single command, identical everywhere:</p>
<pre><code class="language-bash">helm upgrade --install orders-api ./orders-api \\
  --namespace app-prod \\
  -f values-prod.yaml \\
  --set image.tag=1.4.2 \\
  --atomic --wait
</code></pre>
<ul>
<li><code>upgrade --install</code> creates the release the first time, then updates it.</li>
<li><code>--atomic</code> automatically rolls back a failed deployment: prod stays on the previous version.</li>
<li><code>helm rollback orders-api</code> returns to the previous version in one command.</li>
<li><code>helm lint</code> and <code>helm template</code> check the rendering in CI, before any deployment.</li>
</ul>
<h2>The pipeline that goes with it</h2>
<ol>
<li>CI builds the image <strong>once</strong>, scans it and pushes it with an immutable tag (the commit SHA).</li>
<li>Deploy to <strong>dev</strong>: <code>helm upgrade --install ... -f values-dev.yaml --set image.tag=&lt;sha&gt;</code>.</li>
<li>Automated tests on dev.</li>
<li>Manual approval, then <strong>same image, same chart</strong> in prod with <code>values-prod.yaml</code>.</li>
</ol>
<p>It is the same principle as for this portfolio: build once, promote from dev to prod after validation.</p>
<h2>Classic pitfalls</h2>
<ul>
<li><strong>Plain-text secrets in <code>values.yaml</code></strong>, committed to git. Use a secrets manager, injected at deploy time.</li>
<li><strong>Forgetting the readiness probe</strong>: traffic reaches a JVM that is still starting, and the first requests fail.</li>
<li><strong>Setting <code>replicas</code> and enabling the HPA at the same time</strong>: they fight on every deployment. The template above only sets <code>replicas</code> without autoscaling.</li>
<li><strong>An overly generic chart</strong>: one simple, readable chart per application beats a super-chart nobody dares to touch.</li>
</ul>
<h2>In short</h2>
<ul>
<li>A Kubernetes MVP fits in about ten object types: Deployment, Service, ConfigMap, Secret, Ingress, plus HPA and PDB in prod.</li>
<li>The right type matters: Deployment for the application, Job for batch, ClusterIP behind an Ingress.</li>
<li>Dev and prod differ by <strong>values</strong>, not by manifests.</li>
<li>Helm brings one template, atomic deployments and a one-command rollback.</li>
<li>Build the image once, promote it from dev to prod.</li>
</ul>
`,
};

ARTICLES_EN['postgresql-parallelisme-requetes-pg19'] = {
  title: 'PostgreSQL: query parallelism, up to version 19',
  excerpt: 'Leader, workers and Gather node: how PostgreSQL splits a large read, how to tune it without hurting OLTP, and what PostgreSQL 18 and 19 bring.',
  html: `<p>A reporting query that reads 50 million rows should not keep a single core busy while the other seven wait. That is what PostgreSQL <strong>parallelism</strong> is for: splitting the work across several processes. Here is how it works, how to tune it, and what <strong>PostgreSQL 18</strong> and <strong>PostgreSQL 19</strong>, released on 19 November 2026, bring to it.</p>
<h2>The principle: a leader and workers</h2>
<p>When the planner estimates that a query is heavy enough, it builds a <strong>parallel</strong> plan:</p>
<ul>
<li>the session's process, the <strong>leader</strong>, starts <strong>workers</strong>;</li>
<li>each worker handles part of the data (a so-called "partial" plan);</li>
<li>a <strong>Gather</strong> node (or <strong>Gather Merge</strong> to keep an ordering) collects the results.</li>
</ul>
<pre><code class="language-text">Finalize Aggregate
  -&gt;  Gather
        Workers Planned: 4
        Workers Launched: 4
        -&gt;  Partial Aggregate
              -&gt;  Parallel Seq Scan on orders
                    Filter: (created_at &gt;= '2026-01-01')
</code></pre>
<p>Always compare <strong>Workers Planned</strong> with <strong>Workers Launched</strong>: if fewer workers were launched than planned, the server had run out of room.</p>
<h2>What can run in parallel</h2>
<table>
<thead>
<tr>
<th>Operation</th>
<th>Since</th>
</tr>
</thead>
<tbody>
<tr>
<td>Sequential scan, aggregates</td>
<td>PostgreSQL 9.6</td>
</tr>
<tr>
<td>B-tree index scan, bitmap scan, merge join</td>
<td>10</td>
</tr>
<tr>
<td>Shared hash join, B-tree <code>CREATE INDEX</code>, <code>Append</code></td>
<td>11</td>
</tr>
<tr>
<td><code>VACUUM (PARALLEL n)</code> on indexes</td>
<td>13</td>
</tr>
<tr>
<td><code>SELECT DISTINCT</code></td>
<td>15</td>
</tr>
<tr>
<td><code>FULL</code> and <code>RIGHT</code> hash joins</td>
<td>16</td>
</tr>
<tr>
<td>BRIN <code>CREATE INDEX</code></td>
<td>17</td>
</tr>
<tr>
<td>GIN <code>CREATE INDEX</code> (JSONB, full-text search)</td>
<td>18</td>
</tr>
<tr>
<td>Autovacuum of indexes, TID range scans</td>
<td><strong>19</strong></td>
</tr>
</tbody>
</table>
<h2>The settings that matter</h2>
<table>
<thead>
<tr>
<th>Setting</th>
<th>Default</th>
<th>Role</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>max_worker_processes</code></td>
<td>8</td>
<td>cap on all of the server's background processes</td>
</tr>
<tr>
<td><code>max_parallel_workers</code></td>
<td>8</td>
<td>cap on parallel workers running at the same time</td>
</tr>
<tr>
<td><code>max_parallel_workers_per_gather</code></td>
<td>2</td>
<td>workers per Gather node, so per query</td>
</tr>
<tr>
<td><code>max_parallel_maintenance_workers</code></td>
<td>2</td>
<td>workers for <code>CREATE INDEX</code> and <code>VACUUM</code></td>
</tr>
<tr>
<td><code>min_parallel_table_scan_size</code></td>
<td>8 MB</td>
<td>below this, no parallel table scan</td>
</tr>
<tr>
<td><code>parallel_setup_cost</code></td>
<td>1000</td>
<td>estimated cost of starting the workers</td>
</tr>
<tr>
<td><code>parallel_tuple_cost</code></td>
<td>0.1</td>
<td>estimated cost of passing one row to the leader</td>
</tr>
</tbody>
</table>
<p>The number of workers grows with table size: one more each time the table triples, capped by <code>max_parallel_workers_per_gather</code>. To force a value on a large table:</p>
<pre><code class="language-sql">ALTER TABLE orders SET (parallel_workers = 6);
</code></pre>
<p>And for a one-off job, raise it in the session only:</p>
<pre><code class="language-sql">SET max_parallel_workers_per_gather = 6;
SET max_parallel_maintenance_workers = 4;
CREATE INDEX idx_orders_payload ON orders USING gin (payload);
</code></pre>
<h2>When PostgreSQL refuses to go parallel</h2>
<ul>
<li><strong>Writes</strong>: <code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code> and <code>MERGE</code> are not parallelised. A useful exception: the read part of <code>CREATE TABLE ... AS SELECT</code> and <code>REFRESH MATERIALIZED VIEW</code> can be.</li>
<li><strong><code>PARALLEL UNSAFE</code> functions</strong>: by default, a user-defined function is considered unsafe. If the query uses one, the whole plan stays serial. Mark as <code>PARALLEL SAFE</code> the functions that really are.</li>
<li><strong>Cursors</strong>, and queries run from some contexts (a function called row by row, for example).</li>
<li><strong>Small tables</strong>: below <code>min_parallel_table_scan_size</code>, starting workers costs more than they save.</li>
<li><strong>No room left</strong>: if all workers are already busy, the query runs with fewer workers, or alone.</li>
</ul>
<h2>OLTP or reporting: getting the dose right</h2>
<p>Parallelism is built for <strong>large reads</strong>: reporting, exports, end-of-day checks, batch jobs. For a transactional API with hundreds of small queries per second, it brings nothing and can even hurt: each parallel query ties up several processes.</p>
<p>My rule of thumb:</p>
<ul>
<li><strong>transactional</strong> database: keep <code>max_parallel_workers_per_gather</code> low (2, or even 0) and rely on good indexes;</li>
<li><strong>analytical</strong> queries or batch jobs: raise the value for the session, role or database that runs them (<code>ALTER ROLE reporting SET max_parallel_workers_per_gather = 6</code>);</li>
<li>in every case, <code>max_parallel_workers</code> should not exceed the number of cores really available.</li>
</ul>
<h2>PostgreSQL 18: asynchronous I/O</h2>
<p>PostgreSQL 18 introduces an <strong>asynchronous I/O</strong> subsystem: instead of waiting for each disk read one after the other, the server issues several at once. It is not query parallelism, but the two complement each other: workers spend less time waiting on storage, especially on cloud disks with variable latency. The <code>io_method</code> setting chooses the mechanism (<code>worker</code> by default, <code>io_uring</code> on Linux, or <code>sync</code> for the old behaviour).</p>
<p>PostgreSQL 18 also adds <strong>parallel builds for GIN indexes</strong>, widely used for JSONB and full-text search. They join B-tree and BRIN indexes.</p>
<h2>PostgreSQL 19: maintenance goes parallel</h2>
<p>PostgreSQL 19 brings parallelism to maintenance and refines the rest:</p>
<ul>
<li><strong>Parallel autovacuum</strong>: autovacuum can process a table's indexes with several workers. The cap is set with <code>autovacuum_max_parallel_workers</code> and, per table, with the <code>autovacuum_parallel_workers</code> storage parameter. A new scoring system also decides which tables to process first.</li>
<li><strong>Parallel TID range scans</strong>: useful for slicing a very large table into physical chunks.</li>
<li><strong>A shared vacuum budget</strong>: the leader and workers of a parallel <code>VACUUM</code> now share the <code>vacuum_cost_limit</code>. Before, each worker had its own budget, so a parallel vacuum could use several times the planned I/O. A consequence to know when upgrading: a parallel <code>VACUUM</code> with cost-based delay may run <strong>slower</strong> than before.</li>
<li><strong>I/O workers that adapt</strong>: with <code>io_method = worker</code>, their number now varies automatically between <code>io_min_workers</code> and <code>io_max_workers</code>. The old <code>io_workers</code> setting is removed: take it out of your configuration files before upgrading.</li>
<li><strong>More visibility</strong>: <code>EXPLAIN (ANALYZE, IO)</code> shows asynchronous I/O activity, and <code>VACUUM (VERBOSE)</code> reports the memory and parallelism used.</li>
</ul>
<h2>My checklist</h2>
<ol>
<li>Read the plan with <code>EXPLAIN (ANALYZE, BUFFERS)</code>: is there a <code>Gather</code>? How many workers were launched?</li>
<li>Check that the functions used are <code>PARALLEL SAFE</code>.</li>
<li>Tune parallelism <strong>per workload</strong> (role, session) rather than globally.</li>
<li>Keep <code>max_parallel_workers</code> below the number of cores, taking concurrent connections into account.</li>
<li>Before moving to 19: remove <code>io_workers</code>, time your parallel <code>VACUUM</code> runs, and enable parallel autovacuum on large, heavily indexed tables.</li>
</ol>
<h2>In short</h2>
<ul>
<li>Parallelism splits a large read between a leader and workers, collected by a Gather node.</li>
<li>It serves reporting and batch jobs, not small transactional queries.</li>
<li>The key settings: <code>max_parallel_workers_per_gather</code>, <code>max_parallel_workers</code> and per-table <code>parallel_workers</code>.</li>
<li>PostgreSQL 18 adds asynchronous I/O and parallel GIN indexes; PostgreSQL 19 makes autovacuum parallel and scales the number of I/O workers on its own.</li>
</ul>
`,
};
