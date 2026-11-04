import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import './About.css';

const fadeInUp = {
    hidden: { opacity: 0, y: 25 },
    visible: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.1, duration: 0.5, ease: 'easeOut' },
    }),
};

function About() {
    const { language, data } = useLanguage();
    const { about, personal } = data;

    return (
        <section className="about" id="about">
            <div className="container">
                <motion.h2
                    className="section-title"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={fadeInUp}
                >
                    {about.sectionTitle}
                </motion.h2>
                <motion.p
                    className="section-subtitle"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={fadeInUp}
                    custom={1}
                >
                    {about.sectionSubtitle}
                </motion.p>

                <div className="about-terminal terminal-window">
                    <div className="terminal-header">
                        <div className="terminal-dot red"></div>
                        <div className="terminal-dot yellow"></div>
                        <div className="terminal-dot green"></div>
                        <span className="terminal-title">{about.terminalTitle}</span>
                    </div>
                    <div className="terminal-body">
                        <motion.div
                            className="about-text"
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.3 }}
                            variants={fadeInUp}
                            custom={2}
                        >
                            <span className="about-line">{about.bio}</span>
                        </motion.div>

                        <div className="about-info-grid">
                            {/* Formación Académica */}
                            <motion.div
                                className="about-info-block glass"
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={fadeInUp}
                                custom={3}
                            >
                                <h3 className="about-info-block-title">{about.educationTitle}</h3>
                                <div className="about-education-inline">
                                    <span className="edu-degree">{about.educationDegree}</span>
                                    <br />
                                    <span className="edu-institution">{about.educationInstitution}</span>
                                    <br />
                                    <span className="edu-year">{about.educationYear}</span>
                                </div>
                            </motion.div>

                            {/* Idiomas */}
                            <motion.div
                                className="about-info-block glass"
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={fadeInUp}
                                custom={4}
                            >
                                <h3 className="about-info-block-title">{about.languagesTitle}</h3>
                                <div className="about-tags">
                                    {about.languages.map((lang) => (
                                        <span key={lang.name} className="tag tag-cyan">
                                            {lang.name} — {lang.level}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>

                            {/* Aptitudes */}
                            <motion.div
                                className="about-info-block glass"
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={fadeInUp}
                                custom={5}
                            >
                                <h3 className="about-info-block-title">{about.softSkillsTitle}</h3>
                                <div className="about-tags">
                                    {about.softSkills.map((skill) => (
                                        <span key={skill} className="tag tag-purple">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>

                            {/* Ubicación */}
                            <motion.div
                                className="about-info-block glass"
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={fadeInUp}
                                custom={6}
                            >
                                <h3 className="about-info-block-title">
                                    {language === 'en' ? '📍 Location' : '📍 Ubicación'}
                                </h3>
                                <div className="about-tags">
                                    <span className="tag tag-amber">{personal.location}</span>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;
