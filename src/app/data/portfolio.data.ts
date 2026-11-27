export type Lang = 'es' | 'en';

export interface ProjectItem {
  id: string;
  title: string;
  period?: string;
  role: Record<Lang, string>;
  category: 'microservices' | 'fullstack' | 'practice';
  architectureBadge: Record<Lang, string>;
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
      architecture: 'Buenas Prácticas',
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
        'Desarrolladora de Software Junior con enfoque Backend y Full Stack, Tecnóloga en Gestión de Redes de Datos (SENA) y con certificación Cisco CCNA. Apliqué Arquitectura Hexagonal en proyectos como Vortex Incident para separar lógica y persistencia, trabajo con APIs REST, bases de datos SQL y Docker, y sigo profundizando en diseño de software y PHP / Laravel.',
      cardRole: 'Desarrolladora de Software Junior · Backend & Full Stack',
      ctaProjects: 'Ver proyectos',
      ctaContact: 'Contactar',
      ctaGithub: 'GitHub',
      pillars: [
        {
          label: 'Desarrollo Backend',
          value: 'Java · Spring Boot · Node.js · Express.js',
          detail: 'Implementación de APIs REST, endpoints y lógica de negocio; además en aprendizaje continuo de PHP y Laravel.',
        },
        {
          label: 'Diseño y Buenas Prácticas',
          value: 'Arquitectura Hexagonal · Git & GitHub',
          detail: 'Separación entre lógica de negocio, casos de uso y persistencia aplicada en proyectos como Vortex Incident.',
        },
        {
          label: 'Datos, Contenedores y Redes',
          value: 'SQL · Docker · Cisco CCNA · Linux',
          detail: 'MySQL, PostgreSQL, Docker Compose, consultas en Databricks, reportes en Power BI y redes.',
        },
      ],
    },
    about: {
      kicker: '01 / PERFIL PROFESIONAL',
      title: 'Formación técnica en desarrollo de software, datos y redes.',
      paragraphs: [
        'Soy Yoshira Skarleth Barros Bernal, Desarrolladora de Software Junior con enfoque Backend y Full Stack. Soy Tecnóloga en Gestión de Redes de Datos graduada del SENA y cuento además con certificación Cisco CCNA.',
        'He participado en el desarrollo de aplicaciones web usando Java, Spring Boot, Node.js, Express.js, Angular, JavaScript y SQL. Apliqué Arquitectura Hexagonal en proyectos como Vortex Incident para separar la lógica de negocio de la persistencia y los controladores, y sigo profundizando en diseño de software, buenas prácticas y aprendizaje de PHP y Laravel.',
        'Como Aprendiz IT en Cummins Norte de Colombia trabajé con consultas SQL en Databricks, informes en Power BI y Excel, soporte a scripts JavaScript en Oracle NetSuite, administración de redes, soporte a usuarios y mapas de calor Wi-Fi en Fedora/Linux dentro de equipos Scrum.',
      ],
      traitsTitle: 'Cómo aporto en un equipo',
      traits: [
        {
          title: 'Orden y claridad en el código',
          detail: 'Separación de responsabilidades entre rutas HTTP, lógica de aplicación y consultas a base de datos.',
        },
        {
          title: 'Aprendizaje continuo',
          detail: 'Disposición constante para fortalecer mis bases en diseño de software, PHP, Laravel y nuevas herramientas.',
        },
        {
          title: 'Trabajo colaborativo',
          detail: 'Experiencia trabajando bajo Scrum, Git y GitHub con comunicación asertiva y enfoque en resolver problemas.',
        },
      ],
      credentials: [
        { label: 'Ubicación', value: 'Barranquilla, Colombia (Presencial / Remoto)' },
        { label: 'Formación Tecnológica', value: 'Tecnóloga en Gestión de Redes · SENA' },
        { label: 'Certificación', value: 'Cisco CCNA' },
      ],
    },
    architecture: {
      kicker: '02 / DISEÑO Y BUENAS PRÁCTICAS',
      title: 'Cómo aplico separación de capas y buenas prácticas en mis proyectos.',
      subtitle:
        'Apliqué Arquitectura Hexagonal en proyectos como Vortex Incident para mantener separadas la lógica de negocio y la persistencia, y continúo fortaleciendo estas prácticas junto con mi aprendizaje en PHP / Laravel.',
      layersHeading: 'Separación de capas aplicada',
      practiceHeading: 'Enfoque práctico',
    },
    projects: {
      kicker: '03 / PROYECTOS DESTACADOS',
      title: 'Proyectos desarrollados y práctica de laboratorio.',
      subtitle:
        'Proyectos reales desarrollados en equipo durante mi formación en Riwi con sus demos desplegadas, junto con un espacio de práctica y laboratorio en diseño backend.',
      filters: [
        { id: 'all', label: 'Todos' },
        { id: 'microservices', label: 'Microservicios' },
        { id: 'fullstack', label: 'Full Stack' },
        { id: 'practice', label: 'Práctica / Laboratorio' },
      ],
      liveDemo: 'Ver Demo',
    },
    experience: {
      kicker: '04 / EXPERIENCIA Y FORMACIÓN',
      title: 'Experiencia laboral, formación técnica y certificaciones.',
      subtitle:
        'Experiencia práctica en soporte IT y datos en Cummins Norte de Colombia, formación Full Stack en Riwi y formación tecnológica en redes en el SENA.',
      workLabel: 'Experiencia Profesional',
      eduLabel: 'Formación Técnica y Certificaciones',
    },
    skills: {
      kicker: '05 / STACK Y HABILIDADES',
      title: 'Tecnologías, herramientas y metodologías.',
      subtitle:
        'Herramientas aplicadas en proyectos reales, en mi etapa como Aprendiz IT y en mi aprendizaje técnico continuo.',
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
      title: 'Disponible para oportunidades Junior en Backend y Full Stack.',
      subtitle:
        'Ubicada en Barranquilla, Colombia, con disponibilidad para modalidad presencial o remota.',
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
      formHint: 'Abre tu aplicación de correo con el mensaje listo para enviar.',
    },
    footer: {
      builtWith: 'Desarrollado en Angular · Listo para despliegue estático en Vercel, Netlify y GitHub Pages.',
      rights: 'Yoshira Skarleth Barros Bernal · Barranquilla, Colombia',
    },
  },
  en: {
    nav: {
      about: 'Profile',
      architecture: 'Best Practices',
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
        'Junior Software Developer focused on Backend & Full Stack, Network Data Management Technologist (SENA) and Cisco CCNA certified. I applied Hexagonal Architecture in projects such as Vortex Incident to separate logic and persistence, work with REST APIs, SQL databases, and Docker, and continue deepening my skills in software design and PHP / Laravel.',
      cardRole: 'Junior Software Developer · Backend & Full Stack',
      ctaProjects: 'View projects',
      ctaContact: 'Contact',
      ctaGithub: 'GitHub',
      pillars: [
        {
          label: 'Backend Development',
          value: 'Java · Spring Boot · Node.js · Express.js',
          detail: 'REST API implementation, endpoints, and business logic, plus ongoing learning in PHP and Laravel.',
        },
        {
          label: 'Design & Good Practices',
          value: 'Hexagonal Architecture · Git & GitHub',
          detail: 'Separation of business logic, use cases, and persistence applied in projects like Vortex Incident.',
        },
        {
          label: 'Data, Containers & Networking',
          value: 'SQL · Docker · Cisco CCNA · Linux',
          detail: 'MySQL, PostgreSQL, Docker Compose, Databricks SQL queries, Power BI reports, and networking.',
        },
      ],
    },
    about: {
      kicker: '01 / PROFESSIONAL PROFILE',
      title: 'Technical foundation in software development, data, and networking.',
      paragraphs: [
        'I am Yoshira Skarleth Barros Bernal, a Junior Software Developer focused on Backend and Full Stack development. I hold a Technology degree in Network Data Management from SENA and a Cisco CCNA certification.',
        'I have participated in web application development using Java, Spring Boot, Node.js, Express.js, Angular, JavaScript, and SQL. I applied Hexagonal Architecture in projects such as Vortex Incident to separate business logic from persistence and controllers, and I continue deepening my knowledge of software design, good practices, and PHP / Laravel.',
        'As an IT Apprentice at Cummins Norte de Colombia, I worked with SQL queries in Databricks, Power BI and Excel reports, JavaScript script support in Oracle NetSuite, network administration, user support, and Wi-Fi heatmaps on Fedora/Linux inside Scrum teams.',
      ],
      traitsTitle: 'How I contribute to a team',
      traits: [
        {
          title: 'Clean code structure',
          detail: 'Separation of responsibilities across HTTP routes, application logic, and database queries.',
        },
        {
          title: 'Continuous learning',
          detail: 'Steady drive to strengthen my skills in software design, PHP, Laravel, and new tools.',
        },
        {
          title: 'Collaborative workflow',
          detail: 'Experience working under Scrum, Git, and GitHub with assertive communication and problem-solving focus.',
        },
      ],
      credentials: [
        { label: 'Location', value: 'Barranquilla, Colombia (On-site / Remote)' },
        { label: 'Technology Degree', value: 'Network Data Management · SENA' },
        { label: 'Certification', value: 'Cisco CCNA' },
      ],
    },
    architecture: {
      kicker: '02 / DESIGN & GOOD PRACTICES',
      title: 'How I apply layer separation and good practices in my projects.',
      subtitle:
        'I applied Hexagonal Architecture in projects like Vortex Incident to keep business logic separate from persistence, and I continue building on these practices while learning PHP / Laravel.',
      layersHeading: 'Applied layer separation',
      practiceHeading: 'Practical focus',
    },
    projects: {
      kicker: '03 / FEATURED PROJECTS',
      title: 'Built projects and practice lab.',
      subtitle:
        'Real team projects built during my training at Riwi with deployed demos, plus a practice lab focused on backend design.',
      filters: [
        { id: 'all', label: 'All' },
        { id: 'microservices', label: 'Microservices' },
        { id: 'fullstack', label: 'Full Stack' },
        { id: 'practice', label: 'Practice / Lab' },
      ],
      liveDemo: 'Live Demo',
    },
    experience: {
      kicker: '04 / EXPERIENCE & EDUCATION',
      title: 'Work experience, technical education, and certifications.',
      subtitle:
        'Practical IT and data experience at Cummins Norte de Colombia, Full Stack training at Riwi, and networking technology degree at SENA.',
      workLabel: 'Professional Experience',
      eduLabel: 'Technical Education & Certifications',
    },
    skills: {
      kicker: '05 / TECH STACK & SKILLS',
      title: 'Technologies, tools, and methodologies.',
      subtitle:
        'Tools applied across real projects, my IT apprenticeship, and ongoing technical learning.',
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
        'Based in Barranquilla, Colombia, available for on-site or remote work.',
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
      es: 'Separación de lógica y persistencia · Aplicada en Vortex Incident',
      en: 'Logic & persistence separation · Applied in Vortex Incident',
    },
    description: {
      es: 'En proyectos como Vortex Incident apliqué Arquitectura Hexagonal con Java y Spring Boot para mantener la lógica del negocio separada de los controladores web y la base de datos, logrando un código más ordenado y fácil de mantener.',
      en: 'In projects like Vortex Incident, I applied Hexagonal Architecture with Java and Spring Boot to keep business logic separated from web controllers and database access, resulting in cleaner and more maintainable code.',
    },
    stackUsed: ['Java', 'Spring Boot', 'Puertos y Adaptadores', 'PostgreSQL', 'Git / GitHub'],
    layers: [
      {
        name: { es: '1. Lógica / Dominio', en: '1. Logic / Domain' },
        role: {
          es: 'Entidades, reglas del negocio e interfaces (puertos) que aíslan lo que hace la aplicación.',
          en: 'Entities, business rules, and port interfaces isolating what the application does.',
        },
        tone: 'core',
      },
      {
        name: { es: '2. Casos de Uso / Servicios', en: '2. Use Cases / Services' },
        role: {
          es: 'Coordinan el flujo de cada operación sin depender directamente de la base de datos.',
          en: 'Coordinate each operation workflow without depending directly on the database.',
        },
        tone: 'port',
      },
      {
        name: { es: '3. Adaptadores / Persistencia', en: '3. Adapters / Persistence' },
        role: {
          es: 'Controladores REST y conexión con PostgreSQL/MySQL implementados como adaptadores externos.',
          en: 'REST controllers and PostgreSQL/MySQL persistence implemented as external adapters.',
        },
        tone: 'adapter',
      },
    ],
    practiceTitle: {
      es: 'Lo que refuerzo con este enfoque',
      en: 'What I reinforce with this approach',
    },
    practicePoints: {
      es: [
        'Evitar mezclar consultas SQL o detalles HTTP dentro de la lógica principal.',
        'Facilitar cambios en adaptadores de entrada o persistencia sin reescribir el núcleo.',
        'Seguir profundizando en diseño de software y buenas prácticas aplicadas a proyectos reales.',
      ],
      en: [
        'Avoid mixing SQL queries or HTTP details inside core business logic.',
        'Make input or persistence adapters easier to update without rewriting core rules.',
        'Continue deepening software design and good practices applied to real projects.',
      ],
    },
  },
  {
    id: 'apis',
    label: {
      es: 'APIs REST y Aprendizaje Backend',
      en: 'REST APIs & Backend Learning',
    },
    tagline: {
      es: 'Node.js / Express.js · Java / Spring Boot · Aprendizaje en PHP / Laravel',
      en: 'Node.js / Express.js · Java / Spring Boot · Learning PHP / Laravel',
    },
    description: {
      es: 'Construyo APIs REST conectadas a bases de datos relacionales (MySQL y PostgreSQL), probando endpoints con Postman y colaborando con Git y GitHub. Además, sigo profundizando en PHP y Laravel para ampliar mis herramientas backend.',
      en: 'I build REST APIs connected to relational databases (MySQL and PostgreSQL), testing endpoints with Postman and collaborating with Git and GitHub, while deepening my backend skills with PHP and Laravel.',
    },
    stackUsed: ['Node.js', 'Express.js', 'MySQL', 'PostgreSQL', 'PHP', 'Laravel', 'Postman'],
    layers: [
      {
        name: { es: '1. Rutas y Controladores', en: '1. Routes & Controllers' },
        role: {
          es: 'Manejo de peticiones HTTP, parámetros, respuestas JSON y códigos de estado claros.',
          en: 'Handling HTTP requests, parameters, JSON responses, and clear status codes.',
        },
        tone: 'adapter',
      },
      {
        name: { es: '2. Servicios / Reglas', en: '2. Services / Logic' },
        role: {
          es: 'Validaciones, gestión de eventos y manejo de archivos multimedia en backend.',
          en: 'Validations, event management, and backend multimedia file handling.',
        },
        tone: 'port',
      },
      {
        name: { es: '3. Bases de Datos SQL', en: '3. SQL Databases' },
        role: {
          es: 'Modelado relacional y consultas con MySQL, PostgreSQL y MySQL Workbench.',
          en: 'Relational modeling and queries with MySQL, PostgreSQL, and MySQL Workbench.',
        },
        tone: 'core',
      },
    ],
    practiceTitle: {
      es: 'En proyectos y práctica diaria',
      en: 'In projects and daily practice',
    },
    practicePoints: {
      es: [
        'En Artemisa: desarrollo de endpoints REST con Node.js, Express.js y MySQL, además de carga multimedia.',
        'Práctica y aprendizaje continuo con PHP y Laravel para construir aplicaciones backend ordenadas.',
        'Validación de endpoints con Postman y flujo de trabajo colaborativo en Git y GitHub.',
      ],
      en: [
        'In Artemisa: developed REST endpoints with Node.js, Express.js, and MySQL, plus multimedia uploads.',
        'Ongoing practice and learning with PHP and Laravel to build well-structured backend apps.',
        'Endpoint testing with Postman and collaborative workflows with Git and GitHub.',
      ],
    },
  },
  {
    id: 'docker',
    label: {
      es: 'Docker y Microservicios',
      en: 'Docker & Microservices',
    },
    tagline: {
      es: 'Contenedores y Composición · Vortex Incident',
      en: 'Containers & Composition · Vortex Incident',
    },
    description: {
      es: 'En Vortex Incident configuré contenedores con Docker y Docker Compose para facilitar el levantamiento y despliegue de microservicios desarrollados en Java Spring Boot, Python Flask y ASP.NET Core junto con PostgreSQL.',
      en: 'In Vortex Incident, I configured Docker containers and Docker Compose to simplify running and deploying microservices built with Java Spring Boot, Python Flask, and ASP.NET Core alongside PostgreSQL.',
    },
    stackUsed: ['Docker', 'Docker Compose', 'Java Spring Boot', 'Python Flask', 'ASP.NET Core', 'PostgreSQL'],
    layers: [
      {
        name: { es: 'Integración de Microservicios', en: 'Microservice Integration' },
        role: {
          es: 'Colaboración en la integración de servicios con Java Spring Boot, Python Flask y ASP.NET Core.',
          en: 'Collaborated on integrating services built with Java Spring Boot, Python Flask, and ASP.NET Core.',
        },
        tone: 'port',
      },
      {
        name: { es: 'Contenedores con Docker Compose', en: 'Docker Compose Containers' },
        role: {
          es: 'Configuración de servicios en contenedores para estandarizar la ejecución y el despliegue.',
          en: 'Container configuration to standardize execution and service deployment.',
        },
        tone: 'core',
      },
      {
        name: { es: 'PostgreSQL y Despliegue Frontend', en: 'PostgreSQL & Frontend Support' },
        role: {
          es: 'Gestión de datos en PostgreSQL y apoyo en la puesta en marcha del frontend en React.',
          en: 'Data management in PostgreSQL and support for deploying the React frontend.',
        },
        tone: 'adapter',
      },
    ],
    practiceTitle: {
      es: 'Valor de mi base en redes',
      en: 'Value from my networking background',
    },
    practicePoints: {
      es: [
        'Facilidad para entender puertos, conectividad y comunicación entre contenedores gracias a mi formación SENA y Cisco CCNA.',
        'Uso de Docker y Docker Compose para evitar diferencias entre entornos locales.',
        'Trabajo coordinado en equipo usando Git y GitHub.',
      ],
      en: [
        'Stronger grasp of ports, networking, and container communication thanks to SENA and Cisco CCNA.',
        'Using Docker and Docker Compose to keep local environments consistent.',
        'Coordinated teamwork using Git and GitHub.',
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
    architectureBadge: {
      es: 'Microservicios · Hexagonal · Docker',
      en: 'Microservices · Hexagonal · Docker',
    },
    role: {
      es: 'Backend Developer · Riwi',
      en: 'Backend Developer · Riwi',
    },
    summary: {
      es: 'Sistema distribuido de gestión de incidentes basado en microservicios (Java Spring Boot, Python Flask y ASP.NET Core), con PostgreSQL, contenedores en Docker y Docker Compose, y apoyo al despliegue del frontend en React.',
      en: 'Distributed incident management system based on microservices (Java Spring Boot, Python Flask, and ASP.NET Core), PostgreSQL, Docker/Docker Compose containers, and React frontend deployment support.',
    },
    highlights: {
      es: [
        'Aplicación de Arquitectura Hexagonal para separar la lógica de negocio de la persistencia y adaptadores.',
        'Implementación y configuración de contenedores utilizando Docker y Docker Compose para facilitar el despliegue.',
        'Integración de microservicios (Java Spring Boot, Python Flask, ASP.NET Core), gestión de datos con PostgreSQL y apoyo al despliegue en React.',
      ],
      en: [
        'Applied Hexagonal Architecture to separate business logic from persistence and adapters.',
        'Implemented and configured Docker and Docker Compose containers to simplify deployment.',
        'Integrated microservices (Java Spring Boot, Python Flask, ASP.NET Core), worked with PostgreSQL, and supported React deployment.',
      ],
    },
    stack: ['Java', 'Spring Boot', 'Python', 'Flask', 'ASP.NET Core', 'PostgreSQL', 'Docker', 'Docker Compose', 'React', 'GitHub'],
    demoUrl: 'https://vortex-frontend-react.vercel.app/',
    repoUrl: 'https://github.com/Bernalyos',
    repoLabel: { es: 'Repositorio en GitHub', en: 'GitHub Repository' },
  },
  {
    id: 'artemisa',
    title: 'Artemisa',
    period: '08/2025 – 09/2025',
    category: 'fullstack',
    architectureBadge: {
      es: 'API REST · Full Stack',
      en: 'REST API · Full Stack',
    },
    role: {
      es: 'Frontend & Backend Developer · Riwi',
      en: 'Frontend & Backend Developer · Riwi',
    },
    summary: {
      es: 'Plataforma web comunitaria desarrollada para brindar un espacio seguro a las mujeres, facilitando el acceso a organizaciones de apoyo, la gestión de eventos y la interacción con la comunidad.',
      en: 'Community web platform built to provide a safe space for women, facilitating access to support organizations, event management, and community interaction.',
    },
    highlights: {
      es: [
        'Desarrollo de funcionalidades backend y endpoints de API REST para eventos con Node.js, Express.js y MySQL.',
        'Implementación de carga y gestión de archivos multimedia y colaboración en el diseño de la base de datos relacional.',
        'Desarrollo de componentes frontend con JavaScript, HTML5, CSS3 y Tailwind CSS usando Vite, SweetAlert2, MySQL Workbench y Git/GitHub.',
      ],
      en: [
        'Built backend features and REST API endpoints for events using Node.js, Express.js, and MySQL.',
        'Implemented multimedia file upload/management and collaborated on relational database design.',
        'Developed frontend components with JavaScript, HTML5, CSS3, and Tailwind CSS using Vite, SweetAlert2, MySQL Workbench, and Git/GitHub.',
      ],
    },
    stack: ['Node.js', 'Express.js', 'MySQL', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite', 'SweetAlert2', 'MySQL Workbench', 'GitHub'],
    demoUrl: 'https://artemisa-one.vercel.app/',
    repoUrl: 'https://github.com/Bernalyos',
    repoLabel: { es: 'Repositorio en GitHub', en: 'GitHub Repository' },
  },
  {
    id: 'architecture-practice-lab',
    title: 'Práctica de Arquitectura Hexagonal y Capas',
    category: 'practice',
    architectureBadge: {
      es: 'Práctica / Laboratorio',
      en: 'Practice / Lab',
    },
    role: {
      es: 'Práctica / Laboratorio · Aprendizaje continuo',
      en: 'Practice / Lab · Continuous learning',
    },
    summary: {
      es: 'Repositorio de práctica y laboratorio enfocado en Arquitectura Hexagonal y separación de capas (lógica/dominio, casos de uso y adaptadores) con Java y Spring Boot, mientras continúo profundizando en buenas prácticas y desarrollo backend con PHP y Laravel.',
      en: 'Practice and lab repository focused on Hexagonal Architecture and layer separation (domain logic, use cases, and adapters) with Java and Spring Boot, while deepening backend development skills with PHP and Laravel.',
    },
    highlights: {
      es: [
        'Ejercicios de separación de capas para desacoplar lógica de negocio de controladores y base de datos.',
        'Consolidación de buenas prácticas en Java / Spring Boot y exploración de desarrollo backend con PHP y Laravel.',
        'Control de versiones y documentación de avances mediante Git y GitHub.',
      ],
      en: [
        'Layer separation exercises decoupling business logic from controllers and database access.',
        'Strengthening good practices in Java / Spring Boot and exploring backend development with PHP and Laravel.',
        'Version control and progress tracking through Git and GitHub.',
      ],
    },
    stack: ['Java', 'Spring Boot', 'PHP', 'Laravel', 'SQL', 'Git', 'GitHub'],
    repoUrl: 'https://github.com/Bernalyos',
    repoLabel: { es: 'Ver repositorio', en: 'View repository' },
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
        'Ejecuté consultas SQL en Databricks e integré los resultados en informes dinámicos de Power BI y Microsoft Excel.',
        'Brindé soporte en la modificación de scripts JavaScript dentro de Oracle NetSuite.',
        'Apoyé la administración de redes, mantenimiento de equipos, soporte técnico a usuarios y mapas de calor Wi-Fi usando Fedora y herramientas Linux.',
        'Participé en equipos ágiles bajo metodología Scrum.',
      ],
      en: [
        'Executed SQL queries in Databricks and integrated results into dynamic Power BI and Microsoft Excel reports.',
        'Supported modifying JavaScript scripts inside Oracle NetSuite.',
        'Assisted in network administration, hardware maintenance, user technical support, and Wi-Fi heatmaps using Fedora and Linux tools.',
        'Participated in agile teams under Scrum methodology.',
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
        'Formación en desarrollo de software Full Stack con proyectos prácticos en Java, Spring Boot, Node.js, Angular, bases de datos SQL, Docker y Git/GitHub.',
      ],
      en: [
        'Full Stack software development training with hands-on projects in Java, Spring Boot, Node.js, Angular, SQL databases, Docker, and Git/GitHub.',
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
        'Technological training in data network management, IT support, and Windows/Linux operating systems administration.',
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
        'Certificación en fundamentos de redes, enrutamiento, switching y administración básica de infraestructura de red.',
      ],
      en: [
        'Certification in networking fundamentals, routing, switching, and core network infrastructure administration.',
      ],
    },
    tags: ['Cisco CCNA', 'Redes'],
  },
];

