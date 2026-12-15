import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiPrinter, FiMail, FiPhone, FiGithub, FiLinkedin, FiGlobe } from 'react-icons/fi';

const CvModal = ({ isOpen, onClose }) => {
    const handlePrint = () => {
        window.print();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="modal-backdrop cv-modal-backdrop" onClick={onClose}>
                    <motion.div
                        className="cv-modal glass-card"
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ duration: 0.25 }}
                        onClick={(e) => e.stopPropagation()}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="cv-modal-title"
                    >
                        <div className="cv-modal-toolbar no-print">
                            <span id="cv-modal-title" className="cv-toolbar-title">
                                Curriculum Vitae — Bhanuka Prabhath
                            </span>
                            <div className="cv-toolbar-actions">
                                <button
                                    type="button"
                                    className="btn btn-primary cv-print-btn"
                                    onClick={handlePrint}
                                >
                                    <FiPrinter />
                                    <span>Print / Save as PDF</span>
                                </button>
                                <button
                                    type="button"
                                    className="modal-close-btn cv-close-btn"
                                    onClick={onClose}
                                    aria-label="Close CV preview"
                                >
                                    <FiX size={20} />
                                </button>
                            </div>
                        </div>

                        <div className="cv-document">
                            {/* Header */}
                            <header className="cv-doc-header">
                                <h1>Bhanuka Prabhath</h1>
                                <p className="cv-doc-role">Trainee Software Engineer | Full-Stack Developer</p>
                                <div className="cv-doc-contacts">
                                    <span><FiPhone /> 076 498 2653</span>
                                    <span><FiMail /> bhanukaprabhath28@gmail.com</span>
                                    <span><FiGithub /> github.com/PrabhathHMB</span>
                                    <span><FiLinkedin /> linkedin.com/in/bhanuka-prabhath</span>
                                    <span><FiGlobe /> bhanuka-prabhath.netlify.app</span>
                                </div>
                            </header>

                            {/* Summary */}
                            <section className="cv-doc-section">
                                <h2>Professional Summary</h2>
                                <p>
                                    Trainee Software Engineer and Full-Stack Developer with hands-on industry experience at Mobios (Pvt) Ltd in developing web applications and backend microservices. Experienced with React, Next.js, Node.js, NestJS, PHP, PostgreSQL, Microsoft SQL Server, RabbitMQ, JWT/JWKS authentication, MinIO object storage, automated Jest testing, and Docker-based development environments.
                                </p>
                            </section>

                            {/* Experience */}
                            <section className="cv-doc-section">
                                <h2>Professional Experience</h2>
                                <div className="cv-entry">
                                    <div className="cv-entry-head">
                                        <strong>Trainee Software Engineer — Mobios (Pvt) Ltd</strong>
                                        <span>Sri Lanka | September 2026 – Present</span>
                                    </div>
                                    <ul>
                                        <li>Developing and maintaining backend microservices using NestJS, building RESTful APIs, and implementing backend business logic.</li>
                                        <li>Working with PostgreSQL and relational database design, JWT authentication/authorization, and JWKS-based token validation.</li>
                                        <li>Implementing user management, profile management, and account lifecycle workflows (deactivation and reactivation) with RabbitMQ asynchronous messaging.</li>
                                        <li>Integrating MinIO object storage for profile-picture management, including image validation and image-processing workflows.</li>
                                        <li>Using Docker, Docker Compose, Docker Desktop, and WSL2 for multi-container development environments, container networking, and persistent volumes.</li>
                                        <li>Writing automated tests with Jest, testing REST APIs with Postman, using Git/GitHub, and debugging existing applications.</li>
                                    </ul>
                                </div>
                                <div className="cv-entry">
                                    <div className="cv-entry-head">
                                        <strong>Software Engineer Intern — Mobios (Pvt) Ltd</strong>
                                        <span>Sri Lanka | 10 March 2026 – 10 September 2026</span>
                                    </div>
                                    <ul>
                                        <li>Full-stack web application development using React, Next.js, Node.js, and PHP.</li>
                                        <li>REST API integration and implementation, UI improvements, bug fixing, and application maintenance.</li>
                                        <li>Database operations using Microsoft SQL Server, MySQL, and MongoDB, including SQL query and stored procedure modifications.</li>
                                        <li>Working with existing production application codebases.</li>
                                    </ul>
                                </div>
                                <div className="cv-entry">
                                    <div className="cv-entry-head">
                                        <strong>Accounting, Finance &amp; System Operations — Ambewela Food Product (Pvt) Ltd</strong>
                                        <span>2022 – 2023</span>
                                    </div>
                                    <p className="cv-entry-note">
                                        Maintained data accuracy and integrity, supported system operations, prepared management/operational reports using Advanced Excel, and collaborated with factory and management teams.
                                    </p>
                                </div>
                            </section>

                            {/* Featured Projects */}
                            <section className="cv-doc-section">
                                <h2>Key Projects</h2>
                                <div className="cv-entry">
                                    <div className="cv-entry-head">
                                        <strong>User Management &amp; Authentication Microservices</strong>
                                        <span>Backend Microservices</span>
                                    </div>
                                    <p>
                                        Scalable backend microservices built with NestJS, PostgreSQL, RabbitMQ, JWT, JWKS, Docker, Jest, and OpenAPI for user search, profile management, account lifecycle workflows, secure authentication, inter-service communication, and MinIO object storage integration.
                                    </p>
                                </div>
                                <div className="cv-entry">
                                    <div className="cv-entry-head">
                                        <strong>Healthcare Management Platform</strong>
                                        <span>Full-Stack Development</span>
                                    </div>
                                    <p>
                                        Contributed to frontend and backend development, REST API integrations, Microsoft SQL Server database operations and stored procedures, application maintenance, debugging, and healthcare workflow enhancements using React, Node.js, JWT, and Postman.
                                    </p>
                                </div>
                                <div className="cv-entry">
                                    <div className="cv-entry-head">
                                        <strong>Business &amp; E-Commerce Web Applications</strong>
                                        <span>Full-Stack Web Development</span>
                                    </div>
                                    <p>
                                        Contributed to full-stack application development, responsive user interfaces, API integration, database integration, feature enhancements, debugging, and maintenance using React, Next.js, and Node.js.
                                    </p>
                                </div>
                                <div className="cv-entry">
                                    <div className="cv-entry-head">
                                        <strong>Learning Management System (LMS)</strong>
                                        <span>In Progress (Personal Project)</span>
                                    </div>
                                    <p>
                                        Full-stack LMS with separate Next.js/TypeScript frontend and Node.js/Express.js/Prisma/MySQL 8 backend featuring role-based access (Admin, Teacher, Student) and structured course management.
                                    </p>
                                </div>
                            </section>

                            {/* Technical Skills */}
                            <section className="cv-doc-section">
                                <h2>Technical Skills</h2>
                                <div className="cv-skills-grid">
                                    <div><strong>Frontend:</strong> HTML5, CSS3, JavaScript, React.js, Next.js, Bootstrap</div>
                                    <div><strong>Backend:</strong> Node.js, NestJS, Express.js, PHP, Spring Boot, .NET</div>
                                    <div><strong>Programming Languages:</strong> JavaScript, PHP, Java, Python, C#, SQL</div>
                                    <div><strong>Databases &amp; Storage:</strong> PostgreSQL, Microsoft SQL Server, MySQL, MongoDB, Oracle Database, Supabase, MinIO</div>
                                    <div><strong>Authentication &amp; APIs:</strong> REST APIs, JWT, JWKS, Authentication &amp; Authorization, OpenAPI</div>
                                    <div><strong>Messaging &amp; Testing:</strong> RabbitMQ, Jest, Postman</div>
                                    <div><strong>DevOps &amp; Development Tools:</strong> Docker, Docker Compose, Docker Desktop, WSL2, Git, GitHub, VS Code, Visual Studio, DBeaver</div>
                                </div>
                            </section>

                            {/* Education & Certifications */}
                            <section className="cv-doc-section">
                                <h2>Education &amp; Certifications</h2>
                                <div className="cv-entry">
                                    <div className="cv-entry-head">
                                        <strong>Bachelor of Science – Physical Science — University of Kelaniya</strong>
                                        <span>2023 – 2026 (GPA: 3.32)</span>
                                    </div>
                                </div>
                                <div className="cv-entry">
                                    <div className="cv-entry-head">
                                        <strong>Bachelor of Information Technology (BIT) — University of Colombo School of Computing (UCSC)</strong>
                                        <span>2024 – 2027 (GPA: 3.00)</span>
                                    </div>
                                </div>
                                <p className="cv-certs-line">
                                    <strong>Certifications:</strong> Certificate in Advanced Excel – University of Kelaniya (2025) | Certificate in Web Design – University of Kelaniya (2024)
                                </p>
                            </section>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default CvModal;
