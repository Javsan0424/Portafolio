import { Component } from '@angular/core';

type Language = 'en' | 'es';
type ProjectCategory = 'all' | 'fullstack' | 'backend';

interface Project {
  id: string;
  category: 'fullstack' | 'backend';
  period: { en: string; es: string };
  role: { en: string; es: string };
  title: { en: string; es: string };
  highlights: { en: string[]; es: string[] };
  tags: string[];
  githubUrl?: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Portafolio';

  lang: Language = 'en';
  selectedCategory: ProjectCategory = 'all';
  mobileMenuOpen = false;
  copiedField: 'email' | 'phone' | null = null;
  currentYear = new Date().getFullYear();

  readonly experienceTags = ['Angular', 'TypeScript', 'SQL Server', 'Full-Stack', 'Scrum'];

  readonly programmingLanguages = [
    'Python',
    'TypeScript',
    'JavaScript',
    'C++',
    'HTML5',
    'CSS3',
    'SQL',
  ];

  readonly technologiesAndTools = [
    'React',
    'Angular',
    'FastAPI',
    'Express.js',
    'Node.js',
    'Tailwind CSS',
    'PostgreSQL',
    'SQL Server',
    'MySQL',
    'Supabase',
    'Git',
    'GitHub',
    'VS Code',
    'DataGrip',
  ];

  readonly projects: Project[] = [
    {
      id: 'caritas-backend',
      category: 'backend',
      period: {
        en: 'August 2025 - December 2025',
        es: 'Agosto 2025 - Diciembre 2025',
      },
      role: {
        en: 'Backend Developer',
        es: 'Desarrollador Backend',
      },
      title: {
        en: 'Cáritas - Social Service',
        es: 'Cáritas - Servicio Social',
      },
      highlights: {
        en: [
          'Designed and implemented a high-performance RESTful API using FastAPI (Python) to integrate with a native Swift mobile app.',
          'Modeled and optimized a PostgreSQL database hosted on Supabase, ensuring high data integrity and performance.',
          'Implemented security architectures featuring OAuth2, JWT (HS256) authentication, and password hashing with salt.',
        ],
        es: [
          'Diseñé e implementé una API RESTful de alto rendimiento usando FastAPI (Python) para integrarse con una aplicación móvil nativa en Swift.',
          'Modelé y optimicé una base de datos PostgreSQL alojada en Supabase, garantizando alta integridad de datos y rendimiento.',
          'Implementé arquitecturas de seguridad con OAuth2, autenticación JWT (HS256) y cifrado de contraseñas con salt.',
        ],
      },
      tags: ['Python', 'FastAPI', 'PostgreSQL', 'Supabase', 'OAuth2', 'JWT', 'Swift Integration'],
    },
    {
      id: 'enterprise-data-platform',
      category: 'fullstack',
      period: {
        en: 'March 2025 - April 2025',
        es: 'Marzo 2025 - Abril 2025',
      },
      role: {
        en: 'Full-Stack Web Developer',
        es: 'Desarrollador Web Full-Stack',
      },
      title: {
        en: 'Enterprise Data Management Platform',
        es: 'Plataforma Empresarial de Gestión de Datos',
      },
      highlights: {
        en: [
          'Engineered a comprehensive dashboard for collecting, storing, and analyzing key company metrics (sales, clients, operations).',
          'Developed frontend interfaces using React, built backend services with Node.js/TypeScript, and managed data persistence via MySQL.',
          'Applied the full Software Development Life Cycle (SDLC) under Scrum methodology, executing unit testing and continuous integration.',
        ],
        es: [
          'Desarrollé un dashboard integral para recopilar, almacenar y analizar métricas clave de la empresa (ventas, clientes, operaciones).',
          'Construí interfaces frontend con React, servicios backend con Node.js/TypeScript y persistencia de datos con MySQL.',
          'Apliqué el ciclo de vida completo de desarrollo de software (SDLC) bajo metodología Scrum, ejecutando pruebas unitarias e integración continua.',
        ],
      },
      tags: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MySQL', 'Scrum'],
    },
  ];

  filteredProjects: Project[] = this.projects;

  private readonly translations = {
    en: this.buildTranslations(true),
    es: this.buildTranslations(false),
  };

  get t() {
    return this.translations[this.lang];
  }