export const SECONDARY_EDUCATION = {
  period: '01/2020 – 12/2021',
  title: {
    es: 'Bachiller Académico',
    en: 'High School Diploma',
  },
  organization: 'IED Juan de Acosta Solera',
  location: 'Barranquilla, Colombia',
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'backend',
    label: { es: 'Backend', en: 'Backend' },
    description: {
      es: 'Tecnologías utilizadas en APIs REST y proyectos de desarrollo, junto con mi aprendizaje en PHP y Laravel.',
      en: 'Technologies used in REST APIs and development projects, alongside my learning in PHP and Laravel.',
    },
    items: [
      { name: 'Java', highlight: true },
      { name: 'Spring Boot', highlight: true },
      { name: 'Node.js', highlight: true },
      { name: 'Express.js', highlight: true },
      { name: 'Python' },
      { name: 'Flask' },
      { name: 'C#' },
      { name: 'ASP.NET Core' },
      { name: 'PHP' },
      { name: 'Laravel' },
    ],
  },
  {
    id: 'frontend',
    label: { es: 'Frontend', en: 'Frontend' },
    description: {
      es: 'Tecnologías para construcción de interfaces web y conexión con servicios REST.',
      en: 'Technologies for building web interfaces and connecting with REST services.',
    },
    items: [
      { name: 'JavaScript', highlight: true },
      { name: 'HTML5', highlight: true },
      { name: 'CSS3', highlight: true },
      { name: 'Tailwind CSS', highlight: true },
      { name: 'Angular' },
      { name: 'TypeScript' },
      { name: 'React' },
      { name: 'Bootstrap' },
    ],
  },
  {
    id: 'databases',
    label: { es: 'Bases de Datos', en: 'Databases' },
    description: {
      es: 'Bases de datos relacionales y consultas SQL aplicadas en desarrollo y análisis.',
      en: 'Relational databases and SQL queries applied in development and data analysis.',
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
      es: 'Contenedores, sistemas operativos y formación en redes de datos.',
      en: 'Containers, operating systems, and data networking foundation.',
    },
    items: [
      { name: 'Docker', highlight: true },
      { name: 'Docker Compose', highlight: true },
      { name: 'Cisco CCNA', highlight: true },
      { name: 'Linux (Fedora)', highlight: true },
      { name: 'Windows' },
    ],
  },
  {
    id: 'tools',
    label: { es: 'Herramientas y Metodologías', en: 'Tools & Methodologies' },
    description: {
      es: 'Control de versiones, pruebas de APIs, herramientas de datos y trabajo ágil.',
      en: 'Version control, API testing, data tools, and agile methodology.',
    },
    items: [
      { name: 'Git', highlight: true },
      { name: 'GitHub', highlight: true },
      { name: 'Scrum', highlight: true },
      { name: 'Postman' },
      { name: 'Vite' },
      { name: 'SweetAlert2' },
      { name: 'MySQL Workbench' },
      { name: 'Databricks' },
      { name: 'Power BI' },
      { name: 'Oracle NetSuite' },
    ],
  },
];
