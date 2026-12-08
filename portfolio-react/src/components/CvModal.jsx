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
                                <p className="cv-doc-role">Trainee Software Engineer | Full-Stack Developer | Backend Microservices</p>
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
                                    Trainee Software Engineer with 10 months of industry experience at Mobios (Pvt) Ltd, specializing in full-stack web development, backend microservices, REST API development, authentication, and database management. Experienced in building and maintaining production applications using React, Next.js, Node.js, NestJS, PHP, PostgreSQL, Microsoft SQL Server, MySQL, and MongoDB, with hands-on experience in JWT/JWKS authentication, RabbitMQ, Docker, MinIO, and automated testing.
                                </p>
                            </section>

                            {/* Experience */}
                            <section className="cv-doc-section">
                                <h2>Professional Experience</h2>
                                <div className="cv-entry">
                                    <div className="cv-entry-head">
                                        <strong>Trainee Software Engineer — Mobios (Pvt) Ltd</strong>
                                        <span>Sri Lanka | 2026 – Present (10 Months)</span>
                                    </div>
                                    <ul>
                                        <li>Full-stack web application development and maintenance using React, Next.js, Node.js, NestJS, and PHP.</li>
                                        <li>RESTful API development, integration, JWT authentication/authorization, and JWKS-based token verification.</li>
                                        <li>Backend microservice development with RabbitMQ-based asynchronous communication and MinIO object storage (secure profile-picture upload).</li>
                                        <li>PostgreSQL database management, Microsoft SQL Server stored procedure modifications, and MySQL/MongoDB database operations.</li>
                                        <li>API testing using Postman, automated testing using Jest, Docker-based development environments, and Git/GitHub version control.</li>
                                        <li>Debugging, troubleshooting production applications, and implementing feature enhancements while maintaining existing functionality.</li>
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
                                        <strong>Common Module User &amp; Auth Services</strong>
                                        <span>Professional Development Project</span>
                                    </div>
                                    <p>
                                        Microservice-based user management and authentication system built with NestJS, TypeScript, PostgreSQL, RabbitMQ, JWT, JWKS, Docker, Jest, and OpenAPI. Includes user search (pagination, filtering, sorting, field selection), JWKS verification, token denylist, account lifecycle workflows via RabbitMQ, social OAuth profile completion (Google, Apple, Facebook), MinIO profile picture upload, and automated tests.
                                    </p>
                                </div>
                                <div className="cv-entry">
                                    <div className="cv-entry-head">
                                        <strong>Learning Management System (LMS)</strong>
                                        <span>In Progress (Personal Project)</span>
                                    </div>
                                    <p>
                                        Full-stack LMS with separate Next.js/TypeScript frontend (lms-frontend) and Node.js/Express.js/Prisma/MySQL 8 backend (lms-backend) featuring role-based access (Admin, Teacher, Student) and Grade 6–11 Mathematics &amp; A/L SFT learning categories.
                                    </p>
                                </div>
                                <div className="cv-entry">
                                    <div className="cv-entry-head">
                                        <strong>Medica Healthcare Platform | BtoB.lk | MasterChef Sri Lanka Official Website</strong>
                                        <span>Mobios (Pvt) Ltd</span>
                                    </div>
                                    <p>
                                        Contributed to healthcare management workflows (appointments, consultations, prescriptions, investigations, billing, patients) with React, Node.js, MS SQL Server &amp; Stored Procedures, as well as full-stack feature development, UI improvements, API integration, and maintenance.
                                    </p>
                                </div>
                            </section>

                            {/* Technical Skills */}
                            <section className="cv-doc-section">
                                <h2>Technical Skills</h2>
                                <div className="cv-skills-grid">
                                    <div><strong>Languages:</strong> JavaScript, TypeScript, PHP, Java, Python, C#, SQL</div>
                                    <div><strong>Frontend:</strong> React, Next.js, HTML5, CSS3, Bootstrap</div>
                                    <div><strong>Backend:</strong> Node.js, NestJS, Express.js, PHP, Spring Boot, .NET</div>
                                    <div><strong>Databases &amp; Storage:</strong> PostgreSQL, Microsoft SQL Server, MySQL, MongoDB, Oracle Database, Supabase, MinIO</div>
                                    <div><strong>Architecture:</strong> REST APIs, Microservices, RabbitMQ, JWT, JWKS, OpenAPI</div>
                                    <div><strong>Testing &amp; Tools:</strong> Postman, Jest, Git, GitHub, Docker, Visual Studio, VS Code, Figma, DBeaver, XAMPP</div>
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
