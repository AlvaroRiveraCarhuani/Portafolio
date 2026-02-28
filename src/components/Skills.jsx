import { motion } from 'framer-motion';
import portfolioData from '../data/portfolioData';
import './Skills.css';

const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.08, duration: 0.5, ease: 'easeOut' },
    }),
};

function Skills() {
    const { skillCategories } = portfolioData;

    return (
        <section className="skills" id="skills">
            <div className="container">
                <motion.h2
                    className="section-title"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                >
                    skills
                </motion.h2>
                <motion.p
                    className="section-subtitle"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                    custom={1}
                >
                    Tecnologías y herramientas que utilizo
                </motion.p>

                <div className="skills-terminal terminal-window">
                    <div className="terminal-header">
                        <div className="terminal-dot red"></div>
                        <div className="terminal-dot yellow"></div>
                        <div className="terminal-dot green"></div>
                        <span className="terminal-title">skills.config — ~/portfolio</span>
                    </div>
                    <div className="terminal-body">
                        <div className="skills-categories">
                            {skillCategories.map((cat, catIdx) => (
                                <motion.div
                                    key={cat.name}
                                    className="skill-category"
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true }}
                                    variants={fadeInUp}
                                    custom={catIdx + 1}
                                >
                                    <span className={`skill-category-name ${cat.color}`}>
                                        {cat.name}
                                    </span>
                                    <div className="skill-items">
                                        {cat.items.map((skill) => {
                                            const Icon = skill.icon;
                                            return (
                                                <span
                                                    key={skill.name}
                                                    className={`skill-item ${cat.color}`}
                                                >
                                                    <Icon className="skill-item-icon" />
                                                    {skill.name}
                                                </span>
                                            );
                                        })}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Skills;
