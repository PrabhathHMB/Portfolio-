import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FaJava, FaPython, FaHtml5, FaCss3Alt, FaReact, FaJs, FaPhp,
    FaBootstrap, FaFigma, FaGitAlt, FaChartBar, FaGraduationCap, FaAward, FaCode, FaBriefcase, FaDatabase
} from 'react-icons/fa';
import {
    SiC, SiOracle, SiMysql, SiSpringboot, SiMongodb,
    SiDotnet, SiTailwindcss, SiPostman, SiPostgresql, SiNextdotjs, SiExpress, SiNodedotjs, SiSupabase
} from 'react-icons/si';
import { TbBrandCSharp } from 'react-icons/tb';
import { FiCalendar, FiMapPin, FiCheckCircle, FiExternalLink } from 'react-icons/fi';
import '../styles/about.css';

const About = () => {
    const [activeTab, setActiveTab] = useState('experience');
    const [skillCategory, setSkillCategory] = useState('all');

    const skillsList = [
        // Frontend
        { name: 'React', category: 'frontend', icon: <FaReact />, level: 'Advanced' },
        { name: 'Next.js', category: 'frontend', icon: <SiNextdotjs />, level: 'Advanced' },
        { name: 'JavaScript', category: 'frontend', icon: <FaJs />, level: 'Advanced' },
        { name: 'HTML5 / CSS3', category: 'frontend', icon: <FaHtml5 />, level: 'Expert' },
        { name: 'Bootstrap', category: 'frontend', icon: <FaBootstrap />, level: 'Advanced' },
        { name: 'Tailwind CSS', category: 'frontend', icon: <SiTailwindcss />, level: 'Intermediate' },
        
        // Backend
        { name: 'Node.js', category: 'backend', icon: <SiNodedotjs />, level: 'Advanced' },
        { name: 'Express.js', category: 'backend', icon: <SiExpress />, level: 'Advanced' },
        { name: 'PHP', category: 'backend', icon: <FaPhp />, level: 'Advanced' },
        { name: 'Java', category: 'backend', icon: <FaJava />, level: 'Advanced' },
        { name: 'Spring Boot', category: 'backend', icon: <SiSpringboot />, level: 'Intermediate' },
        { name: 'C# / .NET', category: 'backend', icon: <TbBrandCSharp />, level: 'Intermediate' },
        { name: 'Python', category: 'backend', icon: <FaPython />, level: 'Intermediate' },

        // Databases
        { name: 'Microsoft SQL Server', category: 'database', icon: <FaDatabase />, level: 'Advanced' },
        { name: 'MySQL', category: 'database', icon: <SiMysql />, level: 'Advanced' },
        { name: 'MongoDB', category: 'database', icon: <SiMongodb />, level: 'Advanced' },
        { name: 'PostgreSQL', category: 'database', icon: <SiPostgresql />, level: 'Advanced' },
        { name: 'Oracle Database', category: 'database', icon: <SiOracle />, level: 'Intermediate' },
        { name: 'Supabase', category: 'database', icon: <SiSupabase />, level: 'Intermediate' },

        // APIs & Tools
        { name: 'RESTful APIs & JWT', category: 'tools', icon: <SiPostman />, level: 'Advanced' },
        { name: 'Git & GitHub', category: 'tools', icon: <FaGitAlt />, level: 'Advanced' },
        { name: 'VS Code & Visual Studio', category: 'tools', icon: <FaCode />, level: 'Advanced' },
        { name: 'Figma', category: 'tools', icon: <FaFigma />, level: 'Intermediate' },
        { name: 'Advanced Excel', category: 'tools', icon: <FaChartBar />, level: 'Expert' }
    ];

    const filteredSkills = skillCategory === 'all'
        ? skillsList
        : skillsList.filter(s => s.category === skillCategory);

    const workExperience = [
        {
            role: 'Software Engineer Intern',
            company: 'Mobios (Pvt) Ltd',
            location: 'Sri Lanka',
            period: '2026 – Present',
            status: 'Current Role',
            highlights: [
                'Contributed to full-stack web application development across frontend, backend, REST API, and database layers using React, Next.js, Node.js, and PHP.',
                'Contributed to Medica (healthcare management platform) across appointment, consultation, prescription, investigation, billing, and patient workflows.',
                'Worked on production codebases for MasterChef Sri Lanka official website, BtoB.lk, and LRH Hospital-related solutions.',
                'Designed responsive UI components, integrated JWT authentication/authorization, and performed error handling and validation.',
                'Modified complex SQL queries and Stored Procedures (SPs) in MS SQL Server, MySQL, MongoDB, and PostgreSQL to support business logic.',
                'Performed bug fixing, debugging, API testing with Postman, and code maintenance using Git/GitHub.'
            ]
        },
        {
            role: 'Accounting, Finance & System Operations',
            company: 'Ambewela Food Product (Pvt) Ltd',
            location: 'Sri Lanka',
            period: '2022 – 2023',
            status: 'Previous Role',
            highlights: [
                'Maintained data accuracy and integrity, supported system operations, and prepared management/operational reports using Advanced Excel.',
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
            highlight: 'Strong foundation in computer science algorithms, mathematical analysis, and data structures.'
        },
        {
            institution: 'University of Colombo School of Computing (UCSC)',
            faculty: 'External Degree Center',
            degree: 'Bachelor of Information Technology (BIT)',
            subjects: 'Software Engineering, Web Architecture, Database Systems',
            period: '2024 – 2027',
            gpa: 'GPA: 3.00',
            status: 'Undergraduate',
            highlight: 'Comprehensive training in enterprise software engineering, web technologies, and system design.'
        }
    ];

    const certList = [
        {
            title: 'Certificate in Advanced Excel',
            issuer: 'University of Kelaniya',
            year: '2025',
            skills: ['Advanced Data Analysis', 'Financial & Operational Reporting', 'Macros & Formulas']
        },
        {
            title: 'Certificate in Web Design',
            issuer: 'University of Kelaniya',
            year: '2024',
            skills: ['HTML5 & CSS3', 'Responsive UI Layouts', 'Interactive Web Development']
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
                        Associate Software Engineer &amp; Full-Stack Developer experienced in production web applications, healthcare platforms, and e-commerce systems. Dual-degree candidate in Physical Science &amp; IT.
                    </p>
                </div>

                {/* Main Bio Card */}
                <div className="about-bio-card glass-card">
                    <div className="bio-highlight-item">
                        <span className="bio-emoji">💼</span>
                        <div>
                            <h4>Mobios (Pvt) Ltd</h4>
                            <p>Software Engineer Intern (Production Codebases)</p>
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
                            <h4>Full-Stack Mastery</h4>
                            <p>React, Next.js, Node.js, PHP, SQL Server &amp; SPs</p>
                        </div>
                    </div>
                </div>

                {/* Tab Navigation */}
                <div className="about-tabs-nav">
                    {[
                        { id: 'experience', label: 'Work Experience', icon: <FaBriefcase /> },
                        { id: 'skills', label: 'Technical Skills', icon: <FaCode /> },
                        { id: 'education', label: 'Education', icon: <FaGraduationCap /> },
                        { id: 'certifications', label: 'Certifications', icon: <FaAward /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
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
                                    <div key={idx} className="education-card glass-card">
                                        <div className="education-card-header">
                                            <div>
                                                <h3 className="education-degree-title">{exp.role}</h3>
                                                <h4 className="education-inst">{exp.company} • <span style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{exp.location}</span></h4>
                                            </div>
                                            <div className="education-meta">
                                                <span className="period-pill">
                                                    <FiCalendar /> {exp.period}
                                                </span>
                                                <span className="status-pill-small">{exp.status}</span>
                                            </div>
                                        </div>
                                        <ul className="work-highlights-list" style={{ marginTop: '1rem', paddingLeft: '1.2rem', color: 'var(--text-secondary)' }}>
                                            {exp.highlights.map((item, hIdx) => (
                                                <li key={hIdx} style={{ marginBottom: '0.5rem', lineHeight: '1.6' }}>{item}</li>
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
                                {[
                                    { id: 'all', label: 'All Technologies' },
                                    { id: 'frontend', label: 'Frontend' },
                                    { id: 'backend', label: 'Backend & APIs' },
                                    { id: 'database', label: 'Databases & SPs' },
                                    { id: 'tools', label: 'Tools & Utilities' },
                                ].map(cat => (
                                    <button
                                        key={cat.id}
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
                                        key={skill.name}
                                        className="skill-item-card glass-card"
                                        whileHover={{ y: -4, scale: 1.02 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <div className="skill-icon-box">
                                            {skill.icon}
                                        </div>
                                        <div className="skill-info">
                                            <span className="skill-name">{skill.name}</span>
                                            <span className="skill-badge">{skill.level}</span>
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
                                            <strong>Specialization &amp; Modules:</strong> {edu.subjects}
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
