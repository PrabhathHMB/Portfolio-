import React from 'react';
import { motion } from 'framer-motion';
import { useTypewriter, Cursor } from 'react-simple-typewriter';
import { FiArrowRight, FiGithub, FiLinkedin, FiDownload, FiMail } from 'react-icons/fi';
import { FaReact, FaNodeJs, FaPhp } from 'react-icons/fa';
import { SiSpringboot, SiMysql, SiPostgresql, SiNextdotjs } from 'react-icons/si';
import '../styles/hero.css';

const Hero = () => {
    const [text] = useTypewriter({
        words: [
            'Associate Software Engineer',
            'Full-Stack Developer',
            'Software Engineer Intern @ Mobios',
            'React / Next.js & Node.js / PHP Developer',
            'Dual Degree Undergraduate (B.Sc. & BIT)'
        ],
        loop: true,
        typeSpeed: 60,
        deleteSpeed: 40,
        delaySpeed: 2000,
    });

    const stats = [
        { count: 'Mobios', label: 'Software Intern' },
        { count: 'Dual', label: 'Degrees (B.Sc. & BIT)' },
        { count: '4+', label: 'Industry & Client Projects' },
        { count: '15+', label: 'Tech Stack Skills' },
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
                            <span>Software Engineer Intern @ Mobios (Pvt) Ltd</span>
                        </div>

                        {/* Title & Typewriter */}
                        <h1 className="hero-heading">
                            Hi, I'm <span className="gradient-text">Bhanuka Prabhath</span>
                        </h1>

                        <div className="typewriter-container">
                            <span className="typewriter-text">{text}</span>
                            <Cursor cursorColor="var(--primary)" cursorStyle="|" />
                        </div>

                        {/* Bio */}
                        <p className="hero-description">
                            Associate Software Engineer &amp; Full-Stack Developer with hands-on experience in production software engineering at <strong>Mobios (Pvt) Ltd</strong>. Contributing to real-world healthcare platforms (<strong>Medica</strong>), e-commerce (<strong>MasterChef SL, BtoB.lk</strong>), and enterprise solution suites (<strong>LRH Hospital</strong>) using React, Next.js, Node.js, PHP, SQL Server, and MySQL. Dual-degree candidate (B.Sc. at UOK &amp; BIT at UCSC).
                        </p>

                        {/* Action Buttons */}
                        <div className="hero-cta-group">
                            <a href="#contact" className="btn btn-primary">
                                <span>Get In Touch</span>
                                <FiArrowRight />
                            </a>
                            <a href="#projects" className="btn btn-secondary">
                                <span>Explore Projects</span>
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

                        {/* Quick Stats Strip */}
                        <div className="hero-stats-strip">
                            {stats.map((stat, idx) => (
                                <div key={idx} className="stat-item">
                                    <span className="stat-number">{stat.count}</span>
                                    <span className="stat-label">{stat.label}</span>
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
        </section>
    );
};

export default Hero;
