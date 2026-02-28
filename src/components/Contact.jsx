import { motion } from 'framer-motion';
import {
    FaLinkedinIn,
    FaGithub,
    FaEnvelope,
    FaPhoneAlt,
} from 'react-icons/fa';
import portfolioData from '../data/portfolioData';
import './Contact.css';

const fadeInUp = {
    hidden: { opacity: 0, y: 25 },
    visible: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.1, duration: 0.5, ease: 'easeOut' },
    }),
};

function Contact() {
    const { personal } = portfolioData;

    return (
        <>
            <section className="contact" id="contact">
                <div className="container">
                    <motion.h2
                        className="section-title"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeInUp}
                    >
                        contacto
                    </motion.h2>
                    <motion.p
                        className="section-subtitle"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeInUp}
                        custom={1}
                    >
                        ¿Tienes un proyecto en mente? Hablemos
                    </motion.p>

                    <motion.div
                        className="contact-terminal terminal-window"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeInUp}
                        custom={2}
                    >
                        <div className="terminal-header">
                            <div className="terminal-dot red"></div>
                            <div className="terminal-dot yellow"></div>
                            <div className="terminal-dot green"></div>
                            <span className="terminal-title">contacto.sh — ~/portfolio</span>
                        </div>
                        <div className="terminal-body contact-body">
                            <h3 className="contact-cta-title">¡Trabajemos juntos!</h3>
                            <p className="contact-cta-text">
                                Estoy buscando oportunidades donde pueda aportar
                                mis conocimientos en Backend y DevOps.
                            </p>
                            <p className="contact-location">{personal.location}</p>

                            <div className="contact-cta-buttons">
                                <a
                                    href={personal.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="contact-cta-btn linkedin"
                                >
                                    <FaLinkedinIn /> LinkedIn
                                </a>
                                <a
                                    href={personal.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="contact-cta-btn github"
                                >
                                    <FaGithub /> GitHub
                                </a>
                                <a
                                    href={`mailto:${personal.email}?subject=Contacto desde Portfolio&body=Hola Alvaro,%0D%0A%0D%0A`}
                                    className="contact-cta-btn email"
                                >
                                    <FaEnvelope /> Email
                                </a>
                                <a
                                    href={`https://wa.me/59176967951?text=Hola%20Alvaro%2C%20vi%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20contactarte.`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="contact-cta-btn phone"
                                >
                                    <FaPhoneAlt /> WhatsApp
                                </a>
                            </div>

                            <p className="contact-terminal-prompt">
                                <span className="prompt-green">❯</span> echo &quot;Gracias por visitar mi portafolio&quot; <span className="typing-cursor"></span>
                            </p>
                        </div>
                    </motion.div>
                </div>
            </section>

            <footer className="footer">
                <div className="container">
                    <p>
                        <span className="footer-green">©</span> {new Date().getFullYear()} {personal.name} <span className="footer-green">|</span> Built with React <span className="footer-green">&amp;</span> ☕
                    </p>
                </div>
            </footer>
        </>
    );
}

export default Contact;
