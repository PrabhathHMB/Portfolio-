import React from 'react';
import { FiGithub, FiLinkedin, FiMail, FiPhone, FiMapPin, FiArrowUp } from 'react-icons/fi';
import { FaMediumM, FaCode } from 'react-icons/fa';
import '../styles/footer.css';

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="site-footer">
            <div className="section-container">
                <div className="footer-main-grid">
                    {/* Brand Info */}
                    <div className="footer-brand-col">
                        <a href="#hero" className="footer-logo">
                            <span className="logo-badge">
                                <FaCode />
                            </span>
                            <span className="logo-text">
                                Bhanuka<span className="gradient-text">.dev</span>
                            </span>
                        </a>
                        <p className="footer-bio-text">
                            Final-year undergraduate pursuing B.Sc. (University of Kelaniya) &amp; BIT (UCSC). Passionate about crafting responsive full-stack applications with clean code and modern aesthetics.
                        </p>
                        <div className="footer-social-icons">
                            <a
                                href="https://www.linkedin.com/in/bhanuka-prabhath"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                                className="footer-social-icon"
                            >
                                <FiLinkedin />
                            </a>
                            <a
                                href="https://github.com/PrabhathHMB"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub"
                                className="footer-social-icon"
                            >
                                <FiGithub />
                            </a>
                            <a
                                href="https://medium.com/@bhanukaprabhath801"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Medium"
                                className="footer-social-icon"
                            >
                                <FaMediumM />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-links-col">
                        <h4 className="footer-col-title">Navigation</h4>
                        <ul className="footer-nav-list">
                            <li><a href="#hero">Home</a></li>
                            <li><a href="#intro">Services &amp; Domains</a></li>
                            <li><a href="#about">About &amp; Education</a></li>
                            <li><a href="#projects">Featured Projects</a></li>
                            <li><a href="#blog">Insights &amp; Blog</a></li>
                            <li><a href="#contact">Contact Me</a></li>
                        </ul>
                    </div>

                    {/* Expertise */}
                    <div className="footer-links-col">
                        <h4 className="footer-col-title">Key Expertise</h4>
                        <ul className="footer-nav-list">
                            <li><span>Full-Stack Web Dev</span></li>
                            <li><span>React &amp; Spring Boot</span></li>
                            <li><span>PHP &amp; MySQL Systems</span></li>
                            <li><span>.NET Desktop Software</span></li>
                            <li><span>RESTful API Design</span></li>
                            <li><span>Database Architecture</span></li>
                        </ul>
                    </div>

                    {/* Contact Quick info */}
                    <div className="footer-contact-col">
                        <h4 className="footer-col-title">Direct Contact</h4>
                        <ul className="footer-contact-list">
                            <li>
                                <FiMail className="contact-list-icon" />
                                <a href="mailto:bhanukaprabhath28@gmail.com">
                                    bhanukaprabhath28@gmail.com
                                </a>
                            </li>
                            <li>
                                <FiPhone className="contact-list-icon" />
                                <a href="tel:0764982653">
                                    +94 76 498 2653
                                </a>
                            </li>
                            <li>
                                <FiMapPin className="contact-list-icon" />
                                <span>No 94, Alakolagala, Boragas</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="footer-bottom-bar">
                    <p className="copyright-text">
                        &copy; {new Date().getFullYear()} Bhanuka Prabhath. All rights reserved. Crafted with React &amp; Modern CSS.
                    </p>
                    <button
                        type="button"
                        onClick={scrollToTop}
                        className="scroll-to-top-text-btn"
                        aria-label="Back to top"
                    >
                        <span>Back to top</span>
                        <FiArrowUp />
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
