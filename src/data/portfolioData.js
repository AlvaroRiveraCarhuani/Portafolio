import {
    FaLinkedinIn,
    FaGithub,
    FaEnvelope,
    FaPhoneAlt,
    FaPython,
    FaDocker,
    FaReact,
    FaGitAlt,
    FaLinux,
    FaDatabase,
    FaHtml5,
} from "react-icons/fa";
import {
    SiFastapi,
    SiFlask,
    SiMysql,
    SiGithubactions,
    SiJavascript,
    SiJsonwebtokens,
    SiPostgresql,
    SiGo,
    SiAngular,
    SiTraefikproxy,
    SiTypescript,
} from "react-icons/si";

const sharedSocialLinks = [
    {
        icon: FaLinkedinIn,
        url: "https://www.linkedin.com/in/alvaro-riverac",
        label: "LinkedIn",
    },
    {
        icon: FaGithub,
        url: "https://github.com/AlvaroRiveraCarhuani",
        label: "GitHub",
    },
    {
        icon: FaEnvelope,
        url: "mailto:alvaro.regulo.rivera@gmail.com",
        label: "Email",
    },
    {
        icon: FaPhoneAlt,
        url: "tel:+59176967951",
        label: "Teléfono",
    },
];

const sharedSkillCategories = [
    {
        name: "Languages",
        labelColor: "#00ff41",
        items: [
            { name: "Go", icon: SiGo, color: "#00ADD8" },
            { name: "Python", icon: FaPython, color: "#3776AB" },
            { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
            { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
        ],
    },
    {
        name: "Backend",
        labelColor: "#ffb86c",
        items: [
            { name: "net/http (Go)", icon: SiGo, color: "#00ADD8" },
            { name: "FastAPI", icon: SiFastapi, color: "#009688" },
            { name: "Flask", icon: SiFlask, color: "#adbac7" },
            { name: "REST APIs", icon: FaDatabase, color: "#00ff41" },
            { name: "JWT & RBAC", icon: SiJsonwebtokens, color: "#d63aff" },
        ],
    },
    {
        name: "Frontend",
        labelColor: "#8be9fd",
        items: [
            { name: "Angular", icon: SiAngular, color: "#DD0031" },
            { name: "React", icon: FaReact, color: "#61DAFB" },
            { name: "HTML5/CSS3", icon: FaHtml5, color: "#E34F26" },
        ],
    },
    {
        name: "DevOps & Tools",
        labelColor: "#ff79c6",
        items: [
            { name: "Docker", icon: FaDocker, color: "#2496ED" },
            { name: "Traefik", icon: SiTraefikproxy, color: "#24A1DE" },
            { name: "Linux", icon: FaLinux, color: "#FCC624" },
            { name: "Git/GitHub", icon: FaGitAlt, color: "#F05032" },
            { name: "CI/CD", icon: SiGithubactions, color: "#2088FF" },
        ],
    },
    {
        name: "Databases",
        labelColor: "#bd93f9",
        items: [
            { name: "PostgreSQL", icon: SiPostgresql, color: "#336791" },
            { name: "MySQL", icon: SiMysql, color: "#4479A1" },
        ],
    },
];

export const getPortfolioData = (lang = 'es') => {
    const isEn = lang === 'en';

    return {
        navItems: [
            { label: isEn ? 'home' : 'inicio', to: 'hero' },
            { label: isEn ? 'about' : 'sobre_mi', to: 'about' },
            { label: 'skills', to: 'skills' },
            { label: isEn ? 'projects' : 'proyectos', to: 'projects' },
            { label: isEn ? 'contact' : 'contacto', to: 'contact' },
        ],

        personal: {
            name: "Alvaro Rivera",
            title: isEn ? "Systems Engineer" : "Ingeniero de Sistemas",
            subtitle: "Backend & DevOps",
            phone: "+591 76967951",
            email: "alvaro.regulo.rivera@gmail.com",
            location: "Cochabamba, Bolivia",
            linkedin: "https://www.linkedin.com/in/alvaro-riverac",
            github: "https://github.com/AlvaroRiveraCarhuani",
            photo: "/perfil.jpg",
            cv: isEn ? "/CV_alvaro_En.pdf" : "/CV_alvaro_Es.pdf",
        },

        hero: {
            cvBtn: "cat cv.pdf",
            contactBtn: isEn ? "./contact.sh" : "./contacto.sh",
            scroll: "scroll",
        },

        about: {
            sectionTitle: isEn ? "about_me" : "sobre_mi",
            sectionSubtitle: isEn ? "A bit more about who I am" : "Un poco más sobre quién soy",
            terminalTitle: "about.md — ~/portfolio",
            bio: isEn
                ? "Final-year Systems Engineering student at Universidad Adventista de Bolivia (UAB) focused on Backend and DevOps. Experienced in designing and developing scalable architectures with Go and Python (FastAPI, Flask), modern frontend with Angular and React, and infrastructure automation with Docker, Traefik, and PostgreSQL, prioritizing security (JWT, RBAC) and engineering best practices."
                : "Estudiante de último año de Ingeniería de Sistemas (UAB) enfocado en Backend y DevOps. Especializado en el diseño y desarrollo de arquitecturas escalables con Go y Python (FastAPI, Flask), frontend moderno con Angular y React, y automatización de infraestructura con Docker, Traefik y PostgreSQL, priorizando seguridad (JWT, RBAC) y buenas prácticas de ingeniería.",
            educationTitle: isEn ? "🎓 Education" : "🎓 Formación",
            educationDegree: isEn ? "B.S. in Systems Engineering" : "Ingeniería de Sistemas",
            educationInstitution: "Universidad Adventista de Bolivia (UAB)",
            educationYear: isEn ? "2023 – 2026 (Expected)" : "2023 – 2026 (Esperado)",
            languagesTitle: isEn ? "🌐 Languages" : "🌐 Idiomas",
            languages: isEn
                ? [
                    { name: "Spanish", level: "Native" },
                    { name: "English", level: "Intermediate B1 — technical focus" },
                ]
                : [
                    { name: "Español", level: "Nativo" },
                    { name: "Inglés", level: "Intermedio B1 — enfoque técnico" },
                ],
            softSkillsTitle: isEn ? "⚡ Soft Skills" : "⚡ Aptitudes",
            softSkills: isEn
                ? ["Clear technical communication", "Critical thinking", "Time management"]
                : ["Comunicación técnica clara", "Pensamiento crítico", "Gestión del tiempo"],
        },

        skills: {
            sectionTitle: "skills",
            sectionSubtitle: isEn
                ? "Technologies and tools I work with"
                : "Tecnologías y herramientas que utilizo",
            terminalTitle: "skills.config — ~/portfolio",
            categories: sharedSkillCategories,
        },

        projects: {
            sectionTitle: isEn ? "projects" : "proyectos",
            sectionSubtitle: isEn
                ? "Some of my featured projects"
                : "Algunos de mis trabajos destacados",
            detailsToggle: {
                show: isEn ? "Architecture details" : "Detalles de arquitectura",
                hide: isEn ? "Hide architecture" : "Ocultar arquitectura",
            },
            statusLabels: {
                completed: isEn ? "Completed" : "Completado",
                inProgress: isEn ? "In Progress" : "En Desarrollo",
            },
            list: [
                {
                    title: isEn ? "Thesis Project" : "Proyecto de Grado",
                    fileTitle: isEn ? "thesis_project.md" : "proyecto_de_grado.md",
                    subtitle: isEn
                        ? "SOLV — Orchestration & Go Backend"
                        : "SOLV — Orquestación & Backend en Go",
                    description: isEn
                        ? "Virtual laboratory orchestration system with a Go backend and Angular frontend. Dynamic container provisioning with Docker Engine SDK, real-time communication via WebSockets, and multi-tenant persistence in PostgreSQL with Traefik."
                        : "Sistema de orquestación de laboratorios virtuales con backend en Go y frontend en Angular. Gestión dinámica de contenedores con Docker Engine SDK, comunicación en tiempo real con WebSockets y persistencia multi-tenant en PostgreSQL con Traefik.",
                    tech: ["Go", "Angular", "Docker SDK", "PostgreSQL", "Traefik", "WebSockets"],
                    status: isEn ? "In Progress" : "En Desarrollo",
                    statusType: "in-progress",
                    github: "https://github.com/AlvaroRiveraCarhuani/SOLV_PG",
                    highlights: isEn
                        ? [
                            "Decoupled Hexagonal Architecture (Ports & Adapters).",
                            "Standard Go 1.26 HTTP server (net/http.ServeMux) and concurrent workflows.",
                            "Ephemeral sandbox orchestration with Docker Engine SDK in isolated networks.",
                            "Wildcard TLS termination and HttpOnly ForwardAuth with Traefik v3.",
                            "Logical multi-tenancy isolated by tenant_id in PostgreSQL.",
                        ]
                        : [
                            "Arquitectura Hexagonal (Puertos y Adaptadores) desacoplada.",
                            "Servidor nulo HTTP en Go 1.26 (net/http.ServeMux) y concurrencia pura.",
                            "Orquestación de sandboxes efímeros con Docker Engine SDK y red aislada.",
                            "Terminación TLS Wildcard y ForwardAuth HttpOnly con Traefik v3.",
                            "Multi-tenancy lógico mediante aislamiento por tenant_id en PostgreSQL.",
                        ],
                },
                {
                    title: isEn ? "Sports Courses" : "Cursos Deportivos",
                    fileTitle: isEn ? "sports_courses.md" : "cursos_deportivos.md",
                    subtitle: isEn ? "Full-stack Application" : "Aplicación Full-stack",
                    description: isEn
                        ? "Comprehensive course management platform featuring Role-Based Access Control (RBAC). Secure authentication with JWT, reactive UI in React, and CI/CD pipelines with GitHub Actions for Docker images."
                        : "Plataforma integral de gestión de cursos con Control de Acceso Basado en Roles (RBAC). Autenticación segura con JWT, UI reactiva en React y flujo CI/CD con GitHub Actions para imágenes Docker.",
                    tech: ["FastAPI", "React", "JWT", "MySQL", "Docker", "GitHub Actions"],
                    status: isEn ? "Completed" : "Completado",
                    statusType: "completed",
                    github: "https://github.com/AlvaroRiveraCarhuani/cursosDeportivos",
                    highlights: isEn
                        ? [
                            "Role-Based Access Control (RBAC) and JWT authorization.",
                            "GitHub Actions CI/CD pipeline for building and publishing Docker images.",
                            "Reactive React frontend integrated with FastAPI REST endpoints.",
                        ]
                        : [
                            "Control de acceso basado en roles (RBAC) y autorización con JWT.",
                            "Pipeline CI/CD en GitHub Actions para build y publicación de imágenes Docker.",
                            "Integración frontend reactivo en React consumiendo endpoints REST en FastAPI.",
                        ],
                },
                {
                    title: "Server Tracker",
                    fileTitle: "server_tracker.md",
                    subtitle: isEn ? "Backend & Monitoring" : "Backend & Monitoreo",
                    description: isEn
                        ? "Proactive monitoring tool to track real-time server health and performance. Containerized microservices architecture ensuring scalability and high availability."
                        : "Herramienta de monitoreo proactivo para rastrear el estado y rendimiento de servidores en tiempo real. Microservicios contenedorizados para escalabilidad y alta disponibilidad.",
                    tech: ["Python", "Docker", "Microservicios"],
                    status: isEn ? "Completed" : "Completado",
                    statusType: "completed",
                    github: "https://github.com/AlvaroRiveraCarhuani/server_tracker",
                    highlights: isEn
                        ? [
                            "Lightweight real-time metrics collection agent for CPU, memory, and disk.",
                            "Containerized microservices architecture with Docker.",
                            "Modular design with database logging for history and alerts.",
                        ]
                        : [
                            "Agente ligero de recolección de métricas de CPU, memoria y disco en tiempo real.",
                            "Arquitectura basada en microservicios contenerizados con Docker.",
                            "Estructura modular con base de datos para historial y alertas.",
                        ],
                },
                {
                    title: "Python CLI Manager",
                    fileTitle: "python_cli_manager.md",
                    subtitle: isEn ? "Pure Logic" : "Lógica Pura",
                    description: isEn
                        ? "Command-line interface tool for persistent data management, focusing on logical efficiency and robust input validation."
                        : "Herramienta de línea de comandos para gestión de datos persistentes, enfocada en eficiencia lógica y validación de entradas.",
                    tech: ["Python", "CLI"],
                    status: isEn ? "Completed" : "Completado",
                    statusType: "completed",
                    github: "https://github.com/AlvaroRiveraCarhuani/Python-CLI-Manager",
                    highlights: isEn
                        ? [
                            "Data manipulation and persistence via CLI without heavy dependencies.",
                            "Strict input validation and comprehensive error handling.",
                        ]
                        : [
                            "Manipulación y persistencia de datos mediante CLI sin dependencias pesadas.",
                            "Validación estricta de entradas y manejo robusto de excepciones.",
                        ],
                },
            ],
        },

        contact: {
            sectionTitle: isEn ? "contact" : "contacto",
            sectionSubtitle: isEn
                ? "Have a project in mind? Let's talk"
                : "¿Tienes un proyecto en mente? Hablemos",
            terminalTitle: isEn ? "contact.sh — ~/portfolio" : "contacto.sh — ~/portfolio",
            ctaTitle: isEn ? "Let's work together!" : "¡Trabajemos juntos!",
            ctaText: isEn
                ? "I am looking for opportunities where I can contribute my expertise in Backend and DevOps engineering."
                : "Estoy buscando oportunidades donde pueda aportar mis conocimientos en Backend y DevOps.",
            terminalPrompt: isEn
                ? 'echo "Thank you for visiting my portfolio"'
                : 'echo "Gracias por visitar mi portafolio"',
            footerText: isEn ? "Built with React" : "Construido con React",
            emailSubject: isEn ? "Contact from Portfolio" : "Contacto desde Portfolio",
            emailBody: isEn ? "Hello Alvaro,%0D%0A%0D%0A" : "Hola Alvaro,%0D%0A%0D%0A",
            whatsappText: isEn
                ? "Hello%20Alvaro%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect."
                : "Hola%20Alvaro%2C%20vi%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20contactarte.",
        },

        socialLinks: sharedSocialLinks,
    };
};

const defaultPortfolioData = getPortfolioData('es');
export default defaultPortfolioData;
