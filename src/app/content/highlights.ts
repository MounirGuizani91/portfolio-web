// Mise en valeur des missions et projets : enjeu métier, défi technique, nature du projet.
// Contenu éditorial bilingue, rattaché par slug au contenu venu de l'API.

type Bilingual<T> = { fr: T; en: T };

export interface MissionHighlights {
  business: Bilingual<string[]>;
  tech: Bilingual<string[]>;
}

export const MISSION_HIGHLIGHTS: Record<string, MissionHighlights> = {
  'migration-full-aws': {
    business: {
      fr: [
        "Sortir d'une infrastructure sur site d'environ 20 000 € par mois au profit d'un coût à l'usage, piloté en FinOps.",
        'Fiabiliser une application cœur de métier à forte volumétrie, sans interruption de service pendant la migration.',
        'Livrer plus vite et plus sûrement grâce à des environnements reproductibles et des pipelines automatisés.',
      ],
      en: [
        'Move off on-premises infrastructure costing about €20,000 a month to pay-per-use costs, managed through FinOps.',
        'Make a high-volume core business application more reliable, with no service interruption during the migration.',
        'Ship faster and more safely thanks to reproducible environments and automated pipelines.',
      ],
    },
    tech: {
      fr: [
        'Transformer des traitements monolithiques en workflows serverless orchestrés (Step Functions, Lambda).',
        'Découpler par événements (EventBridge, SQS) et sécuriser les API avec des Lambda Authorizers.',
        'Décrire 100 % de l’infrastructure en Terraform / Terragrunt et migrer la base vers Aurora.',
      ],
      en: [
        'Turn monolithic processing into orchestrated serverless workflows (Step Functions, Lambda).',
        'Decouple through events (EventBridge, SQS) and secure the APIs with Lambda Authorizers.',
        'Describe 100% of the infrastructure in Terraform / Terragrunt and migrate the database to Aurora.',
      ],
    },
  },
  'societe-generale-refinancement': {
    business: {
      fr: [
        'Le refinancement permet au groupe de mobiliser et de titriser ses créances pour obtenir des liquidités : une fonction critique pour la trésorerie.',
        "Environ 4 millions de créances par jour : chaque retard ou erreur de traitement a un impact direct sur la trésorerie.",
        'Refondre une application legacy sans interrompre la production, au rythme des trains SAFe.',
      ],
      en: [
        'Refinancing lets the group mobilise and securitise its receivables to raise liquidity: a critical treasury function.',
        'About 4 million receivables a day: every delay or processing error directly affects treasury.',
        'Redesign a legacy application without interrupting production, at the pace of SAFe release trains.',
      ],
    },
    tech: {
      fr: [
        'Orchestrer des batchs volumineux entre microservices (Spring Batch, Spring Cloud, RabbitMQ) et optimiser le SQL de masse.',
        'Faire évoluer un calculateur serverless sur AWS (Step Functions, Lambda).',
        'Mettre en place une préproduction complète : Jenkins, Docker, Kubernetes, Vault, Config Server.',
      ],
      en: [
        'Orchestrate large batches across microservices (Spring Batch, Spring Cloud, RabbitMQ) and optimise mass SQL processing.',
        'Evolve a serverless calculator on AWS (Step Functions, Lambda).',
        'Set up a complete pre-production environment: Jenkins, Docker, Kubernetes, Vault, Config Server.',
      ],
    },
  },
  'lcl-banque-digitale': {
    business: {
      fr: [
        'Les canaux digitaux sont la porte d’entrée quotidienne d’environ 6 millions de clients particuliers.',
        'Virements, options carte, paiement mobile : des parcours où chaque incident se voit immédiatement côté client.',
        'Se conformer à la DSP2, obligation réglementaire européenne sur les services de paiement.',
      ],
      en: [
        'Digital channels are the daily entry point for about 6 million retail customers.',
        'Transfers, card options, mobile payment: journeys where every incident is immediately visible to customers.',
        'Comply with PSD2, the European regulatory obligation on payment services.',
      ],
    },
    tech: {
      fr: [
        'Découper un monolithe en microservices (REST, GraphQL) sans casser les parcours existants.',
        'Concevoir l’accès aux données MongoDB avec Spring Data, et moderniser le code legacy de l’authentification et de la signature.',
        'Livrer six projets en Scrum ou Kanban, avec TDD et BDD.',
      ],
      en: [
        'Split a monolith into microservices (REST, GraphQL) without breaking existing journeys.',
        'Design MongoDB data access with Spring Data, and modernise legacy authentication and signature code.',
        'Deliver six projects in Scrum or Kanban, with TDD and BDD.',
      ],
    },
  },
  'viamedis-tiers-payant': {
    business: {
      fr: [
        'Le tiers payant évite aux patients d’avancer leurs frais de santé : la plateforme fait le lien entre professionnels de santé et complémentaires.',
        'Une erreur de traitement se traduit par un remboursement bloqué ou erroné.',
      ],
      en: [
        'Third-party payment spares patients from advancing their healthcare costs: the platform links healthcare professionals and insurers.',
        'A processing error means a blocked or wrong reimbursement.',
      ],
    },
    tech: {
      fr: [
        'Faire évoluer un code legacy en le fiabilisant : refactoring, revue de code, tests.',
        'Couvrir toute la chaîne en équipe de 3 : back-end, front-end et accès aux données SQL Server (Hibernate).',
      ],
      en: [
        'Evolve legacy code while making it more reliable: refactoring, code review, tests.',
        'Cover the whole chain in a team of 3: back-end, front-end and SQL Server data access (Hibernate).',
      ],
    },
  },
  'societe-generale-banque-de-detail': {
    business: {
      fr: [
        'Les clients particuliers et professionnels gèrent leurs bénéficiaires et leurs ordres de paiement en ligne.',
        'Chaque transaction financière doit être traçable de bout en bout, une exigence de contrôle et d’audit.',
      ],
      en: [
        'Personal and business customers manage their beneficiaries and payment orders online.',
        'Every financial transaction must be traceable end to end, a control and audit requirement.',
      ],
    },
    tech: {
      fr: [
        'Concevoir les modules de traçabilité et le modèle de données (MCD, SQL Oracle).',
        'Exposer des web services REST (JAX-RS) et moderniser le code legacy.',
      ],
      en: [
        'Design the traceability modules and the data model (conceptual model, Oracle SQL).',
        'Expose REST web services (JAX-RS) and modernise legacy code.',
      ],
    },
  },
  'rsi-gestion-electronique-dossiers': {
    business: {
      fr: [
        'La GED centralise les dossiers des adhérents et cotisants du régime des indépendants : un service utilisé au quotidien.',
        'Faire évoluer le système sans dégrader la continuité de service.',
      ],
      en: [
        'The EDM system centralises the records of the self-employed scheme’s members and contributors: a service used daily.',
        'Evolve the system without degrading service continuity.',
      ],
    },
    tech: {
      fr: [
        'Développer de nouveaux modules back-end (Spring MVC, Spring Batch, JAX-RS) sur un système en production.',
        'Analyser et résoudre les incidents en support de niveau 2.',
      ],
      en: [
        'Build new back-end modules (Spring MVC, Spring Batch, JAX-RS) on a production system.',
        'Analyse and resolve incidents as level 2 support.',
      ],
    },
  },
};

export type ProjectKind = 'internship' | 'academic' | 'perso';

/** Nature des projets : stage de fin d'études en entreprise, projet académique ou projet personnel. */
const INTERNSHIP = new Set(['ibm-odm-outil-migration', 'orange-customer-care']);
const ACADEMIC = new Set(['tweetalytics', 'knn-content-addressable-network']);

export function projectKind(slug: string): ProjectKind {
  if (INTERNSHIP.has(slug)) return 'internship';
  return ACADEMIC.has(slug) ? 'academic' : 'perso';
}

export const PROJECT_KIND_LABEL: Record<ProjectKind, Bilingual<string>> = {
  internship: { fr: "💼 Stage de fin d'études", en: '💼 Final-year internship' },
  academic: { fr: '🎓 Projet académique', en: '🎓 Academic project' },
  perso: { fr: '⚡ Projet perso', en: '⚡ Personal project' },
};
