import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useTypewriter, Cursor } from 'react-simple-typewriter';
import { FiArrowRight, FiGithub, FiLinkedin, FiDownload, FiMail } from 'react-icons/fi';
import CvModal from './CvModal';
import '../styles/hero.css';

const Hero = () => {
    const [isCvOpen, setIsCvOpen] = useState(false);

    const [text] = useTypewriter({
        words: [
            'Trainee Software Engineer | Full-Stack Developer',
            'Full-Stack Developer | Backend Microservices | API Development',
            'React, Next.js, Node.js & NestJS Engineer',
            'PostgreSQL, SQL Server & RabbitMQ Developer'
        ],
        loop: true,
        typeSpeed: 55,
        deleteSpeed: 35,
        delaySpeed: 2000,
    });

    const coreTechs = ['React', 'Next.js', 'NestJS', 'Node.js', 'PostgreSQL', 'Docker'];

    const highlights = [
        { count: '10 Months', label: 'Industry Experience' },
        { count: 'Full-Stack', label: 'Web Development' },
        { count: 'Backend', label: 'Microservices' },
        { count: 'REST API', label: 'Development' },
    ];

    return (
        <section id="hero" className="hero-section">
            <div className="section-container">
                <div className="hero-grid">
                    {/* Hero Left Content */}
                    <motion.div
                        className="hero-left"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                    >
                        {/* Status Badge */}
                        <div className="status-pill">
                            <span className="status-dot"></span>
                            <span>10 Months Industry Experience</span>
                        </div>

                        {/* Title & Typewriter */}
                        <h1 className="hero-heading">
                            Hi, I&apos;m <span className="gradient-text">Bhanuka Prabhath.</span>
                        </h1>

                        <div className="typewriter-container">
                            <span className="typewriter-text">{text}</span>
                            <Cursor cursorColor="var(--primary)" cursorStyle="|" />
                        </div>

                        {/* Bio */}
                        <p className="hero-description">
                            I am a passionate software engineer with <strong>10 months of industry experience</strong> at <strong>Mobios (Pvt) Ltd</strong>, working on full-stack applications, backend microservices, REST APIs, authentication systems, and database-driven applications. I enjoy developing scalable software solutions, solving real-world engineering problems, and building modern web applications.
                        </p>

                        {/* Core Stack Pills */}
                        <div className="hero-tech-pills" aria-label="Core Technologies">
                            {coreTechs.map((tech) => (
                                <span key={tech} className="hero-tech-pill">
                                    {tech}
                                </span>
                            ))}
                        </div>

                        {/* Action Buttons */}
                        <div className="hero-cta-group">
                            <a href="#projects" className="btn btn-primary">
                                <span>View My Projects</span>
                                <FiArrowRight />
                            </a>
                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={() => setIsCvOpen(true)}
                            >
                                <FiDownload />
                                <span>Download CV</span>
                            </button>
                            <a href="#contact" className="btn btn-outline">
                                <FiMail />
                                <span>Contact Me</span>
                            </a>
                            <a
                                href="https://github.com/PrabhathHMB"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hero-icon-link"
                                aria-label="GitHub Profile"
                                title="GitHub Profile"
                            >
                                <FiGithub size={20} />
                            </a>
                            <a
                                href="https://www.linkedin.com/in/bhanuka-prabhath"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hero-icon-link"
                                aria-label="LinkedIn Profile"
                                title="LinkedIn Profile"
                            >
                                <FiLinkedin size={20} />
                            </a>
                        </div>

                        {/* Quick Highlights Strip */}
                        <div className="hero-stats-strip">
                            {highlights.map((item, idx) => (
                                <div key={idx} className="stat-item">
                                    <span className="stat-number">{item.count}</span>
                                    <span className="stat-label">{item.label}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Hero Right Visual */}
                    <motion.div
                        className="hero-right"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <div className="hero-image-wrapper">
                            {/* Decorative Aura */}
                            <div className="image-aura"></div>
                            <div className="image-aura-cyan"></div>

                            {/* Main Avatar Container */}
                            <div className="avatar-frame glass-card">
                                <img
                                    src="/assets/profile_suit.png"
                                    alt="Bhanuka Prabhath"
                                    className="hero-avatar-img"
                                    loading="eager"
                                />
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
            <CvModal isOpen={isCvOpen} onClose={() => setIsCvOpen(false)} />
        </section>
    );
};

export default Hero;
