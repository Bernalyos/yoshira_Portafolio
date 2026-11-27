export type Lang = 'es' | 'en';

export interface ProjectItem {
  id: string;
  title: string;
  period: string;
  role: Record<Lang, string>;
  category: 'microservices' | 'fullstack' | 'architecture';
  architectureBadge: string;
  summary: Record<Lang, string>;
  highlights: Record<Lang, string[]>;
  stack: string[];
  demoUrl?: string;
  repoUrl: string;
  repoLabel: Record<Lang, string>;
  featured?: boolean;
}

export interface ArchitecturePattern {
  id: 'hexagonal' | 'clean' | 'microservices';
  label: Record<Lang, string>;
  tagline: Record<Lang, string>;
  description: Record<Lang, string>;
  stackUsed: string[];
  layers: {
    name: Record<Lang, string>;
    role: Record<Lang, string>;
    examples: string[];
    tone: 'core' | 'port' | 'adapter';
  }[];
  codeTitle: string;
  codeSnippet: string;
}

export interface TimelineEntry {
  id: string;
  type: 'work' | 'education';
  period: string;
  title: Record<Lang, string>;
  organization: string;
  location: string;
  bullets: Record<Lang, string[]>;
  tags: string[];
}

export interface SkillGroup {
  id: string;
  label: Record<Lang, string>;
  description: Record<Lang, string>;
  items: { name: string; highlight?: boolean }[];
}

export const PROFILE = {
  fullName: 'Yoshira Skarleth Barros Bernal',
  shortName: 'Yoshira Barros',
  initials: 'YB',
  email: 'barrosyoshira@gmail.com',
  phoneDisplay: '+57 314 609 1067',
  phoneHref: 'tel:+573146091067',
  whatsappHref: 'https://wa.me/573146091067',
  location: 'Barranquilla, Colombia',
  githubUrl: 'https://github.com/Bernalyos',
  githubHandle: 'github.com/Bernalyos',
  linkedinUrl: 'https://www.linkedin.com/in/yoshira-barros',
  linkedinHandle: 'linkedin.com/in/yoshira-barros',
};

export const UI_COPY: Record<
  Lang,
  {
    nav: {
      about: string;
      architecture: string;
      projects: string;
      experience: string;
      skills: string;
      contact: string;
    };
    hero: {
      availability: string;
      eyebrow: string;
      headlineLead: string;
      headlineItalic: string;
      headlineEnd: string;
      subheadline: string;
      ctaProjects: string;
      ctaContact: string;
      ctaGithub: string;
      pillars: { label: string; value: string; detail: string }[];
    };
    about: {
      kicker: string;
      title: string;
      paragraphs: string[];
      traitsTitle: string;
      traits: { title: string; detail: string }[];
      credentials: { label: string; value: string }[];
    };
    architecture: {
      kicker: string;
      title: string;
      subtitle: string;
      layersHeading: string;
      snippetHeading: string;
    };
    projects: {
      kicker: string;
      title: string;
      subtitle: string;
      filters: { id: 'all' | 'architecture' | 'microservices' | 'fullstack'; label: string }[];
      liveDemo: string;
    };
    experience: {
      kicker: string;
      title: string;
      subtitle: string;
      workLabel: string;
      eduLabel: string;
    };
    skills: {
      kicker: string;
      title: string;
      subtitle: string;
      languagesTitle: string;
      languages: { name: string; level: string }[];
      softTitle: string;
      softSkills: string[];
    };
    contact: {
      kicker: string;
      title: string;
      subtitle: string;
      copyEmail: string;
      copiedEmail: string;
      directChannels: string;
      formTitle: string;
      nameLabel: string;
      namePlaceholder: string;
      companyLabel: string;
      companyPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      sendButton: string;
      formHint: string;
    };
    footer: {
      builtWith: string;
      rights: string;
    };
  }
