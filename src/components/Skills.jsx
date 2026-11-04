import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import './Skills.css';

const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.08, duration: 0.5, ease: 'easeOut' },
    }),
};

function hexToRgba(hex, alpha) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function Skills() {
    const { data } = useLanguage();
    const { skills } = data;
    const { categories } = skills;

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
                    {skills.sectionTitle}
                </motion.h2>
                <motion.p
                    className="section-subtitle"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                    custom={1}
                >
                    {skills.sectionSubtitle}
                </motion.p>

                <div className="skills-terminal terminal-window">
                    <div className="terminal-header">
                        <div className="terminal-dot red"></div>
                        <div className="terminal-dot yellow"></div>
                        <div className="terminal-dot green"></div>
                        <span className="terminal-title">{skills.terminalTitle}</span>
                    </div>
                    <div className="terminal-body">
                        <div className="skills-categories">
                            {categories.map((cat, catIdx) => (
                                <motion.div
                                    key={cat.name}
                                    className="skill-category"
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true }}
                                    variants={fadeInUp}
                                    custom={catIdx + 1}
                                >
                                    <span
                                        className="skill-category-name"
                                        style={{ color: cat.labelColor }}
                                    >
                                        {cat.name}
                                    </span>
                                    <div className="skill-items">
                                        {cat.items.map((skill) => {
                                            const Icon = skill.icon;
                                            const c = skill.color;
                                            return (
                                                <span
                                                    key={skill.name}
                                                    className="skill-item"
                                                    style={{
                                                        '--skill-color': c,
                                                        borderColor: hexToRgba(c, 0.3),
                                                        color: c,
                                                    }}
                                                    onMouseEnter={(e) => {
                                                        e.currentTarget.style.borderColor = c;
                                                        e.currentTarget.style.boxShadow = `0 4px 14px ${hexToRgba(c, 0.2)}`;
                                                        e.currentTarget.style.background = hexToRgba(c, 0.08);
                                                    }}
                                                    onMouseLeave={(e) => {
                                                        e.currentTarget.style.borderColor = hexToRgba(c, 0.3);
                                                        e.currentTarget.style.boxShadow = 'none';
                                                        e.currentTarget.style.background = 'transparent';
                                                    }}
                                                >
                                                    <Icon className="skill-item-icon" style={{ color: c }} />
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
