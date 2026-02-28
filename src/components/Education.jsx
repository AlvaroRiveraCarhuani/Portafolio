import { motion } from 'framer-motion';
import portfolioData from '../data/portfolioData';
import './Education.css';

const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.15, duration: 0.6, ease: 'easeOut' },
    }),
};

function Education() {
    const { education } = portfolioData;

    return (
        <section className="education" id="education">
            <div className="container">
                <motion.h2
                    className="section-title"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                >
                    Educación
                </motion.h2>
                <motion.p
                    className="section-subtitle"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                    custom={1}
                >
                    Mi formación académica
                </motion.p>

                <div className="education-timeline">
                    {education.map((item, i) => (
                        <motion.div
                            key={item.degree}
                            className="timeline-item"
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={fadeInUp}
                            custom={i + 1}
                        >
                            <div className="timeline-dot"></div>
                            <div className="timeline-content glass">
                                <span className="timeline-year">{item.year}</span>
                                <h3 className="timeline-degree">{item.degree}</h3>
                                <p className="timeline-institution">{item.institution}</p>
                                <p className="timeline-description">{item.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Education;
