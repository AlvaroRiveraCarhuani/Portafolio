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
    FaCss3Alt,
} from "react-icons/fa";
import {
    SiFastapi,
    SiFlask,
    SiMysql,
    SiGithubactions,
    SiJavascript,
    SiJsonwebtokens,
    SiPostgresql,
} from "react-icons/si";

const portfolioData = {
    personal: {
        name: "Alvaro Rivera",
        title: "Ingeniero de Sistemas",
        subtitle: "Backend & DevOps",
        phone: "+591 76967951",
        email: "alvaro.regulo.rivera@gmail.com",
        location: "Cochabamba, Bolivia",
        linkedin: "https://www.linkedin.com/in/alvaro-riverac",
        github: "https://github.com/AlvaroRiveraCarhuani",
        photo: "/perfil.jpg",
        cv: "/CV_alvaro_Es.pdf",
    },

    about:
        "Estudiante de último año de Ingeniería de Sistemas (UAB) enfocado en DevOps y Backend. Especialista en la automatización de infraestructura con Docker y el desarrollo de aplicaciones escalables con Python (FastAPI, Flask) y React, priorizando la seguridad mediante JWT y RBAC.",

    // Skills grouped by category (no percentages)
    skillCategories: [
        {
            name: "Languages",
            color: "green",
            items: [
                { name: "Python", icon: FaPython },
                { name: "JavaScript", icon: SiJavascript },
            ],
        },
        {
            name: "Backend",
            color: "amber",
            items: [
                { name: "FastAPI", icon: SiFastapi },
                { name: "Flask", icon: SiFlask },
                { name: "REST APIs", icon: FaDatabase },
                { name: "JWT & RBAC", icon: SiJsonwebtokens },
            ],
        },
        {
            name: "Frontend",
            color: "cyan",
            items: [
                { name: "React", icon: FaReact },
                { name: "HTML5/CSS3", icon: FaHtml5 },
            ],
        },
        {
            name: "DevOps & Tools",
            color: "pink",
            items: [
                { name: "Docker", icon: FaDocker },
                { name: "Linux", icon: FaLinux },
                { name: "Git/GitHub", icon: FaGitAlt },
                { name: "CI/CD", icon: SiGithubactions },
            ],
        },
        {
            name: "Databases",
            color: "purple",
            items: [
                { name: "MySQL", icon: SiMysql },
                { name: "Postgres", icon: SiPostgresql },
            ],
        },
    ],

    projects: [
        {
            title: "Proyecto de Grado",
            subtitle: "Infraestructura como Código (IaC)",
            description:
                "Investigación y diseño de una arquitectura IaC para automatizar entornos educativos. Optimización de recursos universitarios mediante contenedorización de servicios y redes virtuales.",
            tech: ["Docker", "Virtualización", "Bash", "Linux"],
            status: "En Desarrollo",
        },
        {
            title: "Cursos Deportivos",
            subtitle: "Aplicación Full-stack",
            description:
                "Plataforma integral de gestión de cursos con Control de Acceso Basado en Roles (RBAC). Autenticación segura con JWT, UI reactiva en React y flujo CI/CD con GitHub Actions para imágenes Docker.",
            tech: ["FastAPI", "React", "JWT", "MySQL", "Docker", "GitHub Actions"],
            status: "Completado",
        },
        {
            title: "Server Tracker",
            subtitle: "Backend & Monitoreo",
            description:
                "Herramienta de monitoreo proactivo para rastrear el estado y rendimiento de servidores en tiempo real. Microservicios contenedorizados para escalabilidad y alta disponibilidad.",
            tech: ["Python", "Docker", "Microservicios"],
            status: "Completado",
        },
        {
            title: "Python CLI Manager",
            subtitle: "Lógica Pura",
            description:
                "Herramienta de línea de comandos para gestión de datos persistentes, enfocada en eficiencia lógica y validación de entradas.",
            tech: ["Python", "CLI"],
            status: "Completado",
        },
    ],

    education: {
        degree: "Ingeniería de Sistemas",
        institution: "Universidad Adventista de Bolivia (UAB)",
        year: "2020 – 2026 (Esperado)",
    },

    languages: [
        { name: "Español", level: "Nativo" },
        { name: "Inglés", level: "Intermedio B1 — enfoque técnico" },
    ],

    softSkills: ["Comunicación técnica", "Pensamiento crítico", "Gestión del tiempo"],

    socialLinks: [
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
    ],
};

export default portfolioData;