> = {
  es: {
    nav: {
      about: 'Perfil',
      architecture: 'Arquitectura',
      projects: 'Proyectos',
      experience: 'Trayectoria',
      skills: 'Stack',
      contact: 'Contacto',
    },
    hero: {
      availability: 'Disponible para proyectos y equipos Backend / Full Stack',
      eyebrow: 'DESARROLLADORA DE SOFTWARE · BACKEND & FULL STACK',
      headlineLead: 'Yoshira Barros — ',
      headlineItalic: 'Arquitecturas limpias',
      headlineEnd: ' y desarrollo Backend escalable.',
      subheadline:
        'Desarrolladora de Software Junior con enfoque Backend y Tecnóloga en Gestión de Redes de Datos (Cisco CCNA). Experiencia en el diseño e implementación de APIs REST, Arquitectura Hexagonal, Clean Architecture, Java Spring Boot, PHP Laravel, Angular y Docker.',
      ctaProjects: 'Ver proyectos',
      ctaContact: 'Contactar',
      ctaGithub: 'GitHub',
      pillars: [
        {
          label: 'Especialidad Backend',
          value: 'Java Spring Boot · PHP Laravel · Node.js',
          detail: 'Diseño de APIs RESTful, microservicios y reglas de negocio desacopladas.',
        },
        {
          label: 'Arquitectura de Software',
          value: 'Hexagonal · Clean Architecture · SOLID',
          detail: 'Código mantenible, testeable e independiente del framework.',
        },
        {
          label: 'Infraestructura & Datos',
          value: 'Docker · Cisco CCNA · SQL',
          detail: 'Contenedores, PostgreSQL, MySQL, Databricks y entornos Linux.',
        },
      ],
    },
    about: {
      kicker: '01 / PERFIL PROFESIONAL',
      title: 'Precisión técnica, criterio arquitectónico y pasión por construir.',
      paragraphs: [
        'Soy Yoshira Skarleth Barros Bernal, Desarrolladora de Software Junior con enfoque en Backend. Soy Tecnóloga en Gestión de Redes de Datos graduada del SENA y cuento además con certificación Cisco CCNA.',
        'En desarrollo backend he implementado Arquitectura Hexagonal y Clean Architecture utilizando Java y Spring Boot, logrando separar la lógica de negocio de la infraestructura. También he ampliado mi stack aprendiendo PHP y Laravel, junto con Angular para frontend, Docker para contenerización y Git/GitHub para trabajo colaborativo.',
        'Mi experiencia como Aprendiz IT en Cummins Norte de Colombia me dio base real en entorno empresarial: consultas SQL en Databricks, tableros en Power BI, soporte a scripts JavaScript en Oracle NetSuite, administración de redes en Linux y trabajo ágil bajo Scrum.',
      ],
      traitsTitle: 'Lo que aporto a tu equipo de ingeniería',
      traits: [
        {
          title: 'Visión End-to-End',
          detail: 'Desde el modelo de datos y la red (CCNA/Linux) hasta el endpoint y la interfaz en Angular.',
        },
        {
          title: 'Código Desacoplado',
          detail: 'Dominio separado de frameworks con Puertos, Adaptadores y principios SOLID.',
        },
        {
          title: 'Determinación y Ejecución',
          detail: 'Comunicación asertiva, aprendizaje autónomo acelerado y foco en entregas reales.',
        },
      ],
      credentials: [
        { label: 'Ubicación', value: 'Barranquilla, CO (Remoto / Presencial)' },
        { label: 'Título Tecnológico', value: 'Tecnóloga en Gestión de Redes · SENA' },
        { label: 'Certificación', value: 'Cisco CCNA' },
      ],
    },
    architecture: {
      kicker: '02 / ARQUITECTURA & CRITERIO TÉCNICO',
      title: 'Cómo diseño software preparado para producción.',
      subtitle:
        'Más allá de escribir endpoints: estructuro el negocio para aislarlo de los detalles de infraestructura, reducir deuda técnica y facilitar pruebas.',
      layersHeading: 'Capas y flujo de dependencias',
      snippetHeading: 'Estructura de módulos aplicada',
    },
    projects: {
      kicker: '03 / PROYECTOS DESTACADOS',
      title: 'Sistemas reales, impacto tangible.',
      subtitle:
        'Una selección de proyectos desarrollados en equipos ágiles y arquitectura empresarial, con demos en producción y código versionado.',
      filters: [
        { id: 'all', label: 'Todos' },
        { id: 'microservices', label: 'Microservicios' },
        { id: 'fullstack', label: 'Full Stack' },
        { id: 'architecture', label: 'Java · Hexagonal' },
      ],
      liveDemo: 'Ver Demo en Vivo',
    },
    experience: {
      kicker: '04 / EXPERIENCIA & FORMACIÓN',
      title: 'Base corporativa en datos, redes y desarrollo.',
      subtitle:
        'Combinación de experiencia real en entorno empresarial con formación intensiva en desarrollo Full Stack e infraestructura.',
      workLabel: 'Experiencia Profesional',
      eduLabel: 'Formación & Certificaciones',
    },
    skills: {
      kicker: '05 / ARSENAL TECNOLÓGICO',
      title: 'Herramientas que domino para resolver problemas reales.',
      subtitle:
        'Stack orientado al rendimiento en backend, persistencia confiable, interfaces modernas en Angular y despliegue con contenedores.',
      languagesTitle: 'Idiomas',
      languages: [
        { name: 'Español', level: 'Nativo' },
        { name: 'Inglés', level: 'A2 · Lectura técnica' },
      ],
      softTitle: 'Fortalezas Profesionales',
      softSkills: [
        'Comunicación asertiva',
        'Resolución de problemas',
        'Trabajo en equipo (Scrum)',
        'Aprendizaje autónomo',
        'Adaptabilidad técnica',
      ],
    },
    contact: {
      kicker: '06 / CONTACTO DIRECTO',
      title: 'Conectemos para tu próximo proyecto o equipo de desarrollo.',
      subtitle:
        'Disponible para posiciones Backend Developer o Full Stack Developer en modalidad presencial o remota.',
      copyEmail: 'Copiar correo',
      copiedEmail: '¡Correo copiado!',
      directChannels: 'Canales directos',
      formTitle: 'Envíame un mensaje rápido',
      nameLabel: 'Tu nombre',
      namePlaceholder: 'Ej. Laura Martínez — Tech Lead',
      companyLabel: 'Empresa / Equipo',
      companyPlaceholder: 'Ej. Fintech Colombia',
      messageLabel: '¿En qué proyecto o rol te gustaría que conversemos?',
      messagePlaceholder: 'Cuéntame sobre el reto técnico o la vacante Backend / Full Stack...',
      sendButton: 'Abrir en mi cliente de correo',
      formHint: 'Sin intermediarios: abre tu correo con el mensaje listo para enviar.',
    },
    footer: {
      builtWith: 'Diseñado y construido en Angular · Despliegue estático listo para Vercel, Netlify y GitHub Pages.',
      rights: 'Yoshira Skarleth Barros Bernal · Barranquilla, Colombia',
    },
  },
  en: {
    nav: {
      about: 'Profile',
      architecture: 'Architecture',
      projects: 'Projects',
      experience: 'Experience',
      skills: 'Stack',
      contact: 'Contact',
    },
    hero: {
      availability: 'Available for Backend & Full Stack roles',
      eyebrow: 'SOFTWARE DEVELOPER · BACKEND & FULL STACK',
      headlineLead: 'Yoshira Barros — ',
      headlineItalic: 'Clean architectures',
      headlineEnd: ' and scalable Backend systems.',
      subheadline:
        'Backend-focused Junior Software Developer & Network Data Management Technologist (Cisco CCNA). Experienced in REST APIs, Hexagonal & Clean Architecture, Java Spring Boot, PHP Laravel, Angular, and Docker.',
      ctaProjects: 'View projects',
      ctaContact: 'Contact me',
      ctaGithub: 'GitHub',
      pillars: [
        {
          label: 'Backend Specialty',
          value: 'Java Spring Boot · PHP Laravel · Node.js',
          detail: 'RESTful APIs, microservices, and decoupled business logic.',
        },
        {
          label: 'Software Architecture',
          value: 'Hexagonal · Clean Architecture · SOLID',
          detail: 'Maintainable, testable, and framework-independent codebases.',
        },
        {
          label: 'Infra & Data',
          value: 'Docker · Cisco CCNA · SQL',
          detail: 'Containers, PostgreSQL, MySQL, Databricks, and Linux environments.',
        },
      ],
    },
    about: {
      kicker: '01 / PROFESSIONAL PROFILE',
      title: 'Technical precision, architectural judgment, and drive to build.',
      paragraphs: [
        'I am Yoshira Skarleth Barros Bernal, a Junior Software Developer focused on Backend engineering. I hold a Technology degree in Network Data Management from SENA and also hold a Cisco CCNA certification.',
        'In backend development, I have implemented Hexagonal Architecture and Clean Architecture using Java and Spring Boot to decouple business logic from infrastructure. I have also expanded my backend toolkit with PHP and Laravel, alongside Angular for frontend, Docker for containers, and Git/GitHub workflows.',
        'My IT Apprenticeship at Cummins Norte de Colombia gave me real enterprise exposure: Databricks SQL queries, Power BI dashboards, Oracle NetSuite JavaScript scripts, Linux network support, and Scrum teamwork.',
      ],
      traitsTitle: 'What I bring to your engineering team',
      traits: [
        {
          title: 'End-to-End Perspective',
          detail: 'From data modeling and networking (CCNA/Linux) to REST APIs and Angular interfaces.',
        },
        {
          title: 'Decoupled Codebases',
          detail: 'Business domain isolated from frameworks via Ports, Adapters, and SOLID principles.',
        },
        {
          title: 'Ownership & Execution',
          detail: 'Assertive communication, fast autonomous learning, and focus on production delivery.',
        },
      ],
      credentials: [
        { label: 'Location', value: 'Barranquilla, CO (Remote / On-site)' },
        { label: 'Degree', value: 'Network Data Management Technologist · SENA' },
        { label: 'Certification', value: 'Cisco CCNA' },
      ],
    },
    architecture: {
      kicker: '02 / ARCHITECTURE & ENGINEERING CRAFT',
      title: 'How I structure production-ready software.',
      subtitle:
        'Beyond writing endpoints: I isolate business rules from infrastructure details to cut technical debt and keep every module testable.',
      layersHeading: 'Layers & dependency flow',
      snippetHeading: 'Applied module layout',
    },
    projects: {
      kicker: '03 / FEATURED PROJECTS',
      title: 'Real systems, tangible impact.',
      subtitle:
        'Selected projects built in agile teams and enterprise-style architectures, with live deployments and version-controlled code.',
      filters: [
        { id: 'all', label: 'All' },
        { id: 'microservices', label: 'Microservices' },
        { id: 'fullstack', label: 'Full Stack' },
        { id: 'architecture', label: 'Java · Hexagonal' },
      ],
      liveDemo: 'Live Demo',
    },
    experience: {
      kicker: '04 / EXPERIENCE & EDUCATION',
      title: 'Enterprise foundation in data, networks, and software.',
      subtitle:
        'Combining real corporate IT experience with intensive Full Stack software engineering and network administration training.',
      workLabel: 'Professional Experience',
      eduLabel: 'Education & Certifications',
    },
    skills: {
      kicker: '05 / TECH STACK',
      title: 'Tools I use to solve real engineering problems.',
      subtitle:
        'Focused on backend reliability, relational & NoSQL persistence, modern Angular UIs, and containerized delivery.',
      languagesTitle: 'Languages',
      languages: [
        { name: 'Spanish', level: 'Native' },
        { name: 'English', level: 'A2 · Technical reading' },
      ],
      softTitle: 'Core Strengths',
      softSkills: [
        'Assertive communication',
        'Problem solving',
        'Scrum teamwork',
        'Autonomous learning',
        'Technical adaptability',
      ],
    },
    contact: {
      kicker: '06 / DIRECT CONTACT',
      title: 'Looking for a backend developer with drive and solid fundamentals?',
      subtitle:
        'Ready to join engineering teams that value clean code, thoughtful architecture, and ownership from day one.',
      copyEmail: 'Copy email',
      copiedEmail: 'Email copied!',
      directChannels: 'Direct channels',
      formTitle: 'Send a quick message',
      nameLabel: 'Your name',
      namePlaceholder: 'e.g. Laura Martinez — Tech Lead',
      companyLabel: 'Company / Team',
      companyPlaceholder: 'e.g. Fintech Colombia',
      messageLabel: 'Which role or project would you like to discuss?',
      messagePlaceholder: 'Tell me about your technical team or Backend / Full Stack opening...',
      sendButton: 'Open in email client',
      formHint: 'Zero friction: opens your email app with everything pre-filled.',
    },
    footer: {
      builtWith: 'Designed & built in Angular · Static build ready for Vercel, Netlify & GitHub Pages.',
      rights: 'Yoshira Skarleth Barros Bernal · Barranquilla, Colombia',
    },
  },
};

