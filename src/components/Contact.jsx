import { motion } from 'framer-motion';
import {
    FaLinkedinIn,
    FaGithub,
    FaEnvelope,
    FaPhoneAlt,
} from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';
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
    const { data } = useLanguage();
    const { personal, contact } = data;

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
                        {contact.sectionTitle}
                    </motion.h2>
                    <motion.p
                        className="section-subtitle"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeInUp}
                        custom={1}
                    >
                        {contact.sectionSubtitle}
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
                            <span className="terminal-title">{contact.terminalTitle}</span>
                        </div>
                        <div className="terminal-body contact-body">
                            <h3 className="contact-cta-title">{contact.ctaTitle}</h3>
                            <p className="contact-cta-text">{contact.ctaText}</p>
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
                                    href={`mailto:${personal.email}?subject=${contact.emailSubject}&body=${contact.emailBody}`}
                                    className="contact-cta-btn email"
                                >
                                    <FaEnvelope /> Email
                                </a>
                                <a
                                    href={`https://wa.me/59176967951?text=${contact.whatsappText}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="contact-cta-btn phone"
                                >
                                    <FaPhoneAlt /> WhatsApp
                                </a>
                            </div>

                            <p className="contact-terminal-prompt">
                                <span className="prompt-green">❯</span> {contact.terminalPrompt} <span className="typing-cursor"></span>
                            </p>
                        </div>
                    </motion.div>
                </div>
            </section>

            <footer className="footer">
                <div className="container">
                    <p>
                        <span className="footer-green">©</span> {new Date().getFullYear()} {personal.name} <span className="footer-green">|</span> {contact.footerText}{' '}
                    </p>
                </div>
            </footer>
        </>
    );
}

export default Contact;
