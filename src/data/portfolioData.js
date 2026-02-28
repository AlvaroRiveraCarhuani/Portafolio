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

    // Skills grouped by category — each item has its own brand color
    skillCategories: [
        {
            name: "Languages",
            labelColor: "#00ff41",
            items: [
                { name: "Python", icon: FaPython, color: "#3776AB" },
                { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
            ],
        },
        {
            name: "Backend",
            labelColor: "#ffb86c",
            items: [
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
                { name: "React", icon: FaReact, color: "#61DAFB" },
                { name: "HTML5/CSS3", icon: FaHtml5, color: "#E34F26" },
            ],
        },
        {
            name: "DevOps & Tools",
            labelColor: "#ff79c6",
            items: [
                { name: "Docker", icon: FaDocker, color: "#2496ED" },
                { name: "Linux", icon: FaLinux, color: "#FCC624" },
                { name: "Git/GitHub", icon: FaGitAlt, color: "#F05032" },
                { name: "CI/CD", icon: SiGithubactions, color: "#2088FF" },
            ],
        },
        {
            name: "Databases",
            labelColor: "#bd93f9",
            items: [
                { name: "MySQL", icon: SiMysql, color: "#4479A1" },
                { name: "Postgres", icon: SiPostgresql, color: "#336791" },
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
        year: "2023 – 2026 (Esperado)",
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