export const ARCHITECTURE_PATTERNS: ArchitecturePattern[] = [
  {
    id: 'hexagonal',
    label: {
      es: 'Arquitectura Hexagonal',
      en: 'Hexagonal Architecture',
    },
    tagline: {
      es: 'Puertos y Adaptadores · Java & Spring Boot',
      en: 'Ports & Adapters · Java & Spring Boot',
    },
    description: {
      es: 'Implementada con Java y Spring Boot: el núcleo del negocio no depende de la base de datos ni del controlador HTTP. Toda comunicación pasa por contratos (Puertos) implementados por Adaptadores intercambiables.',
      en: 'Implemented with Java and Spring Boot: the business core does not depend on the database or HTTP layer. All communication flows through Port interfaces implemented by swappable Adapters.',
    },
    stackUsed: ['Java', 'Spring Boot', 'Ports & Adapters', 'JPA / Repository', 'Git / GitHub'],
    layers: [
      {
        name: { es: '1. Dominio Puro (Core)', en: '1. Pure Domain (Core)' },
        role: {
          es: 'Entidades, reglas de negocio y puertos de entrada/salida sin anotaciones de framework.',
          en: 'Entities, business rules, and input/output ports with zero framework annotations.',
        },
        examples: ['Incident.java', 'IncidentRepositoryPort.java'],
        tone: 'core',
      },
      {
        name: { es: '2. Aplicación (Casos de Uso)', en: '2. Application (Use Cases)' },
        role: {
          es: 'Orquesta flujos de negocio consumiendo únicamente interfaces (Ports) mediante inyección.',
          en: 'Orchestrates business workflows consuming only Port interfaces via dependency injection.',
        },
        examples: ['CreateIncidentUseCase.java', 'IncidentService.java'],
        tone: 'port',
      },
      {
        name: { es: '3. Infraestructura (Adaptadores)', en: '3. Infrastructure (Adapters)' },
        role: {
          es: 'Controladores REST de Spring Boot, adaptadores JPA, entidades ORM y clientes externos.',
          en: 'Spring Boot REST Controllers, JPA repository adapters, ORM entities, and external clients.',
        },
        examples: ['IncidentRestController.java', 'JpaIncidentAdapter.java'],
        tone: 'adapter',
      },
    ],
    codeTitle: 'src/main/java/com/app/ (Java + Spring Boot Hexagonal)',
    codeSnippet: `├── domain/
│   ├── model/Incident.java
│   └── port/in/CreateIncidentUseCase.java
│   └── port/out/IncidentRepositoryPort.java
├── application/
│   └── service/CreateIncidentService.java
└── infrastructure/
    ├── adapter/in/web/IncidentController.java
    └── adapter/out/persistence/JpaIncidentAdapter.java`,
  },
  {
    id: 'clean',
    label: {
      es: 'Arquitectura Limpia',
      en: 'Clean Architecture',
    },
    tagline: {
      es: 'Regla de Dependencia · SOLID & Desacoplamiento',
      en: 'Dependency Rule · SOLID & Decoupling',
    },
    description: {
      es: 'Las dependencias apuntan siempre hacia adentro: los frameworks, ORM y vistas dependen de las políticas de alto nivel, nunca al revés. Ideal para mantener proyectos escalables a largo plazo.',
      en: 'Dependencies always point inward: frameworks, ORMs, and UI layers depend on high-level business policies, never the reverse. Built for long-term maintainability.',
    },
    stackUsed: ['Java', 'Spring Boot', 'SOLID', 'DTOs & Mappers', 'PostgreSQL'],
    layers: [
      {
        name: { es: 'Entidades & Reglas Empresariales', en: 'Entities & Enterprise Rules' },
        role: {
          es: 'Modelos y validaciones invariantes independientes del framework.',
          en: 'Framework-agnostic models and invariant validations.',
        },
        examples: ['IncidentEntity', 'UserPolicy'],
        tone: 'core',
      },
      {
        name: { es: 'Casos de Uso & Interfaces', en: 'Use Cases & Gateways' },
        role: {
          es: 'Contratos claros de entrada/salida con DTOs para evitar filtrar entidades.',
          en: 'Explicit input/output DTOs preventing domain entity leakage.',
        },
        examples: ['RegisterEventDTO', 'EventGateway'],
        tone: 'port',
      },
      {
        name: { es: 'Frameworks, DB & Web (Angular / API)', en: 'Frameworks, DB & Web' },
        role: {
          es: 'Detalles reemplazables: rutas REST, vistas Angular y motores SQL.',
          en: 'Replaceable details: REST routes, Angular views, and SQL engines.',
        },
        examples: ['REST Controllers', 'PostgreSQL / MySQL', 'Angular UI'],
        tone: 'adapter',
      },
    ],
    codeTitle: 'Dependency Rule · Inward Flow',
    codeSnippet: `[ Angular / HTTP Request ]
          │
          ▼  (DTO)
[ Interface Adapter / Controller ]
          │
          ▼  (Input Port)
[ Application Use Case ] ──▶ [ Output Port ] ◀── [ JPA / SQL Adapter ]
          │
          ▼
[ Domain Entities & Invariants ]`,
  },
  {
    id: 'microservices',
    label: {
      es: 'Microservicios & Docker',
      en: 'Microservices & Docker',
    },
    tagline: {
      es: 'Arquitectura Políglota · Vortex Incident',
      en: 'Polyglot Architecture · Vortex Incident',
    },
    description: {
      es: 'Diseño distribuido donde cada lenguaje resuelve lo que mejor hace: consistencia fuerte en Java Spring Boot, procesamiento/ML en Python Flask y automatización en ASP.NET Core, todo orquestado con Docker Compose.',
      en: 'Distributed architecture assigning each runtime to its strength: strong consistency in Java Spring Boot, ML processing in Python Flask, and task scheduling in ASP.NET Core, orchestrated via Docker Compose.',
    },
    stackUsed: ['Java Spring Boot', 'Python Flask', 'ASP.NET Core', 'PostgreSQL', 'Docker Compose'],
    layers: [
      {
        name: { es: 'Cliente Web & Gateway', en: 'Web Client & Gateway' },
        role: {
          es: 'Frontend desacoplado consumiendo servicios distribuidos vía REST.',
          en: 'Decoupled frontend consuming distributed REST services.',
        },
        examples: ['React Production Build', 'Vercel Edge'],
        tone: 'adapter',
      },
      {
        name: { es: 'Servicios Políglotas de Dominio', en: 'Polyglot Domain Services' },
        role: {
          es: 'Servicios especializados por responsabilidad y rendimiento.',
          en: 'Specialized services aligned to domain throughput and workload.',
        },
        examples: ['Java Spring Boot Core', 'Python Flask ML', 'ASP.NET Core'],
        tone: 'port',
      },
      {
        name: { es: 'Orquestación & Persistencia', en: 'Orchestration & Persistence' },
        role: {
          es: 'Redes aisladas, variables de entorno y PostgreSQL contenerizado.',
          en: 'Isolated container networks, env config, and PostgreSQL storage.',
        },
        examples: ['docker-compose.yml', 'PostgreSQL'],
        tone: 'core',
      },
    ],
    codeTitle: 'docker-compose.yml (Esquema de servicios)',
    codeSnippet: `services:
  core-api:       # Java Spring Boot (Consistencia central)
  ml-inference:   # Python Flask (Procesamiento rápido)
  scheduler-svc:  # ASP.NET Core (Tareas de alto rendimiento)
  postgres-db:    # PostgreSQL (Persistencia relacional)
networks:
  vortex-mesh:    # Red interna aislada entre contenedores`,
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'vortex-incident',
    title: 'Vortex Incident',
    period: '12/2025',
    category: 'microservices',
    architectureBadge: 'Microservicios Políglotas · Docker',
    featured: true,
    role: {
      es: 'Backend Developer · Riwi',
      en: 'Backend Developer · Riwi',
    },
    summary: {
      es: 'Sistema distribuido de nivel empresarial para la gestión de incidentes de alto rendimiento, combinando Java Spring Boot para consistencia de datos, Python Flask para inferencia ML y ASP.NET Core para programación de tareas.',
      en: 'Enterprise-grade distributed incident management system combining Java Spring Boot for core data consistency, Python Flask for fast ML inference, and ASP.NET Core for high-throughput task scheduling.',
    },
    highlights: {
      es: [
        'Implementación y configuración de contenedores con Docker y Docker Compose para despliegue reproducible.',
        'Integración de microservicios en Java Spring Boot, Python Flask y ASP.NET Core.',
        'Gestión de persistencia distribuida con PostgreSQL y apoyo al despliegue del frontend en React.',
      ],
      en: [
        'Configured Docker & Docker Compose containers for reproducible multi-service deployment.',
        'Integrated polyglot microservices built with Java Spring Boot, Python Flask, and ASP.NET Core.',
        'Managed PostgreSQL data layer and supported production React frontend deployment.',
      ],
    },
    stack: ['Java', 'Spring Boot', 'Python Flask', 'ASP.NET Core', 'PostgreSQL', 'Docker', 'React', 'GitHub'],
    demoUrl: 'https://vortex-frontend-react.vercel.app/',
    repoUrl: 'https://github.com/Bernalyos',
    repoLabel: { es: 'Código en GitHub', en: 'GitHub Profile' },
  },
  {
    id: 'artemisa',
    title: 'Artemisa',
    period: '08/2025 – 09/2025',
    category: 'fullstack',
    architectureBadge: 'REST API · Full Stack',
    featured: true,
    role: {
      es: 'Frontend & Backend Developer · Riwi',
      en: 'Frontend & Backend Developer · Riwi',
    },
    summary: {
      es: 'Plataforma web de impacto social desarrollada para brindar un espacio seguro a las mujeres, facilitando acceso a organizaciones de apoyo, gestión de eventos y comunidad.',
      en: 'Social-impact web platform built to provide a safe digital space for women, connecting them with support organizations, event management, and community features.',
    },
    highlights: {
      es: [
        'Desarrollo backend de creación y administración de eventos con Node.js, Express.js y MySQL.',
        'Implementación de carga y gestión de archivos multimedia y endpoints RESTful.',
        'Diseño de base de datos relacional e integración frontend con JavaScript y Tailwind CSS.',
      ],
      en: [
        'Built backend event creation and management endpoints using Node.js, Express.js, and MySQL.',
        'Implemented multimedia file upload/management and REST API communication.',
        'Collaborated on relational database modeling and Tailwind CSS frontend components.',
      ],
    },
    stack: ['Node.js', 'Express.js', 'MySQL', 'REST API', 'JavaScript', 'Tailwind CSS', 'Vite', 'GitHub'],
    demoUrl: 'https://artemisa-one.vercel.app/',
    repoUrl: 'https://github.com/Bernalyos',
    repoLabel: { es: 'Código en GitHub', en: 'GitHub Profile' },
  },
  {
    id: 'java-hexagonal',
    title: 'Arquitectura Hexagonal & Clean · Java Spring Boot',
    period: '2025 – 2026',
    category: 'architecture',
    architectureBadge: 'Hexagonal · Clean Architecture',
    featured: true,
    role: {
      es: 'Backend Developer · Java & Spring Boot',
      en: 'Backend Developer · Java & Spring Boot',
    },
    summary: {
      es: 'Implementación de Arquitectura Hexagonal y Clean Architecture con Java y Spring Boot: separación estricta entre Dominio, Casos de Uso e Infraestructura mediante Puertos y Adaptadores, con control de versiones en Git y GitHub.',
      en: 'Implementation of Hexagonal and Clean Architecture using Java and Spring Boot: strict separation of Domain, Use Cases, and Infrastructure through Ports & Adapters, versioned with Git and GitHub.',
    },
    highlights: {
      es: [
        'Aislamiento de reglas de negocio frente a controladores REST, JPA y dependencias de infraestructura.',
        'Uso de interfaces (Puertos de entrada y salida) e inyección de dependencias para mantener código testeable.',
        'Control de versiones y trabajo colaborativo con ramas y Pull Requests en Git y GitHub.',
      ],
      en: [
        'Isolated business rules from REST controllers, JPA persistence, and infrastructure details.',
        'Applied input/output Port interfaces and dependency injection for testable backend modules.',
        'Structured branching and Pull Request workflows using Git and GitHub.',
      ],
    },
    stack: ['Java', 'Spring Boot', 'Arquitectura Hexagonal', 'Clean Architecture', 'SOLID', 'SQL', 'Git', 'GitHub'],
    repoUrl: 'https://github.com/Bernalyos',
    repoLabel: { es: 'Ver repositorios en GitHub', en: 'Explore GitHub Repos' },
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    id: 'cummins',
    type: 'work',
    period: '03/2024 – 08/2024',
    title: {
      es: 'Aprendiz IT',
      en: 'IT Apprentice',
    },
    organization: 'Cummins Norte de Colombia',
    location: 'Barranquilla, Colombia',
    bullets: {
      es: [
        'Ejecución de consultas SQL en Databricks e integración en tableros dinámicos de Power BI y Excel para análisis de negocio.',
        'Soporte y modificación de scripts JavaScript dentro de Oracle NetSuite.',
        'Administración de redes, soporte técnico a usuarios y elaboración de mapas de calor Wi-Fi usando Fedora y herramientas Linux.',
        'Trabajo colaborativo bajo metodología ágil Scrum.',
      ],
      en: [
        'Executed SQL queries in Databricks and integrated results into dynamic Power BI and Excel dashboards.',
        'Supported and modified JavaScript scripts inside Oracle NetSuite.',
        'Assisted in network administration, user support, and Wi-Fi heatmapping using Fedora and Linux tools.',
        'Collaborated in agile teams following Scrum methodology.',
      ],
    },
    tags: ['SQL', 'Databricks', 'Power BI', 'Oracle NetSuite', 'JavaScript', 'Linux / Fedora', 'Scrum'],
  },
  {
    id: 'riwi',
    type: 'education',
    period: '03/2025 – 05/2026',
    title: {
      es: 'Desarrolladora de Software Full Stack',
      en: 'Full Stack Software Developer',
    },
    organization: 'Riwi',
    location: 'Barranquilla, Colombia',
    bullets: {
      es: [
        'Formación intensiva basada en proyectos reales: APIs REST, microservicios, bases de datos relacionales/NoSQL, Docker y Angular.',
      ],
      en: [
        'Intensive project-based training in REST APIs, microservices, relational/NoSQL databases, Docker, and Angular.',
      ],
    },
    tags: ['Java Spring Boot', 'Angular', 'Node.js', 'Docker', 'PostgreSQL'],
  },
  {
    id: 'sena',
    type: 'education',
    period: '02/2021 – 08/2024',
    title: {
      es: 'Tecnóloga en Gestión de Redes de Datos',
      en: 'Network Data Management Technologist',
    },
    organization: 'SENA',
    location: 'Barranquilla, Colombia',
    bullets: {
      es: [
        'Formación tecnológica en administración de redes de datos, soporte TI y operación de sistemas Windows y Linux.',
      ],
      en: [
        'Technological degree in data network administration, IT support, and Windows/Linux system operations.',
      ],
    },
    tags: ['Redes de Datos', 'Linux', 'Windows', 'Soporte TI'],
  },
  {
    id: 'cisco-ccna',
    type: 'education',
    period: 'Certificación',
    title: {
      es: 'Certificación Cisco CCNA',
      en: 'Cisco CCNA Certification',
    },
    organization: 'Cisco',
    location: 'Certificación Internacional',
    bullets: {
      es: [
        'Certificación en fundamentos de redes, direccionamiento IP, enrutamiento, switching y seguridad básica de infraestructura.',
      ],
      en: [
        'Industry certification covering networking fundamentals, IP addressing, routing, switching, and network security.',
      ],
    },
    tags: ['Cisco CCNA', 'Routing & Switching', 'TCP/IP'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'backend',
    label: { es: 'Backend & Arquitectura', en: 'Backend & Architecture' },
    description: {
      es: 'Mi núcleo técnico: diseño de APIs resilientes, reglas de negocio desacopladas y persistencia eficiente.',
      en: 'My technical core: resilient APIs, decoupled business logic, and reliable persistence.',
    },
    items: [
      { name: 'Java', highlight: true },
      { name: 'Spring Boot', highlight: true },
      { name: 'Arquitectura Hexagonal', highlight: true },
      { name: 'Clean Architecture', highlight: true },
      { name: 'PHP', highlight: true },
      { name: 'Laravel', highlight: true },
      { name: 'Node.js' },
      { name: 'Express.js' },
      { name: 'Python / Flask' },
      { name: 'ASP.NET Core' },
      { name: 'REST APIs' },
      { name: 'Microservicios' },
    ],
  },
  {
    id: 'databases',
    label: { es: 'Bases de Datos & Analítica', en: 'Databases & Analytics' },
    description: {
      es: 'Modelado relacional, consultas complejas y soporte a decisiones con datos reales.',
      en: 'Relational modeling, analytical SQL queries, and business data pipelines.',
    },
    items: [
      { name: 'PostgreSQL', highlight: true },
      { name: 'MySQL', highlight: true },
      { name: 'SQL', highlight: true },
      { name: 'MongoDB' },
      { name: 'Databricks', highlight: true },
      { name: 'Power BI' },
      { name: 'MySQL Workbench' },
    ],
  },
  {
    id: 'frontend',
    label: { es: 'Frontend', en: 'Frontend' },
    description: {
      es: 'Interfaces claras, responsivas y conectadas limpiamente con servicios backend.',
      en: 'Clean, responsive interfaces wired seamlessly to backend services.',
    },
    items: [
      { name: 'Angular', highlight: true },
      { name: 'TypeScript', highlight: true },
      { name: 'JavaScript' },
      { name: 'HTML5' },
      { name: 'CSS3 / SCSS' },
      { name: 'Tailwind CSS' },
      { name: 'React' },
      { name: 'Vite' },
    ],
  },
  {
    id: 'devops',
    label: { es: 'Infraestructura, Redes & Flujo', en: 'Infra, Networking & Workflow' },
    description: {
      es: 'Entornos contenerizados, control de versiones profesional y base certificada en redes.',
      en: 'Containerized workflows, disciplined version control, and certified network engineering.',
    },
    items: [
      { name: 'Git', highlight: true },
      { name: 'GitHub', highlight: true },
      { name: 'Docker', highlight: true },
      { name: 'Docker Compose', highlight: true },
      { name: 'Cisco CCNA', highlight: true },
      { name: 'Linux (Fedora)' },
      { name: 'Windows' },
      { name: 'Oracle NetSuite' },
      { name: 'Postman' },
      { name: 'Scrum' },
    ],
  },
];
