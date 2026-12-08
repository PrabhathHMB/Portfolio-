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
import { FiCalendar, FiCheckCircle, FiLayers, FiShield } from 'react-icons/fi';
import '../styles/about.css';

const About = () => {
    const [activeTab, setActiveTab] = useState('experience');
    const [skillCategory, setSkillCategory] = useState('all');

    const skillCategories = [
        { id: 'all', label: 'All Technologies' },
        { id: 'languages', label: 'Programming Languages' },
        { id: 'frontend', label: 'Frontend Development' },
        { id: 'backend', label: 'Backend Development' },
        { id: 'database', label: 'Databases & Storage' },
        { id: 'architecture', label: 'Backend Architecture' },
        { id: 'testing', label: 'Testing' },
        { id: 'tools', label: 'Development Tools' },
    ];

    const skillsList = [
        // Programming Languages
        { name: 'JavaScript', category: 'languages', group: 'Programming Languages', icon: <FaJs /> },
        { name: 'PHP', category: 'languages', group: 'Programming Languages', icon: <FaPhp /> },
        { name: 'Java', category: 'languages', group: 'Programming Languages', icon: <FaJava /> },
        { name: 'Python', category: 'languages', group: 'Programming Languages', icon: <FaPython /> },
        { name: 'C#', category: 'languages', group: 'Programming Languages', icon: <TbBrandCSharp /> },
        { name: 'SQL', category: 'languages', group: 'Programming Languages', icon: <FaDatabase /> },

        // Frontend Development
        { name: 'React', category: 'frontend', group: 'Frontend Development', icon: <FaReact /> },
        { name: 'Next.js', category: 'frontend', group: 'Frontend Development', icon: <SiNextdotjs /> },
        { name: 'HTML5', category: 'frontend', group: 'Frontend Development', icon: <FaHtml5 /> },
        { name: 'CSS3', category: 'frontend', group: 'Frontend Development', icon: <FaCss3Alt /> },
        { name: 'Bootstrap', category: 'frontend', group: 'Frontend Development', icon: <FaBootstrap /> },

        // Backend Development
        { name: 'Node.js', category: 'backend', group: 'Backend Development', icon: <SiNodedotjs /> },
        { name: 'NestJS', category: 'backend', group: 'Backend Development', icon: <SiNestjs /> },
        { name: 'Express.js', category: 'backend', group: 'Backend Development', icon: <SiExpress /> },
        { name: 'PHP (Backend)', category: 'backend', group: 'Backend Development', icon: <FaPhp /> },
        { name: 'Spring Boot', category: 'backend', group: 'Backend Development', icon: <SiSpringboot /> },
        { name: '.NET', category: 'backend', group: 'Backend Development', icon: <SiDotnet /> },

        // Databases & Storage
        { name: 'PostgreSQL', category: 'database', group: 'Databases & Storage', icon: <SiPostgresql /> },
        { name: 'Microsoft SQL Server', category: 'database', group: 'Databases & Storage', icon: <FaDatabase /> },
        { name: 'MySQL', category: 'database', group: 'Databases & Storage', icon: <SiMysql /> },
        { name: 'MongoDB', category: 'database', group: 'Databases & Storage', icon: <SiMongodb /> },
        { name: 'Oracle Database', category: 'database', group: 'Databases & Storage', icon: <SiOracle /> },
        { name: 'Supabase', category: 'database', group: 'Databases & Storage', icon: <SiSupabase /> },
        { name: 'MinIO', category: 'database', group: 'Databases & Storage', icon: <FaServer /> },

        // Backend Architecture
        { name: 'REST APIs', category: 'architecture', group: 'Backend Architecture', icon: <FiLayers /> },
        { name: 'Microservices', category: 'architecture', group: 'Backend Architecture', icon: <FaServer /> },
        { name: 'RabbitMQ', category: 'architecture', group: 'Backend Architecture', icon: <SiRabbitmq /> },
        { name: 'JWT', category: 'architecture', group: 'Backend Architecture', icon: <FaKey /> },
        { name: 'JWKS', category: 'architecture', group: 'Backend Architecture', icon: <FiShield /> },
        { name: 'OpenAPI', category: 'architecture', group: 'Backend Architecture', icon: <FaCode /> },

        // Testing
        { name: 'Postman', category: 'testing', group: 'Testing', icon: <SiPostman /> },
        { name: 'Jest', category: 'testing', group: 'Testing', icon: <SiJest /> },

        // Development Tools
        { name: 'Git', category: 'tools', group: 'Development Tools', icon: <FaGitAlt /> },
        { name: 'GitHub', category: 'tools', group: 'Development Tools', icon: <FaGithub /> },
        { name: 'Docker', category: 'tools', group: 'Development Tools', icon: <FaDocker /> },
        { name: 'Visual Studio', category: 'tools', group: 'Development Tools', icon: <FaCode /> },
        { name: 'VS Code', category: 'tools', group: 'Development Tools', icon: <FaCode /> },
        { name: 'Figma', category: 'tools', group: 'Development Tools', icon: <FaFigma /> },
        { name: 'DBeaver', category: 'tools', group: 'Development Tools', icon: <FaDatabase /> },
        { name: 'XAMPP', category: 'tools', group: 'Development Tools', icon: <FaTools /> },
    ];

    const filteredSkills = skillCategory === 'all'
        ? skillsList
        : skillsList.filter(s => s.category === skillCategory);

    const workExperience = [
        {
            role: 'Trainee Software Engineer',
            company: 'Mobios (Pvt) Ltd',
            location: 'Sri Lanka',
            period: '2026 – Present',
            status: '10 Months Industry Experience',
            isPrimary: true,
            highlights: [
                'Full-stack web application development and maintenance.',
                'Frontend development using React and Next.js.',
                'Backend development using Node.js, NestJS, and PHP.',
                'RESTful API development and integration.',
                'JWT-based authentication and authorization.',
                'JWKS-based token verification.',
                'Backend microservice development.',
                'PostgreSQL database management.',
                'Microsoft SQL Server and stored procedure modifications.',
                'MySQL and MongoDB database operations.',
                'RabbitMQ-based asynchronous communication.',
                'Docker-based development environments.',
                'MinIO object storage integration.',
                'Secure profile-picture upload implementation.',
                'API testing using Postman.',
                'Automated testing using Jest.',
                'Git and GitHub version control.',
                'Debugging and troubleshooting production applications.',
                'Implementing feature enhancements while maintaining existing application functionality.'
            ]
        },
        {
            role: 'Accounting, Finance & System Operations',
            company: 'Ambewela Food Product (Pvt) Ltd',
            location: 'Sri Lanka',
            period: '2022 – 2023',
            status: 'Additional Experience',
            isPrimary: false,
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
                        I am a Trainee Software Engineer at Mobios (Pvt) Ltd with 10 months of industry experience in professional software development across frontend development, backend engineering, REST APIs, microservice architecture, database management, authentication, API testing, and production application maintenance.
                    </p>
                </div>

                {/* Main Bio Card */}
                <div className="about-bio-card glass-card">
                    <div className="bio-highlight-item">
                        <span className="bio-emoji">💼</span>
                        <div>
                            <h4>Mobios (Pvt) Ltd</h4>
                            <p>Trainee Software Engineer • 10 Months Industry Experience</p>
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
                            <div className="education-timeline">
                                {workExperience.map((exp, idx) => (
                                    <div
                                        key={idx}
                                        className={`education-card glass-card ${!exp.isPrimary ? 'additional-exp-card' : ''}`}
                                    >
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
