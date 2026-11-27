export type Lang = 'es' | 'en';

export interface ProjectItem {
  id: string;
  title: string;
  period?: string;
  role: Record<Lang, string>;
  category: 'microservices' | 'fullstack' | 'practice';
  architectureBadge: string;
  summary: Record<Lang, string>;
  highlights: Record<Lang, string[]>;
  stack: string[];
  demoUrl?: string;
  repoUrl: string;
  repoLabel: Record<Lang, string>;
}

export interface ArchitecturePattern {
  id: 'hexagonal' | 'apis' | 'docker';
  label: Record<Lang, string>;
  tagline: Record<Lang, string>;
  description: Record<Lang, string>;
  stackUsed: string[];
  layers: {
    name: Record<Lang, string>;
    role: Record<Lang, string>;
    tone: 'core' | 'port' | 'adapter';
  }[];
  practiceTitle: Record<Lang, string>;
  practicePoints: Record<Lang, string[]>;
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
      cardRole: string;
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
      practiceHeading: string;
    };
    projects: {
      kicker: string;
      title: string;
      subtitle: string;
      filters: { id: 'all' | 'microservices' | 'fullstack' | 'practice'; label: string }[];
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
      architecture: 'Criterio Técnico',
      projects: 'Proyectos',
      experience: 'Trayectoria',
      skills: 'Habilidades',
      contact: 'Contacto',
    },
    hero: {
      availability: 'Disponible · Modalidad presencial o remota',
      eyebrow: 'DESARROLLADORA DE SOFTWARE JUNIOR · BACKEND & FULL STACK',
      headlineLead: 'Yoshira Barros — ',
      headlineItalic: 'Desarrollo Backend y Full Stack',
      headlineEnd: ' con base en redes.',
      subheadline:
        'Desarrolladora de Software Junior con enfoque Backend y Full Stack, Tecnóloga en Gestión de Redes de Datos (SENA) y con certificación Cisco CCNA. Trabajo en el desarrollo de APIs REST, bases de datos SQL, contenedores con Docker y buenas prácticas de Arquitectura Hexagonal.',
      cardRole: 'Desarrolladora de Software Junior · Backend & Full Stack',
      ctaProjects: 'Ver proyectos',
      ctaContact: 'Contactar',
      ctaGithub: 'GitHub',
      pillars: [
        {
          label: 'Backend & APIs',
          value: 'Java · Spring Boot · Node.js · PHP / Laravel',
          detail: 'Desarrollo de APIs REST, lógica de negocio y práctica continua en backend.',
        },
        {
          label: 'Arquitectura y Buenas Prácticas',
          value: 'Arquitectura Hexagonal · Git & GitHub',
          detail: 'Separación de dominio, casos de uso e infraestructura aplicada en proyectos.',
        },
        {
          label: 'Datos, Contenedores y Redes',
          value: 'SQL · Docker · Cisco CCNA · Linux',
          detail: 'PostgreSQL, MySQL, Docker Compose, Databricks, Power BI y gestión de redes.',
        },
      ],
    },
    about: {
      kicker: '01 / PERFIL PROFESIONAL',
      title: 'Base técnica en desarrollo web, datos e infraestructura de redes.',
      paragraphs: [
        'Soy Yoshira Skarleth Barros Bernal, Desarrolladora de Software Junior con enfoque Backend y Full Stack. Cuento con título de Tecnóloga en Gestión de Redes de Datos del SENA y certificación Cisco CCNA.',
        'Me enfoco en construir APIs REST claras, trabajar con bases de datos relacionales en SQL (MySQL y PostgreSQL) y aplicar buenas prácticas de arquitectura como Arquitectura Hexagonal (separación de dominio, casos de uso y adaptadores) en proyectos como Vortex Incident, además de mi práctica con Java / Spring Boot, Node.js / Express.js, PHP / Laravel y Angular.',
        'Durante mi etapa como Aprendiz IT en Cummins Norte de Colombia trabajé con consultas SQL en Databricks, reportes en Power BI y Excel, soporte a scripts JavaScript en Oracle NetSuite, administración de redes y mapas de calor Wi-Fi en Linux (Fedora) dentro de equipos Scrum.',
      ],
      traitsTitle: 'Cómo trabajo en equipo',
      traits: [
        {
          title: 'Criterio técnico y orden',
          detail: 'Separación clara entre lógica de negocio, rutas/controladores y acceso a datos.',
        },
        {
          title: 'Aprendizaje continuo',
          detail: 'Adaptabilidad para incorporar nuevas tecnologías como PHP, Laravel, Docker y Angular.',
        },
        {
          title: 'Comunicación asertiva',
          detail: 'Experiencia en entornos ágiles con Scrum, Git y GitHub para resolver problemas en equipo.',
        },
      ],
      credentials: [
        { label: 'Ubicación', value: 'Barranquilla, Colombia (Presencial / Remoto)' },
        { label: 'Formación Tecnológica', value: 'Tecnóloga en Gestión de Redes · SENA' },
        { label: 'Certificación', value: 'Cisco CCNA' },
      ],
    },
    architecture: {
      kicker: '02 / ARQUITECTURA Y CRITERIO TÉCNICO',
      title: 'Cómo aplico buenas prácticas de diseño en mis proyectos.',
      subtitle:
        'Organizo el código separando responsabilidades para facilitar pruebas, lectura y mantenimiento, evitando mezclar la lógica del negocio con detalles técnicos.',
      layersHeading: 'Separación de responsabilidades',
      practiceHeading: 'Aplicación real',
    },
    projects: {
      kicker: '03 / PROYECTOS DESTACADOS',
      title: 'Proyectos desarrollados y práctica técnica.',
      subtitle:
        'Proyectos reales construidos en formación intensiva en Riwi con demos en producción, junto con mi práctica actual en backend.',
      filters: [
        { id: 'all', label: 'Todos' },
        { id: 'microservices', label: 'Microservicios' },
        { id: 'fullstack', label: 'Full Stack' },
        { id: 'practice', label: 'Práctica PHP / Laravel' },
      ],
      liveDemo: 'Ver Demo en Vivo',
    },
    experience: {
      kicker: '04 / EXPERIENCIA Y FORMACIÓN',
      title: 'Experiencia laboral, formación técnica y certificaciones.',
      subtitle:
        'Recorrido real en entorno corporativo IT, formación en desarrollo Full Stack y base en gestión de redes de datos.',
      workLabel: 'Experiencia Profesional',
      eduLabel: 'Formación Académica y Certificaciones',
    },
    skills: {
      kicker: '05 / STACK Y HABILIDADES',
      title: 'Tecnologías, herramientas y metodologías.',
      subtitle:
        'Herramientas utilizadas en mis proyectos de desarrollo, experiencia como Aprendiz IT y formación técnica.',
      languagesTitle: 'Idiomas',
      languages: [
        { name: 'Español', level: 'Nativo' },
        { name: 'Inglés', level: 'A2' },
      ],
      softTitle: 'Habilidades Blandas',
      softSkills: [
        'Trabajo en equipo',
        'Comunicación asertiva',
        'Aprendizaje autónomo',
        'Adaptabilidad',
        'Resolución de problemas',
      ],
    },
    contact: {
      kicker: '06 / CONTACTO DIRECTO',
      title: 'Disponible para oportunidades Backend y Full Stack Junior.',
      subtitle:
        'Ubicada en Barranquilla, Colombia, con disponibilidad para trabajar de forma presencial o remota.',
      copyEmail: 'Copiar correo',
      copiedEmail: '¡Correo copiado!',
      directChannels: 'Canales directos',
      formTitle: 'Envíame un mensaje',
      nameLabel: 'Tu nombre',
      namePlaceholder: 'Ej. Nombre y cargo',
      companyLabel: 'Empresa / Equipo',
      companyPlaceholder: 'Ej. Nombre de la empresa',
      messageLabel: 'Mensaje',
      messagePlaceholder: 'Cuéntame sobre la vacante o el proyecto...',
      sendButton: 'Abrir en mi cliente de correo',
      formHint: 'Abre tu aplicación de correo con los datos listos para enviar.',
    },
    footer: {
      builtWith: 'Desarrollado en Angular · Listo para despliegue estático en Vercel, Netlify y GitHub Pages.',
      rights: 'Yoshira Skarleth Barros Bernal · Barranquilla, Colombia',
    },
  },
  en: {
    nav: {
      about: 'Profile',
      architecture: 'Technical Approach',
      projects: 'Projects',
      experience: 'Experience',
      skills: 'Skills',
      contact: 'Contact',
    },
    hero: {
      availability: 'Available · On-site or Remote',
      eyebrow: 'JUNIOR SOFTWARE DEVELOPER · BACKEND & FULL STACK',
      headlineLead: 'Yoshira Barros — ',
      headlineItalic: 'Backend & Full Stack Development',
      headlineEnd: ' backed by networking.',
      subheadline:
        'Junior Software Developer focused on Backend & Full Stack, Network Data Management Technologist (SENA) and Cisco CCNA certified. I work with REST APIs, SQL databases, Docker containers, and Hexagonal Architecture practices.',
      cardRole: 'Junior Software Developer · Backend & Full Stack',
      ctaProjects: 'View projects',
      ctaContact: 'Contact',
      ctaGithub: 'GitHub',
      pillars: [
        {
          label: 'Backend & APIs',
          value: 'Java · Spring Boot · Node.js · PHP / Laravel',
          detail: 'REST API development, business logic, and continuous backend practice.',
        },
        {
          label: 'Architecture & Practices',
          value: 'Hexagonal Architecture · Git & GitHub',
          detail: 'Separation of domain, use cases, and infrastructure applied in projects.',
        },
        {
          label: 'Data, Containers & Networking',
          value: 'SQL · Docker · Cisco CCNA · Linux',
          detail: 'PostgreSQL, MySQL, Docker Compose, Databricks, Power BI, and networking.',
        },
      ],
    },
    about: {
      kicker: '01 / PROFESSIONAL PROFILE',
      title: 'Technical foundation in web development, data, and network infrastructure.',
      paragraphs: [
        'I am Yoshira Skarleth Barros Bernal, a Junior Software Developer focused on Backend and Full Stack development. I hold a Technology degree in Network Data Management from SENA and a Cisco CCNA certification.',
        'I focus on building clear REST APIs, working with SQL relational databases (MySQL and PostgreSQL), and applying good architecture practices such as Hexagonal Architecture (separating domain logic, use cases, and adapters) in projects like Vortex Incident, alongside my practice with Java / Spring Boot, Node.js / Express.js, PHP / Laravel, and Angular.',
        'During my IT Apprenticeship at Cummins Norte de Colombia, I worked with SQL queries in Databricks, Power BI and Excel reports, JavaScript script maintenance in Oracle NetSuite, network administration, and Wi-Fi heatmaps on Linux (Fedora) within Scrum teams.',
      ],
      traitsTitle: 'How I work in a team',
      traits: [
        {
          title: 'Structured technical mindset',
          detail: 'Clear separation between business logic, routes/controllers, and data access.',
        },
        {
          title: 'Continuous learning',
          detail: 'Adaptability to adopt technologies like PHP, Laravel, Docker, and Angular.',
        },
        {
          title: 'Assertive communication',
          detail: 'Experience in agile Scrum teams using Git and GitHub for collaborative problem-solving.',
        },
      ],
      credentials: [
        { label: 'Location', value: 'Barranquilla, Colombia (On-site / Remote)' },
        { label: 'Degree', value: 'Network Data Management Technologist · SENA' },
        { label: 'Certification', value: 'Cisco CCNA' },
      ],
    },
    architecture: {
      kicker: '02 / ARCHITECTURE & TECHNICAL APPROACH',
      title: 'How I apply software design principles in my projects.',
      subtitle:
        'I organize code by separating responsibilities to improve readability, testing, and maintainability without mixing business rules with technical details.',
      layersHeading: 'Separation of concerns',
      practiceHeading: 'Applied in practice',
    },
    projects: {
      kicker: '03 / FEATURED PROJECTS',
      title: 'Built projects and technical practice.',
      subtitle:
        'Real projects developed during intensive training at Riwi with live deployments, plus my current backend learning practice.',
      filters: [
        { id: 'all', label: 'All' },
        { id: 'microservices', label: 'Microservices' },
        { id: 'fullstack', label: 'Full Stack' },
        { id: 'practice', label: 'PHP / Laravel Practice' },
      ],
      liveDemo: 'Live Demo',
    },
    experience: {
      kicker: '04 / EXPERIENCE & EDUCATION',
      title: 'Work experience, technical education, and certifications.',
      subtitle:
        'Real corporate IT experience, Full Stack software development training, and data networking background.',
      workLabel: 'Professional Experience',
      eduLabel: 'Education & Certifications',
    },
    skills: {
      kicker: '05 / TECH STACK & SKILLS',
      title: 'Technologies, tools, and methodologies.',
      subtitle:
        'Technologies used across my development projects, IT apprenticeship experience, and technical training.',
      languagesTitle: 'Languages',
      languages: [
        { name: 'Spanish', level: 'Native' },
        { name: 'English', level: 'A2' },
      ],
      softTitle: 'Soft Skills',
      softSkills: [
        'Teamwork',
        'Assertive communication',
        'Autonomous learning',
        'Adaptability',
        'Problem solving',
      ],
    },
    contact: {
      kicker: '06 / DIRECT CONTACT',
      title: 'Available for Junior Backend and Full Stack opportunities.',
      subtitle:
        'Based in Barranquilla, Colombia, and available for both on-site and remote roles.',
      copyEmail: 'Copy email',
      copiedEmail: 'Email copied!',
      directChannels: 'Direct channels',
      formTitle: 'Send a message',
      nameLabel: 'Your name',
      namePlaceholder: 'e.g. Name and role',
      companyLabel: 'Company / Team',
      companyPlaceholder: 'e.g. Company name',
      messageLabel: 'Message',
      messagePlaceholder: 'Tell me about the role or project...',
      sendButton: 'Open in email client',
      formHint: 'Opens your email client with the message ready to send.',
    },
    footer: {
      builtWith: 'Built with Angular · Ready for static deployment on Vercel, Netlify, and GitHub Pages.',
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
      es: 'Java & Spring Boot · Aplicado en Vortex Incident',
      en: 'Java & Spring Boot · Applied in Vortex Incident',
    },
    description: {
      es: 'Aplico la separación entre el núcleo de negocio y los detalles externos (controladores web y persistencia) para que la lógica principal sea más clara, fácil de probar y menos dependiente del framework.',
      en: 'I apply separation between the business core and external details (web controllers and persistence) so core logic stays clear, testable, and less coupled to frameworks.',
    },
    stackUsed: ['Java', 'Spring Boot', 'Puertos y Adaptadores', 'PostgreSQL', 'Git / GitHub'],
    layers: [
      {
        name: { es: '1. Lógica / Dominio', en: '1. Domain / Core Logic' },
        role: {
          es: 'Entidades, reglas del negocio e interfaces (puertos) que definen qué necesita la aplicación.',
          en: 'Entities, business rules, and port interfaces defining what the application needs.',
        },
        tone: 'core',
      },
      {
        name: { es: '2. Casos de Uso / Servicios', en: '2. Use Cases / Services' },
        role: {
          es: 'Coordinan los flujos de la aplicación comunicándose a través de contratos claros.',
          en: 'Coordinate application workflows through clear contracts.',
        },
        tone: 'port',
      },
      {
        name: { es: '3. Adaptadores / Infraestructura', en: '3. Adapters / Infrastructure' },
        role: {
          es: 'Controladores REST, repositorios hacia PostgreSQL/MySQL y configuración de Spring Boot.',
          en: 'REST controllers, PostgreSQL/MySQL repositories, and Spring Boot wiring.',
        },
        tone: 'adapter',
      },
    ],
    practiceTitle: {
      es: 'Lo que cuido al implementarla',
      en: 'Key focus when implementing it',
    },
    practicePoints: {
      es: [
        'Evitar que los controladores HTTP contengan reglas de negocio.',
        'Mantener consultas y adaptadores de base de datos aislados de las entidades centrales.',
        'Usar este enfoque en servicios Java / Spring Boot como en el proyecto Vortex Incident.',
      ],
      en: [
        'Keep HTTP controllers free of business rules.',
        'Isolate database queries and adapters from core entities.',
        'Apply this structure in Java / Spring Boot services such as Vortex Incident.',
      ],
    },
  },
  {
    id: 'apis',
    label: {
      es: 'APIs REST y Backend Web',
      en: 'REST APIs & Web Backend',
    },
    tagline: {
      es: 'Node.js / Express.js · Java / Spring Boot · Práctica en PHP / Laravel',
      en: 'Node.js / Express.js · Java / Spring Boot · Practice with PHP / Laravel',
    },
    description: {
      es: 'Desarrollo endpoints RESTful conectados a bases de datos relacionales (MySQL y PostgreSQL), validando datos de entrada, estructurando rutas y colaborando con flujo de ramas en Git y GitHub.',
      en: 'I build RESTful endpoints connected to relational databases (MySQL and PostgreSQL), validating inputs, organizing routes, and collaborating via Git and GitHub branching workflows.',
    },
    stackUsed: ['Node.js', 'Express.js', 'PHP', 'Laravel', 'MySQL', 'Postman'],
    layers: [
      {
        name: { es: '1. Rutas y Controladores REST', en: '1. Routes & REST Controllers' },
        role: {
          es: 'Recepción de peticiones HTTP, códigos de estado adecuados y validación básica.',
          en: 'Handling HTTP requests, proper status codes, and input validation.',
        },
        tone: 'adapter',
      },
      {
        name: { es: '2. Servicios / Lógica de Negocio', en: '2. Services / Business Logic' },
        role: {
          es: 'Procesamiento de eventos, gestión multimedia y reglas de aplicación.',
          en: 'Event processing, media handling, and application rules.',
        },
        tone: 'port',
      },
      {
        name: { es: '3. Persistencia SQL', en: '3. SQL Persistence' },
        role: {
          es: 'Diseño e integración de tablas relacionales con MySQL, PostgreSQL y MySQL Workbench.',
          en: 'Relational schema design and integration with MySQL, PostgreSQL, and MySQL Workbench.',
        },
        tone: 'core',
      },
    ],
    practiceTitle: {
      es: 'Experiencia y práctica aplicada',
      en: 'Applied experience and practice',
    },
    practicePoints: {
      es: [
        'En Artemisa: desarrollo de API REST con Node.js, Express.js y MySQL, además de carga multimedia.',
        'Práctica en backend con PHP y Laravel para ampliar mi dominio en frameworks web.',
        'Pruebas de endpoints con Postman y control de versiones colaborativo en Git y GitHub.',
      ],
      en: [
        'In Artemisa: built REST API endpoints with Node.js, Express.js, MySQL, and multimedia uploads.',
        'Backend practice with PHP and Laravel to broaden web framework fluency.',
        'Endpoint testing with Postman and collaborative version control in Git & GitHub.',
      ],
    },
  },
  {
    id: 'docker',
    label: {
      es: 'Contenedores y Microservicios',
      en: 'Containers & Microservices',
    },
    tagline: {
      es: 'Docker & Docker Compose · Vortex Incident',
      en: 'Docker & Docker Compose · Vortex Incident',
    },
    description: {
      es: 'Uso Docker y Docker Compose para empaquetar servicios y facilitar que todo el proyecto levante de forma consistente entre desarrollo y despliegue.',
      en: 'I use Docker and Docker Compose to containerize services so multi-service projects run consistently across development and deployment.',
    },
    stackUsed: ['Docker', 'Docker Compose', 'Java Spring Boot', 'Python Flask', 'ASP.NET Core', 'PostgreSQL'],
    layers: [
      {
        name: { es: 'Servicios Backend Políglotas', en: 'Polyglot Backend Services' },
        role: {
          es: 'Integración de servicios en Java Spring Boot, Python Flask y ASP.NET Core.',
          en: 'Integration of services built with Java Spring Boot, Python Flask, and ASP.NET Core.',
        },
        tone: 'port',
      },
      {
        name: { es: 'Composición con Docker Compose', en: 'Docker Compose Orchestration' },
        role: {
          es: 'Configuración de contenedores para levantar servicios y dependencias de manera ordenada.',
          en: 'Container configuration to start services and dependencies reliably.',
        },
        tone: 'core',
      },
      {
        name: { es: 'Base de Datos y Frontend', en: 'Database & Frontend' },
        role: {
          es: 'Persistencia en PostgreSQL y apoyo al despliegue del frontend en React.',
          en: 'PostgreSQL persistence and support for deploying the React frontend.',
        },
        tone: 'adapter',
      },
    ],
    practiceTitle: {
      es: 'Aporte en entornos distribuidos',
      en: 'Contribution in distributed setups',
    },
    practicePoints: {
      es: [
        'Configuración de contenedores Docker y archivos Docker Compose en Vortex Incident.',
        'Comprensión de redes y comunicación entre servicios apoyada en mi formación Cisco CCNA.',
        'Trabajo coordinado con PostgreSQL, React y control de versiones en Git/GitHub.',
      ],
      en: [
        'Configured Docker containers and Docker Compose setup in Vortex Incident.',
        'Solid understanding of networking and service communication backed by Cisco CCNA.',
        'Coordinated work across PostgreSQL, React, and Git/GitHub version control.',
      ],
    },
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'vortex-incident',
    title: 'Vortex Incident',
    period: '12/2025',
    category: 'microservices',
    architectureBadge: 'Microservicios · Hexagonal · Docker',
    role: {
      es: 'Backend Developer · Riwi',
      en: 'Backend Developer · Riwi',
    },
    summary: {
      es: 'Sistema distribuido de gestión de incidentes con microservicios en Java Spring Boot, Python Flask y ASP.NET Core, persistencia en PostgreSQL y contenedores con Docker y Docker Compose.',
      en: 'Distributed incident management system built with microservices in Java Spring Boot, Python Flask, and ASP.NET Core, PostgreSQL persistence, and Docker/Docker Compose containers.',
    },
    highlights: {
      es: [
        'Aplicación de Arquitectura Hexagonal para separar lógica de negocio, casos de uso y adaptadores.',
        'Implementación y configuración de contenedores con Docker y Docker Compose para facilitar el despliegue.',
        'Integración de microservicios (Java Spring Boot, Python Flask, ASP.NET Core), gestión de datos en PostgreSQL y apoyo al despliegue del frontend en React.',
      ],
      en: [
        'Applied Hexagonal Architecture to separate business logic, use cases, and adapters.',
        'Implemented and configured Docker and Docker Compose containers for consistent deployment.',
        'Integrated microservices (Java Spring Boot, Python Flask, ASP.NET Core), worked with PostgreSQL, and supported React frontend deployment.',
      ],
    },
    stack: ['Java', 'Spring Boot', 'Python', 'Flask', 'ASP.NET Core', 'PostgreSQL', 'Docker', 'Docker Compose', 'React', 'GitHub'],
    demoUrl: 'https://vortex-frontend-react.vercel.app/',
    repoUrl: 'https://github.com/Bernalyos',
    repoLabel: { es: 'Perfil en GitHub', en: 'GitHub Profile' },
  },
  {
    id: 'artemisa',
    title: 'Artemisa',
    period: '08/2025 – 09/2025',
    category: 'fullstack',
    architectureBadge: 'API REST · Full Stack',
    role: {
      es: 'Frontend & Backend Developer · Riwi',
      en: 'Frontend & Backend Developer · Riwi',
    },
    summary: {
      es: 'Plataforma web comunitaria desarrollada para brindar espacios seguros a las mujeres, facilitando el acceso a organizaciones de apoyo, la gestión de eventos y la interacción con la comunidad.',
      en: 'Community web platform built to provide safe spaces for women, facilitating access to support organizations, event management, and community interaction.',
    },
    highlights: {
      es: [
        'Desarrollo de endpoints de API REST para creación y administración de eventos con Node.js, Express.js y MySQL.',
        'Implementación de carga y gestión de archivos multimedia y colaboración en el diseño de la base de datos relacional.',
        'Desarrollo de componentes frontend con JavaScript, HTML5, CSS3 y Tailwind CSS usando Vite, SweetAlert2, MySQL Workbench y Git/GitHub.',
      ],
      en: [
        'Built REST API endpoints for event creation and management with Node.js, Express.js, and MySQL.',
        'Implemented multimedia file upload/management and collaborated on relational database design.',
        'Developed frontend components with JavaScript, HTML5, CSS3, and Tailwind CSS using Vite, SweetAlert2, MySQL Workbench, and Git/GitHub.',
      ],
    },
    stack: ['Node.js', 'Express.js', 'MySQL', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite', 'SweetAlert2', 'MySQL Workbench', 'GitHub'],
    demoUrl: 'https://artemisa-one.vercel.app/',
    repoUrl: 'https://github.com/Bernalyos',
    repoLabel: { es: 'Perfil en GitHub', en: 'GitHub Profile' },
  },
  {
    id: 'php-laravel-practice',
    title: 'Práctica Backend · PHP & Laravel',
    category: 'practice',
    architectureBadge: 'Práctica en aprendizaje',
    role: {
      es: 'Práctica / Desarrollo Backend en aprendizaje',
      en: 'Backend Learning Practice',
    },
    summary: {
      es: 'Espacio de práctica y aprendizaje continuo con PHP y Laravel para fortalecer el desarrollo de aplicaciones web backend, manejo de rutas, controladores, consultas SQL y flujo de versiones con Git y GitHub.',
      en: 'Continuous learning and practice with PHP and Laravel to strengthen backend web development skills, routing, controllers, SQL queries, and Git/GitHub workflows.',
    },
    highlights: {
      es: [
        'Construcción de módulos de práctica con PHP y Laravel siguiendo estructura MVC.',
        'Práctica de endpoints y persistencia en bases de datos relacionales SQL.',
        'Control de cambios y publicación de avances mediante Git y GitHub.',
      ],
      en: [
        'Built practice modules in PHP and Laravel following MVC structure.',
        'Practiced endpoint design and SQL relational database persistence.',
        'Tracked progress and version history using Git and GitHub.',
      ],
    },
    stack: ['PHP', 'Laravel', 'SQL', 'MySQL', 'Git', 'GitHub'],
    repoUrl: 'https://github.com/Bernalyos',
    repoLabel: { es: 'Ver GitHub', en: 'View GitHub' },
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
        'Ejecución de consultas SQL en Databricks e integración de resultados en informes dinámicos de Power BI y Excel.',
        'Soporte en la modificación de scripts JavaScript dentro de Oracle NetSuite.',
        'Apoyo en administración de redes, mantenimiento de equipos, soporte técnico a usuarios y elaboración de mapas de calor Wi-Fi en Linux (Fedora).',
        'Participación en equipos ágiles bajo metodología Scrum.',
      ],
      en: [
        'Executed SQL queries in Databricks and integrated results into dynamic Power BI and Excel reports.',
        'Assisted with modifying JavaScript scripts inside Oracle NetSuite.',
        'Supported network administration, equipment maintenance, technical user support, and Wi-Fi heatmaps using Linux (Fedora).',
        'Participated in agile teams following Scrum methodology.',
      ],
    },
    tags: ['SQL', 'Databricks', 'Power BI', 'Oracle NetSuite', 'JavaScript', 'Linux (Fedora)', 'Windows', 'Scrum'],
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
        'Formación en desarrollo Full Stack orientada a proyectos con Java, Spring Boot, Node.js, Angular, bases de datos SQL, Docker y Git/GitHub.',
      ],
      en: [
        'Project-based Full Stack software training covering Java, Spring Boot, Node.js, Angular, SQL databases, Docker, and Git/GitHub.',
      ],
    },
    tags: ['Java', 'Spring Boot', 'Node.js', 'Angular', 'Docker', 'SQL'],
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
        'Formación tecnológica en gestión de redes de datos, soporte TI y administración de sistemas operativos Windows y Linux.',
      ],
      en: [
        'Technological training in data network management, IT support, and Windows/Linux operating systems.',
      ],
    },
    tags: ['Redes de Datos', 'Linux (Fedora)', 'Windows'],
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
    location: 'Certificación',
    bullets: {
      es: [
        'Certificación en fundamentos de redes, enrutamiento, switching y administración de infraestructura de red.',
      ],
      en: [
        'Certification covering networking fundamentals, routing, switching, and network infrastructure administration.',
      ],
    },
    tags: ['Cisco CCNA', 'Redes'],
  },
  {
    id: 'bachiller',
    type: 'education',
    period: '01/2020 – 12/2021',
    title: {
      es: 'Bachiller Académico',
      en: 'High School Diploma',
    },
    organization: 'IED Juan de Acosta Solera',
    location: 'Barranquilla, Colombia',
    bullets: {
      es: [
        'Educación media académica.',
      ],
      en: [
        'Academic secondary education.',
      ],
    },
    tags: ['Educación Media'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'backend',
    label: { es: 'Backend', en: 'Backend' },
    description: {
      es: 'Lenguajes y frameworks para APIs REST, servicios web y lógica de servidor.',
      en: 'Languages and frameworks for REST APIs, web services, and server-side logic.',
    },
    items: [
      { name: 'Java', highlight: true },
      { name: 'Spring Boot', highlight: true },
      { name: 'Node.js', highlight: true },
      { name: 'Express.js' },
      { name: 'PHP', highlight: true },
      { name: 'Laravel', highlight: true },
      { name: 'Python' },
      { name: 'Flask' },
      { name: 'C#' },
      { name: 'ASP.NET Core' },
    ],
  },
  {
    id: 'frontend',
    label: { es: 'Frontend', en: 'Frontend' },
    description: {
      es: 'Desarrollo de interfaces web responsivas e integración con APIs REST.',
      en: 'Responsive web interfaces and REST API integration.',
    },
    items: [
      { name: 'JavaScript', highlight: true },
      { name: 'TypeScript', highlight: true },
      { name: 'Angular', highlight: true },
      { name: 'React' },
      { name: 'HTML5' },
      { name: 'CSS3' },
      { name: 'Tailwind CSS' },
      { name: 'Bootstrap' },
    ],
  },
  {
    id: 'databases',
    label: { es: 'Bases de Datos', en: 'Databases' },
    description: {
      es: 'Diseño relacional y consultas SQL para aplicaciones y analítica.',
      en: 'Relational design and SQL queries for applications and analytics.',
    },
    items: [
      { name: 'MySQL', highlight: true },
      { name: 'PostgreSQL', highlight: true },
      { name: 'SQL', highlight: true },
    ],
  },
  {
    id: 'infra',
    label: { es: 'Redes e Infraestructura', en: 'Networking & Infrastructure' },
    description: {
      es: 'Contenedores, sistemas operativos y base certificada en redes.',
      en: 'Containers, operating systems, and certified networking foundation.',
    },
    items: [
      { name: 'Docker', highlight: true },
      { name: 'Docker Compose', highlight: true },
      { name: 'Cisco CCNA', highlight: true },
      { name: 'Linux (Fedora)' },
      { name: 'Windows' },
    ],
  },
  {
    id: 'tools',
    label: { es: 'Herramientas y Metodologías', en: 'Tools & Methodologies' },
    description: {
      es: 'Control de versiones, pruebas de APIs, datos empresariales y trabajo ágil.',
      en: 'Version control, API testing, enterprise data tools, and agile workflow.',
    },
    items: [
      { name: 'Git', highlight: true },
      { name: 'GitHub', highlight: true },
      { name: 'Postman' },
      { name: 'Vite' },
      { name: 'SweetAlert2' },
      { name: 'MySQL Workbench' },
      { name: 'Databricks' },
      { name: 'Power BI' },
      { name: 'Oracle NetSuite' },
      { name: 'Scrum', highlight: true },
    ],
  },
];
