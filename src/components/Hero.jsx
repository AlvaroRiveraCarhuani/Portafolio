import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaFileDownload, FaChevronDown } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';
import './Hero.css';

function TypingText({ text, delay = 0 }) {
    const [displayed, setDisplayed] = useState('');
    const [done, setDone] = useState(false);

    useEffect(() => {
        let timeout;
        setDisplayed('');
        setDone(false);
        const startDelay = setTimeout(() => {
            let i = 0;
            const type = () => {
                if (i < text.length) {
                    setDisplayed(text.slice(0, i + 1));
                    i++;
                    timeout = setTimeout(type, 40 + Math.random() * 40);
                } else {
                    setDone(true);
                }
            };
            type();
        }, delay);

        return () => {
            clearTimeout(startDelay);
            clearTimeout(timeout);
        };
    }, [text, delay]);

    return (
        <span className="typed-text">
            {displayed}
            {!done && <span className="typing-cursor"></span>}
        </span>
    );
}

function Hero() {
    const { data } = useLanguage();
    const { personal, socialLinks, hero } = data;

    const scrollTo = (id) => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="hero" id="hero">
            <motion.div
                className="hero-content"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
            >
                <div className="hero-photo-wrapper">
                    <div className="hero-photo-border">
                        <img
                            src={personal.photo}
                            alt={personal.name}
                            className="hero-photo"
                        />
                    </div>
                </div>

                <motion.p
                    className="hero-prompt"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                >
                    <span className="prompt-symbol">❯</span>{' '}
                    <span className="prompt-path">~/portfolio</span>{' '}
                    <span className="prompt-cmd">whoami</span>
                </motion.p>

                <motion.h1
                    className="hero-title"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                >
                    <span className="hero-title-name">{personal.name}</span>
                </motion.h1>

                <motion.div
                    className="hero-typing-line"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7, duration: 0.4 }}
                >
                    <TypingText text={personal.title} delay={1000} />
                </motion.div>

                <motion.p
                    className="hero-role"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 0.5 }}
                >
                    {personal.subtitle}
                </motion.p>

                <motion.div
                    className="hero-buttons"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.8, duration: 0.5 }}
                >
                    <a
                        href={personal.cv}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary"
                        download
                    >
                        <FaFileDownload /> {hero.cvBtn}
                    </a>
                    <button
                        className="btn-secondary"
                        onClick={() => scrollTo('contact')}
                    >
                        {hero.contactBtn}
                    </button>
                </motion.div>

                <motion.div
                    className="hero-socials"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2.1, duration: 0.5 }}
                >
                    {socialLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hero-social-link"
                            aria-label={link.label}
                            title={link.label}
                        >
                            <link.icon />
                        </a>
                    ))}
                </motion.div>
            </motion.div>

            <div className="hero-scroll-indicator" onClick={() => scrollTo('about')}>
                <span>{hero.scroll}</span>
                <FaChevronDown className="scroll-arrow" />
            </div>
        </section>
    );
}

export default Hero;
