import { motion } from 'framer-motion';
import portfolioData from '../data/portfolioData';
import './Projects.css';

const fadeInUp = {
    hidden: { opacity: 0, y: 25 },
    visible: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.1, duration: 0.5, ease: 'easeOut' },
    }),
};

function Projects() {
    const { projects } = portfolioData;

    return (
        <section className="projects" id="projects">
            <div className="container">
                <motion.h2
                    className="section-title"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                >
                    proyectos
                </motion.h2>
                <motion.p
                    className="section-subtitle"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                    custom={1}
                >
                    Algunos de mis trabajos destacados
                </motion.p>

                <div className="projects-grid">
                    {projects.map((project, i) => (
                        <motion.div
                            key={project.title}
                            className="project-card terminal-window"
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={fadeInUp}
                            custom={i + 1}
                        >
                            <div className="terminal-header">
                                <div className="terminal-dot red"></div>
                                <div className="terminal-dot yellow"></div>
                                <div className="terminal-dot green"></div>
                                <span className="terminal-title">{project.title.toLowerCase().replace(/\s/g, '_')}.md</span>
                            </div>
                            <div className="project-card-body">
                                <div className="project-header">
                                    <div>
                                        <h3 className="project-title">{project.title}</h3>
                                        <p className="project-subtitle">{project.subtitle}</p>
                                    </div>
                                    <span
                                        className={`project-status ${project.status === 'Completado' ? 'completed' : 'in-progress'
                                            }`}
                                    >
                                        {project.status}
                                    </span>
                                </div>

                                <p className="project-description">{project.description}</p>

                                <div className="project-tech">
                                    {project.tech.map((tech) => (
                                        <span key={tech} className="tech-tag">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Projects;