  private buildTranslations(isEn: boolean) {
    return {
      nav: {
        about: isEn ? 'About' : 'Sobre mí',
        experience: isEn ? 'Experience' : 'Experiencia',
        projects: isEn ? 'Projects' : 'Proyectos',
        skills: isEn ? 'Skills & Education' : 'Habilidades y Educación',
        contact: isEn ? 'Contact' : 'Contacto',
      },
      hero: {
        role: isEn
          ? 'Full-Stack Web Developer & Computer Science Student'
          : 'Desarrollador Web Full-Stack y Estudiante de Ingeniería en Tecnologías Computacionales',
        bio: isEn
          ? 'Computer Science and Technology (ITC) student at Tecnológico de Monterrey (graduating June 2027) with hands-on experience building scalable Full-Stack web applications and secure RESTful APIs using Angular, React, TypeScript, Python/FastAPI, Node.js, and relational databases.'
          : 'Estudiante de Ingeniería en Tecnologías Computacionales (ITC) en el Tecnológico de Monterrey (graduación en junio 2027), con experiencia práctica desarrollando aplicaciones web Full-Stack escalables y APIs RESTful seguras con Angular, React, TypeScript, Python/FastAPI, Node.js y bases de datos relacionales.',
        copyEmail: isEn ? 'Copy email' : 'Copiar correo',
        copied: isEn ? 'Copied!' : '¡Copiado!',
      },
      experience: {
        heading: isEn ? 'Experience' : 'Experiencia',
        subheading: isEn
          ? 'Professional software engineering experience'
          : 'Experiencia profesional en desarrollo de software',
        role: isEn ? 'Web Developer Intern' : 'Practicante de Desarrollo Web',
        period: isEn ? 'January 2026 - June 2026' : 'Enero 2026 - Junio 2026',
        bullets: isEn
          ? [
              'Developed scalable Full-Stack web applications for enterprise clients using Agile (Scrum) methodologies.',
              'Designed and implemented dynamic, responsive user interfaces using Angular and TypeScript.',
              'Built and managed core backend business logic connected to SQL Server relational databases.',
            ]
          : [
              'Desarrollé aplicaciones web Full-Stack escalables para clientes empresariales utilizando metodologías ágiles (Scrum).',
              'Diseñé e implementé interfaces de usuario dinámicas y responsivas con Angular y TypeScript.',
              'Construí y gestioné lógica de negocio en el backend conectada a bases de datos relacionales SQL Server.',
            ],
      },
      projects: {
        heading: isEn ? 'Featured Projects' : 'Proyectos Destacados',
        subheading: isEn
          ? 'Selected backend and full-stack engineering work'
          : 'Selección de desarrollos backend y full-stack',
        filterAll: isEn ? 'All' : 'Todos',
        filterFullstack: 'Full-Stack',
        filterBackend: 'Backend',
      },
      skills: {
        heading: isEn ? 'Technical Skills & Education' : 'Habilidades Técnicas y Educación',
        subheading: isEn
          ? 'Core stack, tools, and academic background'
          : 'Stack principal, herramientas y formación académica',
        progLangs: isEn ? 'Programming Languages' : 'Lenguajes de Programación',
        techTools: isEn ? 'Technologies & Tools' : 'Tecnologías y Herramientas',
        languages: isEn ? 'Languages' : 'Idiomas',
        spokenList: isEn
          ? [
              'Spanish (Native)',
              'English (B2 / Fluent)',
              'French (Basic)',
            ]
          : [
              'Español (Nativo)',
              'Inglés (B2 / Fluido)',
              'Francés (Básico)',
            ],
      },
      education: {
        badge: isEn ? 'Education' : 'Educación',
        degree: isEn
          ? 'Bachelor of Science in Computer Science and Technology (ITC)'
          : 'Ingeniería en Tecnologías Computacionales (ITC)',
        graduation: isEn ? 'Expected Graduation: June 2027' : 'Graduación Esperada: Junio 2027',
        courseworkLabel: isEn ? 'Relevant Coursework' : 'Cursos Relevantes',
        courses: isEn
          ? [
              'Data Structures & Algorithms',
              'Software Engineering',
              'Web Development',
              'Object-Oriented Programming',
              'Database Systems',
            ]
          : [
              'Estructuras de Datos y Algoritmos',
              'Ingeniería de Software',
              'Desarrollo Web',
              'Programación Orientada a Objetos',
              'Sistemas de Bases de Datos',
            ],
      },
      footer: {
        heading: isEn ? "Let's connect" : 'Conectemos',
        description: isEn
          ? 'Open to software engineering internships and developer opportunities.'
          : 'Disponible para prácticas profesionales y oportunidades de desarrollo de software.',
        emailBtn: isEn ? 'Send Email' : 'Enviar Correo',
        rights: isEn ? 'All rights reserved.' : 'Todos los derechos reservados.',
      },
    };
  }

  setLang(language: Language): void {
    this.lang = language;
  }

  setCategory(category: ProjectCategory): void {
    this.selectedCategory = category;
    this.filteredProjects = category === 'all'
      ? this.projects
      : this.projects.filter((project) => project.category === category);
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen = false;
  }

  async copyToClipboard(text: string, field: 'email' | 'phone'): Promise<void> {
    try {
      await navigator.clipboard.writeText(text);
      this.copiedField = field;
      setTimeout(() => {
        if (this.copiedField === field) {
          this.copiedField = null;
        }
      }, 2000);
    } catch {
      // Fallback if clipboard API is restricted
      this.copiedField = null;
    }
  }
}