import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaChevronDown, FaCodeBranch } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';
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
    const { data } = useLanguage();
    const { projects } = data;
    const [expandedProject, setExpandedProject] = useState(null);

    const toggleDetails = (title) => {
        setExpandedProject(prev => (prev === title ? null : title));
    };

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
                    {projects.sectionTitle}
                </motion.h2>
                <motion.p
                    className="section-subtitle"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                    custom={1}
                >
                    {projects.sectionSubtitle}
                </motion.p>

                <div className="projects-grid">
                    {projects.list.map((project, i) => {
                        const isExpanded = expandedProject === project.title;

                        return (
                            <motion.div
                                key={project.title}
                                className={`project-card terminal-window ${isExpanded ? 'is-expanded' : ''}`}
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
                                    <span className="terminal-title">{project.fileTitle}</span>
                                </div>
                                <div className="project-card-body">
                                    <div className="project-header">
                                        <div>
                                            <h3 className="project-title">{project.title}</h3>
                                            <p className="project-subtitle">{project.subtitle}</p>
                                        </div>
                                        <span
                                            className={`project-status ${project.statusType === 'completed' ? 'completed' : 'in-progress'
                                                }`}
                                        >
                                            {project.status}
                                        </span>
                                    </div>

                                    <p className="project-description">{project.description}</p>

                                    {project.highlights && project.highlights.length > 0 && (
                                        <div className="project-details-section">
                                            <button
                                                type="button"
                                                className={`project-details-toggle ${isExpanded ? 'active' : ''}`}
                                                onClick={() => toggleDetails(project.title)}
                                                aria-expanded={isExpanded}
                                            >
                                                <FaCodeBranch className="details-toggle-icon" />
                                                <span>{isExpanded ? projects.detailsToggle.hide : projects.detailsToggle.show}</span>
                                                <FaChevronDown className={`details-chevron ${isExpanded ? 'rotated' : ''}`} />
                                            </button>

                                            <AnimatePresence initial={false}>
                                                {isExpanded && (
                                                    <motion.div
                                                        key="content"
                                                        className="project-highlights"
                                                        initial={{ opacity: 0, height: 0 }}
                                                        animate={{
                                                            opacity: 1,
                                                            height: 'auto',
                                                            transition: {
                                                                height: { duration: 0.35, ease: [0.25, 1, 0.5, 1] },
                                                                opacity: { duration: 0.25, delay: 0.1 }
                                                            }
                                                        }}
                                                        exit={{
                                                            opacity: 0,
                                                            height: 0,
                                                            transition: {
                                                                height: { duration: 0.3, ease: [0.25, 1, 0.5, 1] },
                                                                opacity: { duration: 0.15 }
                                                            }
                                                        }}
                                                    >
                                                        <ul className="highlights-list">
                                                            {project.highlights.map((point, idx) => (
                                                                <li key={idx}>
                                                                    <span className="highlight-bullet">❯</span>
                                                                    <span>{point}</span>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    )}

                                    <div className="project-card-footer">
                                        <div className="project-tech">
                                            {project.tech.map((tech) => (
                                                <span key={tech} className="tech-tag">
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                        {project.github && (
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="project-github-btn"
                                                aria-label={`Ver código de ${project.title} en GitHub`}
                                            >
                                                <FaGithub className="github-btn-icon" />
                                                <span>GitHub</span>
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default Projects;
