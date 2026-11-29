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

export const SKILL_AREAS: readonly SkillArea[] = [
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
    kind: 'ci/cd · conteneurs',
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
    kind: 'serverless · IaC',
    summary: 'Architectures serverless et event-driven sur AWS, entièrement décrites en infrastructure as code.',
    groups: [
      { name: 'Calcul', items: ['Lambda', 'Lambda Authorizer', 'ECS', 'EKS'] },
      { name: 'Orchestration et événements', items: ['Step Functions', 'EventBridge', 'SQS', 'SES'] },
      { name: 'Données et réseau', items: ['RDS Aurora', 'DynamoDB', 'S3', 'CloudFront', 'API Gateway'] },
      { name: 'Exploitation et IaC', items: ['CloudWatch', 'Terraform', 'Terragrunt'] },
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
      { name: 'Craftsmanship', items: ['TDD', 'BDD', 'DDD', 'Design Patterns'] },
    ],
  },
];
