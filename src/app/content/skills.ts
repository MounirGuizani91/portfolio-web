// Compétences affichées dans la carte du hero (page d'accueil).
// Source : rubrique « Compétences » du CV, complétée de ce qui est utilisé sur ce site.

export interface SkillGroup {
  readonly name: string;
  readonly items: readonly string[];
}

export interface SkillArea {
  readonly id: string;
  readonly label: string;
  readonly kind: string;
  readonly summary: string;
  readonly groups: readonly SkillGroup[];
}

export const SKILL_AREAS_FR: readonly SkillArea[] = [
  {
    id: 'java',
    label: 'Java',
    kind: 'backend · spring',
    summary: 'Mon cœur de métier depuis dix ans, de Java 7 à Java 25 : microservices, batchs à forte volumétrie et API.',
    groups: [
      { name: 'Langage', items: ['Java 25', 'Java 21', 'Java 17', 'JEE'] },
      {
        name: 'Écosystème Spring',
        items: [
          'Spring Boot',
          'Spring MVC',
          'Spring Security',
          'Spring Batch',
          'Spring Cloud',
          'Spring WebFlux',
          'Spring Data',
          'Spring AI',
        ],
      },
      { name: 'Persistance et tests', items: ['JPA', 'Hibernate', 'JUnit', 'Mockito', 'Gherkin'] },
    ],
  },
  {
    id: 'front',
    label: 'Front-end',
    kind: 'angular',
    summary: 'Des interfaces Angular modernes, du formulaire métier complexe au site prérendu comme celui-ci.',
    groups: [
      { name: 'Framework', items: ['Angular 20', 'Angular 17', 'Signals', 'SSR / prérendu'] },
      { name: 'Langages', items: ['TypeScript', 'HTML5', 'CSS3', 'GraphQL'] },
    ],
  },
  {
    id: 'devops',
    label: 'DevOps',
    kind: 'ci/cd · k8s',
    summary: 'Du commit à la prod sans clic manuel : pipelines, images, orchestration.',
    groups: [
      { name: 'CI/CD', items: ['Jenkins', 'GitLab CI', 'GitHub Actions', 'Bamboo'] },
      { name: 'Conteneurs', items: ['Docker', 'Kubernetes', 'Helm'] },
      { name: 'Build et code', items: ['Maven', 'Git', 'Shell'] },
    ],
  },
  {
    id: 'data',
    label: 'Data',
    kind: 'sql · nosql',
    summary: 'Le bon stockage pour chaque besoin, du relationnel transactionnel au clé-valeur serverless.',
    groups: [
      { name: 'SQL', items: ['PostgreSQL', 'Oracle', 'MySQL', 'SQL Server', 'RDS Aurora', 'PL/SQL'] },
      { name: 'NoSQL', items: ['MongoDB', 'DynamoDB', 'Redis'] },
      { name: 'Messaging', items: ['RabbitMQ', 'SQS'] },
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud AWS',
    kind: 'lambda · events',
    summary: 'Architectures serverless et event-driven sur AWS, entièrement décrites en infrastructure as code.',
    groups: [
      { name: 'Calcul', items: ['Lambda', 'Lambda Authorizer', 'ECS', 'EKS'] },
      { name: 'Orchestration et événements', items: ['Step Functions', 'EventBridge', 'SQS', 'SES'] },
      { name: 'Données et réseau', items: ['RDS Aurora', 'DynamoDB', 'S3', 'CloudFront', 'API Gateway'] },
      { name: 'Exploitation', items: ['CloudWatch', 'IAM', 'OIDC GitHub Actions'] },
    ],
  },
  {
    id: 'craft',
    label: 'Craft',
    kind: 'tdd · bdd · ddd',
    summary:
      "Software craftsmanship : du code qui se lit, se teste et se change sans peur. Les tests guident la conception, le métier guide le modèle.",
    groups: [
      { name: 'Piloter par les tests', items: ['TDD', 'BDD', 'Gherkin', 'Cucumber', 'JUnit', 'Mockito'] },
      { name: 'Concevoir', items: ['DDD', 'Clean Architecture', 'Design Patterns', 'SOLID'] },
      { name: 'Entretenir', items: ['Refactoring', 'Revue de code', 'Code legacy'] },
    ],
  },
  {
    id: 'iac',
    label: 'IaC',
    kind: 'infra as code',
    summary: "Toute l'infrastructure décrite en code, versionnée et déployée par pipeline : zéro clic dans la console.",
    groups: [
      { name: 'Outils', items: ['Terraform', 'Terragrunt'] },
      {
        name: 'Pratiques',
        items: ['Modules réutilisables', 'State distant S3 + verrou', 'Environnements dev / prod', 'Détection de dérive', 'Plan en PR, apply validé'],
      },
    ],
  },
  {
    id: 'agile',
    label: 'Agile',
    kind: 'safe · scrum',
    summary: 'Développeur et Scrum Master : j\'aide les équipes à livrer souvent, proprement et sans héroïsme.',
    groups: [
      { name: 'Méthodes', items: ['SAFe', 'Scrum', 'Kanban'] },
      { name: 'Rôle', items: ['Scrum Master'] },
      { name: 'Cérémonies', items: ['Daily', 'Refinement', 'Planning Poker', 'Sprint Review', 'Rétrospective'] },
    ],
  },
];

// Version anglaise : mêmes technos, textes traduits
const EN: Record<string, { label?: string; kind?: string; summary: string; groups: string[] }> = {
  java: {
    kind: 'backend · spring',
    summary: 'My core expertise for ten years, from Java 7 to Java 25: microservices, high-volume batches and APIs.',
    groups: ['Language', 'Spring ecosystem', 'Persistence and testing'],
  },
  front: {
    summary: 'Modern Angular interfaces, from complex business forms to a prerendered site like this one.',
    groups: ['Framework', 'Languages'],
  },
  devops: {
    summary: 'From commit to production without a manual click: pipelines, images, orchestration.',
    groups: ['CI/CD', 'Containers', 'Build and code'],
  },
  data: {
    summary: 'The right storage for each need, from transactional relational to serverless key-value.',
    groups: ['SQL', 'NoSQL', 'Messaging'],
  },
  cloud: {
    summary: 'Serverless, event-driven architectures on AWS, fully described as infrastructure as code.',
    groups: ['Compute', 'Orchestration and events', 'Data and networking', 'Operations'],
  },
  craft: {
    summary: 'Software craftsmanship: code that reads well, is tested and can change without fear. Tests drive the design, the business drives the model.',
    groups: ['Test-driven', 'Design', 'Maintain'],
  },
  iac: {
    summary: 'All the infrastructure described as code, versioned and deployed by pipeline: zero clicks in the console.',
    groups: ['Tools', 'Practices'],
  },
  agile: {
    summary: 'Developer and Scrum Master: I help teams ship often, cleanly and without heroics.',
    groups: ['Methods', 'Role', 'Ceremonies'],
  },
};

const ITEMS_EN: Record<string, string> = {
  'SSR / prérendu': 'SSR / prerendering',
  'Modules réutilisables': 'Reusable modules',
  'State distant S3 + verrou': 'Remote S3 state + locking',
  'Environnements dev / prod': 'dev / prod environments',
  'Détection de dérive': 'Drift detection',
  'Plan en PR, apply validé': 'Plan on PR, approved apply',
  'Rétrospective': 'Retrospective',
  'Revue de code': 'Code review',
  'Code legacy': 'Legacy code',
};

export const SKILL_AREAS_EN: readonly SkillArea[] = SKILL_AREAS_FR.map((area) => {
  const t = EN[area.id];
  return {
    ...area,
    label: t.label ?? area.label,
    kind: t.kind ?? area.kind,
    summary: t.summary,
    groups: area.groups.map((g, i) => ({
      ...g,
      name: t.groups[i] ?? g.name,
      items: g.items.map((item) => ITEMS_EN[item] ?? item),
    })),
  };
});
