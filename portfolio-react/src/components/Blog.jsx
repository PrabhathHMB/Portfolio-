import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiClock, FiCalendar, FiArrowRight, FiX, FiShare2, FiBookOpen } from 'react-icons/fi';
import '../styles/blog.css';

const Blog = () => {
    const [selectedPost, setSelectedPost] = useState(null);

    const posts = [
        {
            id: 1,
            title: 'The Era of AI-Driven Development & Agentic Coding',
            tag: 'AI & Engineering',
            date: 'Jan 15, 2026',
            readTime: '5 min read',
            image: '/assets/blog_ai_development.png',
            summary: 'Artificial Intelligence is no longer just a secondary tool—it has evolved into a pair-programming teammate. From automated code refactoring to predictive UI generation and autonomous agents, explore how developer workflows are being transformed in 2026.',
            content: `The software development landscape is undergoing a monumental transformation. Modern developers are no longer solely writing boilerplate code; instead, they are orchestrating intelligent agents to test, debug, and architect scalable systems.\n\nKey Highlights:\n• Automated Refactoring: LLMs now accurately recognize code smells, circular dependencies, and edge cases.\n• Predictive UI: Real-time generation of accessible component trees directly from UI sketches.\n• Developer Velocity: Teams report up to 40% reduction in delivery time for standard feature sets.`
        },
        {
            id: 2,
            title: 'WebAssembly (Wasm) & High-Performance Web Apps',
            tag: 'Performance',
            date: 'Dec 10, 2025',
            readTime: '7 min read',
            image: '/assets/blog_webassembly.png',
            summary: 'WebAssembly has matured into a foundational pillar for executing heavy computational workloads inside browser runtimes with near-native execution speed.',
            content: `WebAssembly (Wasm) bridges the performance gap between native desktop binaries and web applications. By compiling C++, Rust, and Go directly into compact binary bytecode, web apps can now process real-time media manipulation, complex 3D rendering, and local AI model inference directly on client machines.\n\nKey Highlights:\n• Client-Side Video Processing: Real-time timeline rendering without server-side compute bottlenecks.\n• Memory Safety: Sandboxed memory execution model guarantees browser integrity.\n• Polyglot Microservices: Portable modules runnable across browser and edge environments.`
        },
        {
            id: 3,
            title: 'CSS Evolution: Container Queries, Nesting & Transitions',
            tag: 'Frontend Architecture',
            date: 'Nov 22, 2025',
            readTime: '6 min read',
            image: '/assets/blog_css_evolution.png',
            summary: 'Responsive design has evolved beyond standard viewport media queries. Container queries, native CSS nesting, and the View Transitions API are redefining modern layout paradigms.',
            content: `Modern CSS gives developers unprecedented control over component responsiveness. Rather than querying the viewport width, components can now adapt fluidly based on the dimensions of their parent containers.\n\nKey Highlights:\n• Container Queries: Modular, standalone components that adapt anywhere on the page.\n• View Transitions API: Seamless SPA route and state transitions without heavy JavaScript animation libraries.\n• Color Spaces: OKLCH and modern color functions enable perceptually uniform, ultra-vibrant UI styling.`
        },
        {
            id: 4,
            title: 'Zero Trust Architecture for Cloud & Web Applications',
            tag: 'Cybersecurity',
            date: 'Oct 05, 2025',
            readTime: '5 min read',
            image: '/assets/blog_zero_trust.png',
            summary: '"Never trust, always verify." Learn how Zero Trust architectural principles are implemented across modern APIs, JWT authentication, and distributed microservices.',
            content: `Traditional perimeter security is no longer sufficient in distributed cloud environments. Zero Trust treats every API request, internal RPC, and database transaction as potentially untrusted until cryptographically verified.\n\nKey Highlights:\n• Micro-Segmentation: Isolating backend microservices to prevent lateral privilege escalation.\n• Ephemeral Tokens: Short-lived JWTs combined with rotating refresh tokens.\n• Continuous Verification: Dynamic access control based on user behavior and device health signals.`
        }
    ];

    return (
        <section id="blog" className="blog-section">
            <div className="section-container">
                {/* Header */}
                <div className="section-header">
                    <span className="section-tag">Tech &amp; Innovations</span>
                    <h2 className="section-title">
                        Latest <span className="gradient-text">Insights</span>
                    </h2>
                    <p className="section-subtitle">
                        Thoughts, technical explorations, and modern architectural patterns across web development, AI tooling, and cloud software.
                    </p>
                </div>

                {/* Blog Grid */}
                <div className="blog-cards-grid">
                    {posts.map((post) => (
                        <div
                            key={post.id}
                            className="blog-card glass-card"
                            onClick={() => setSelectedPost(post)}
                        >
                            <div className="blog-image-box">
                                <img src={post.image} alt={post.title} className="blog-thumb" loading="lazy" />
                                <span className="blog-tag-pill">{post.tag}</span>
                            </div>
                            <div className="blog-body">
                                <div className="blog-meta-strip">
                                    <span className="meta-item"><FiCalendar /> {post.date}</span>
                                    <span className="meta-item"><FiClock /> {post.readTime}</span>
                                </div>
                                <h3 className="blog-card-title">{post.title}</h3>
                                <p className="blog-card-summary">{post.summary}</p>
                                <div className="blog-card-action">
                                    <span className="read-more-btn">
                                        <span>Read Article</span>
                                        <FiArrowRight />
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Quick Read Article Modal */}
            <AnimatePresence>
                {selectedPost && (
                    <div className="modal-backdrop" onClick={() => setSelectedPost(null)}>
                        <motion.div
                            className="article-modal glass-card"
                            initial={{ opacity: 0, scale: 0.9, y: 30 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 30 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                type="button"
                                className="modal-close-btn"
                                onClick={() => setSelectedPost(null)}
                                aria-label="Close modal"
                            >
                                <FiX size={20} />
                            </button>

                            <div className="modal-banner">
                                <img src={selectedPost.image} alt={selectedPost.title} className="modal-banner-img" />
                                <span className="blog-tag-pill modal-tag">{selectedPost.tag}</span>
                            </div>

                            <div className="modal-content-body">
                                <div className="blog-meta-strip">
                                    <span className="meta-item"><FiCalendar /> {selectedPost.date}</span>
                                    <span className="meta-item"><FiClock /> {selectedPost.readTime}</span>
                                </div>
                                <h2 className="modal-article-title">{selectedPost.title}</h2>
                                <p className="modal-intro-text">{selectedPost.summary}</p>
                                
                                <div className="modal-full-text">
                                    {selectedPost.content.split('\n\n').map((paragraph, pIdx) => (
                                        <p key={pIdx}>{paragraph}</p>
                                    ))}
                                </div>

                                <div className="modal-footer">
                                    <button
                                        type="button"
                                        className="btn btn-primary"
                                        onClick={() => setSelectedPost(null)}
                                    >
                                        Close Article
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Blog;
