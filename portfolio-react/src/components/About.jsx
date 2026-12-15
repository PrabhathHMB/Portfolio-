import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FaJava, FaPython, FaHtml5, FaCss3Alt, FaReact, FaJs, FaPhp,
    FaBootstrap, FaFigma, FaGitAlt, FaGithub, FaDocker, FaGraduationCap,
    FaAward, FaCode, FaBriefcase, FaDatabase, FaServer, FaKey, FaTools
} from 'react-icons/fa';
import {
    SiOracle, SiMysql, SiSpringboot, SiMongodb,
    SiDotnet, SiPostman, SiPostgresql, SiNextdotjs, SiExpress,
    SiNodedotjs, SiSupabase, SiNestjs, SiRabbitmq, SiJest
} from 'react-icons/si';
import { TbBrandCSharp } from 'react-icons/tb';
import { FiCalendar, FiCheckCircle, FiLayers, FiShield, FiTrendingUp, FiTerminal } from 'react-icons/fi';
import '../styles/about.css';

const About = () => {
    const [activeTab, setActiveTab] = useState('experience');
    const [skillCategory, setSkillCategory] = useState('all');

    const skillCategories = [
        { id: 'all', label: 'All Technologies' },
        { id: 'frontend', label: 'Frontend' },
        { id: 'backend', label: 'Backend' },
        { id: 'languages', label: 'Programming Languages' },
        { id: 'database', label: 'Databases & Storage' },
        { id: 'auth', label: 'Authentication & APIs' },
        { id: 'messaging-testing', label: 'Messaging & Testing' },
        { id: 'devops-tools', label: 'DevOps & Development Tools' },
    ];

    const skillsList = [
        // Frontend
        { name: 'HTML5', category: 'frontend', group: 'Frontend', icon: <FaHtml5 /> },
        { name: 'CSS3', category: 'frontend', group: 'Frontend', icon: <FaCss3Alt /> },
        { name: 'JavaScript', category: 'frontend', group: 'Frontend', icon: <FaJs /> },
        { name: 'React.js', category: 'frontend', group: 'Frontend', icon: <FaReact /> },
        { name: 'Next.js', category: 'frontend', group: 'Frontend', icon: <SiNextdotjs /> },
        { name: 'Bootstrap', category: 'frontend', group: 'Frontend', icon: <FaBootstrap /> },

        // Backend
        { name: 'Node.js', category: 'backend', group: 'Backend', icon: <SiNodedotjs /> },
        { name: 'NestJS', category: 'backend', group: 'Backend', icon: <SiNestjs /> },
        { name: 'Express.js', category: 'backend', group: 'Backend', icon: <SiExpress /> },
        { name: 'PHP', category: 'backend', group: 'Backend', icon: <FaPhp /> },
        { name: 'Spring Boot', category: 'backend', group: 'Backend', icon: <SiSpringboot /> },
        { name: '.NET', category: 'backend', group: 'Backend', icon: <SiDotnet /> },

        // Programming Languages
        { name: 'JavaScript', category: 'languages', group: 'Programming Languages', icon: <FaJs /> },
        { name: 'PHP', category: 'languages', group: 'Programming Languages', icon: <FaPhp /> },
        { name: 'Java', category: 'languages', group: 'Programming Languages', icon: <FaJava /> },
        { name: 'Python', category: 'languages', group: 'Programming Languages', icon: <FaPython /> },
        { name: 'C#', category: 'languages', group: 'Programming Languages', icon: <TbBrandCSharp /> },
        { name: 'SQL', category: 'languages', group: 'Programming Languages', icon: <FaDatabase /> },

        // Databases & Storage
        { name: 'PostgreSQL', category: 'database', group: 'Databases & Storage', icon: <SiPostgresql /> },
        { name: 'Microsoft SQL Server', category: 'database', group: 'Databases & Storage', icon: <FaDatabase /> },
        { name: 'MySQL', category: 'database', group: 'Databases & Storage', icon: <SiMysql /> },
        { name: 'MongoDB', category: 'database', group: 'Databases & Storage', icon: <SiMongodb /> },
        { name: 'Oracle Database', category: 'database', group: 'Databases & Storage', icon: <SiOracle /> },
        { name: 'Supabase', category: 'database', group: 'Databases & Storage', icon: <SiSupabase /> },
        { name: 'MinIO', category: 'database', group: 'Databases & Storage', icon: <FaServer /> },

        // Authentication & APIs
        { name: 'REST APIs', category: 'auth', group: 'Authentication & APIs', icon: <FiLayers /> },
        { name: 'JWT', category: 'auth', group: 'Authentication & APIs', icon: <FaKey /> },
        { name: 'JWKS', category: 'auth', group: 'Authentication & APIs', icon: <FiShield /> },
        { name: 'Authentication & Authorization', category: 'auth', group: 'Authentication & APIs', icon: <FiShield /> },
        { name: 'OpenAPI', category: 'auth', group: 'Authentication & APIs', icon: <FaCode /> },

        // Messaging & Testing
        { name: 'RabbitMQ', category: 'messaging-testing', group: 'Messaging & Testing', icon: <SiRabbitmq /> },
        { name: 'Jest', category: 'messaging-testing', group: 'Messaging & Testing', icon: <SiJest /> },
        { name: 'Postman', category: 'messaging-testing', group: 'Messaging & Testing', icon: <SiPostman /> },

        // DevOps & Development Tools
        { name: 'Docker', category: 'devops-tools', group: 'DevOps & Development Tools', icon: <FaDocker /> },
        { name: 'Docker Compose', category: 'devops-tools', group: 'DevOps & Development Tools', icon: <FaDocker /> },
        { name: 'Docker Desktop', category: 'devops-tools', group: 'DevOps & Development Tools', icon: <FaDocker /> },
        { name: 'WSL2', category: 'devops-tools', group: 'DevOps & Development Tools', icon: <FiTerminal /> },
        { name: 'Git', category: 'devops-tools', group: 'DevOps & Development Tools', icon: <FaGitAlt /> },
        { name: 'GitHub', category: 'devops-tools', group: 'DevOps & Development Tools', icon: <FaGithub /> },
        { name: 'VS Code', category: 'devops-tools', group: 'DevOps & Development Tools', icon: <FaCode /> },
        { name: 'Visual Studio', category: 'devops-tools', group: 'DevOps & Development Tools', icon: <FaCode /> },
        { name: 'DBeaver', category: 'devops-tools', group: 'DevOps & Development Tools', icon: <FaDatabase /> },
    ];

    const filteredSkills = skillCategory === 'all'
        ? skillsList
        : skillsList.filter(s => s.category === skillCategory);

    const workExperience = [
        {
            role: 'Trainee Software Engineer',
            company: 'Mobios (Pvt) Ltd',
            location: 'Sri Lanka',
            period: 'September 2026 – Present',
            status: 'Current Role',
            progressionNote: 'Promoted from Software Engineer Intern',
            isPrimary: true,
            isProgression: true,
            highlights: [
                'Developing and maintaining backend microservices using NestJS.',
                'Building RESTful APIs and implementing backend business logic.',
                'Working with PostgreSQL and relational database design.',
                'Implementing JWT-based authentication and authorization.',
                'Working with JWKS-based token validation and security mechanisms.',
                'Implementing user management and profile management functionalities.',
                'Developing account lifecycle workflows, including deactivation and reactivation.',
                'Working with RabbitMQ for asynchronous communication between microservices.',
                'Integrating MinIO object storage for profile-picture management.',
                'Implementing image validation and image-processing workflows.',
                'Using Docker and Docker Compose for containerized development environments.',
                'Working with Docker images, containers, volumes, networking, and multi-container applications.',
                'Using Docker Desktop and WSL2.',
                'Writing automated tests using Jest.',
                'Testing REST APIs using Postman.',
                'Working with Git and GitHub for version control.',
                'Debugging, troubleshooting, and maintaining existing applications.'
            ]
        },
        {
            role: 'Software Engineer Intern',
            company: 'Mobios (Pvt) Ltd',
            location: 'Sri Lanka',
            period: '10 March 2026 – 10 September 2026',
            status: '6 Months Internship',
            isPrimary: true,
            isProgression: true,
            highlights: [
                'Full-stack web application development.',
                'Frontend development using React and Next.js.',
                'Backend development using Node.js and PHP.',
                'REST API integration and implementation.',
                'Database operations using Microsoft SQL Server, MySQL, and MongoDB.',
                'SQL query and stored procedure modifications.',
                'UI improvements, bug fixing, and application maintenance.',
                'Working with existing production application codebases.'
            ]
        },
        {
            role: 'Accounting, Finance & System Operations',
            company: 'Ambewela Food Product (Pvt) Ltd',
            location: 'Sri Lanka',
            period: '2022 – 2023',
            status: 'Additional Experience',
            isPrimary: false,
            isProgression: false,
            highlights: [
                'Maintained data accuracy and integrity.',
                'Supported system operations.',
                'Prepared management and operational reports using Advanced Excel.',
                'Collaborated with factory and management teams to resolve operational and data-related issues.'
            ]
        }
    ];

    const educationList = [
        {
            institution: 'University of Kelaniya',
            faculty: 'Faculty of Science',
            degree: 'Bachelor of Science – Physical Science',
            subjects: 'Computer Science, Chemistry, Pure Mathematics',
            period: '2023 – 2026',
            gpa: 'GPA: 3.32',
            status: 'Undergraduate',
            highlight: 'Strong foundation in computer science, algorithms, and mathematical analysis.'
        },
        {
            institution: 'University of Colombo School of Computing (UCSC)',
            faculty: 'External Degree Center',
            degree: 'Bachelor of Information Technology',
            subjects: 'Software Engineering, Web Architecture, Database Systems',
            period: '2024 – 2027',
            gpa: 'GPA: 3.00',
            status: 'Undergraduate',
            highlight: 'Focused training in software engineering, web technologies, and database management.'
        }
    ];

    const certList = [
        {
            title: 'Certificate in Advanced Excel',
            issuer: 'University of Kelaniya',
            year: '2025',
            skills: ['Advanced Data Analysis', 'Financial & Operational Reporting', 'Formulas & Automation']
        },
        {
            title: 'Certificate in Web Design',
            issuer: 'University of Kelaniya',
            year: '2024',
            skills: ['HTML5 & CSS3', 'Responsive UI Layouts', 'Web Development']
        }
    ];

    return (
        <section id="about" className="about-section">
            <div className="section-container">
                {/* Section Header */}
                <div className="section-header">
                    <span className="section-tag">Background &amp; Expertise</span>
                    <h2 className="section-title">
                        About <span className="gradient-text">Me</span>
                    </h2>
                    <p className="section-subtitle">
                        I am a Trainee Software Engineer and Full-Stack Developer with hands-on industry experience in developing web applications and backend microservices. I enjoy building scalable backend systems, developing responsive user interfaces, designing REST APIs, and working with modern technologies.
                    </p>
                </div>

                {/* About Summary Narrative */}
                <div className="about-narrative-card glass-card">
                    <p>
                        My experience includes React, Next.js, Node.js, NestJS, PHP, PostgreSQL, Microsoft SQL Server, RabbitMQ, JWT authentication, and Docker-based development environments.
                    </p>
                    <p>
                        I continuously improve my technical knowledge through real-world development experience and personal projects, with a strong interest in backend engineering, microservices architecture, and software development.
                    </p>
                </div>

                {/* Main Bio Card */}
                <div className="about-bio-card glass-card">
                    <div className="bio-highlight-item">
                        <span className="bio-emoji">💼</span>
                        <div>
                            <h4>Mobios (Pvt) Ltd</h4>
                            <p>Trainee Software Engineer (Sept 2026 – Present) • Intern (Mar – Sept 2026)</p>
                        </div>
                    </div>
                    <div className="bio-highlight-item">
                        <span className="bio-emoji">🎓</span>
                        <div>
                            <h4>Dual Degrees</h4>
                            <p>B.Sc. (UOK, GPA 3.32) &amp; BIT (UCSC, GPA 3.00)</p>
                        </div>
                    </div>
                    <div className="bio-highlight-item">
                        <span className="bio-emoji">⚡</span>
                        <div>
                            <h4>Core Focus</h4>
                            <p>Backend Development, Scalable Architectures &amp; Full-Stack Engineering</p>
                        </div>
                    </div>
                </div>

                {/* Tab Navigation */}
                <div className="about-tabs-nav">
                    {[
                        { id: 'experience', label: 'Professional Experience', icon: <FaBriefcase /> },
                        { id: 'skills', label: 'Technical Skills', icon: <FaCode /> },
                        { id: 'education', label: 'Education', icon: <FaGraduationCap /> },
                        { id: 'certifications', label: 'Certifications', icon: <FaAward /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            className={`about-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                            onClick={() => setActiveTab(tab.id)}
                        >
                            {tab.icon}
                            <span>{tab.label}</span>
                        </button>
                    ))}
                </div>

                {/* Tab Contents */}
                <AnimatePresence mode="wait">
                    {activeTab === 'experience' && (
                        <motion.div
                            key="experience"
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -15 }}
                            transition={{ duration: 0.3 }}
                            className="tab-panel"
                        >
                            <div className="education-timeline experience-timeline">
                                {workExperience.map((exp, idx) => (
                                    <div
                                        key={idx}
                                        className={`education-card glass-card ${!exp.isPrimary ? 'additional-exp-card' : ''} ${exp.isProgression ? 'progression-card' : ''}`}
                                    >
                                        {exp.progressionNote && (
                                            <div className="progression-banner">
                                                <FiTrendingUp size={14} />
                                                <span>{exp.progressionNote}</span>
                                            </div>
                                        )}
                                        <div className="education-card-header">
                                            <div>
                                                <h3 className="education-degree-title">{exp.role}</h3>
                                                <h4 className="education-inst">
                                                    {exp.company} • <span style={{ color: 'var(--text-subtle)', fontSize: '0.92rem' }}>{exp.location}</span>
                                                </h4>
                                            </div>
                                            <div className="education-meta">
                                                <span className="period-pill">
                                                    <FiCalendar /> {exp.period}
                                                </span>
                                                <span className={`status-pill-small ${!exp.isPrimary ? 'secondary-pill' : ''}`}>
                                                    {exp.status}
                                                </span>
                                            </div>
                                        </div>
                                        <ul className="work-highlights-list">
                                            {exp.highlights.map((item, hIdx) => (
                                                <li key={hIdx}>{item}</li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'skills' && (
                        <motion.div
                            key="skills"
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -15 }}
                            transition={{ duration: 0.3 }}
                            className="tab-panel"
                        >
                            {/* Category Filter Pills */}
                            <div className="skill-category-filters">
                                {skillCategories.map(cat => (
                                    <button
                                        key={cat.id}
                                        type="button"
                                        className={`category-pill ${skillCategory === cat.id ? 'active' : ''}`}
                                        onClick={() => setSkillCategory(cat.id)}
                                    >
                                        {cat.label}
                                    </button>
                                ))}
                            </div>

                            {/* Skills Grid */}
                            <div className="skills-interactive-grid">
                                {filteredSkills.map((skill) => (
                                    <motion.div
                                        key={`${skill.category}-${skill.name}`}
                                        className="skill-item-card glass-card"
                                        whileHover={{ y: -4, scale: 1.02 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <div className="skill-icon-box">
                                            {skill.icon}
                                        </div>
                                        <div className="skill-info">
                                            <span className="skill-name">{skill.name}</span>
                                            <span className="skill-badge">{skill.group}</span>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'education' && (
                        <motion.div
                            key="education"
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -15 }}
                            transition={{ duration: 0.3 }}
                            className="tab-panel"
                        >
                            <div className="education-timeline">
                                {educationList.map((edu, idx) => (
                                    <div key={idx} className="education-card glass-card">
                                        <div className="education-card-header">
                                            <div>
                                                <h3 className="education-degree-title">{edu.degree}</h3>
                                                <h4 className="education-inst">{edu.institution}</h4>
                                                <p className="education-faculty">{edu.faculty}</p>
                                            </div>
                                            <div className="education-meta">
                                                <span className="period-pill">
                                                    <FiCalendar /> {edu.period}
                                                </span>
                                                <span className="status-pill-small">{edu.gpa}</span>
                                            </div>
                                        </div>
                                        <p className="education-subjects">
                                            <strong>Focus Areas:</strong> {edu.subjects}
                                        </p>
                                        <p className="education-highlight">
                                            <FiCheckCircle className="check-icon" /> {edu.highlight}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'certifications' && (
                        <motion.div
                            key="certifications"
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -15 }}
                            transition={{ duration: 0.3 }}
                            className="tab-panel"
                        >
                            <div className="certs-grid">
                                {certList.map((cert, idx) => (
                                    <div key={idx} className="cert-card glass-card">
                                        <div className="cert-badge-icon">
                                            <FaAward />
                                        </div>
                                        <div className="cert-body">
                                            <h3 className="cert-title">{cert.title}</h3>
                                            <p className="cert-issuer">{cert.issuer} • <span className="cert-year">{cert.year}</span></p>
                                            <div className="cert-skills">
                                                {cert.skills.map((s, sIdx) => (
                                                    <span key={sIdx} className="skill-pill">{s}</span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
};

export default About;
