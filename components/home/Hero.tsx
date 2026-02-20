"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Sparkles, Layers, Bot } from "lucide-react";
import "./Hero.css";

export default function Hero() {
    const containerVars: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.1
            }
        }
    };

    const itemVars: Variants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: "easeOut" }
        }
    };

    return (
        <section className="hero-section">
            {/* Premium Background Effects */}
            <div className="hero-glow hero-glow-1"></div>
            <div className="hero-glow hero-glow-2"></div>
            <div className="noise-overlay"></div>

            <div className="container hero-container">
                <motion.div
                    className="hero-content"
                    variants={containerVars}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.div variants={itemVars} className="hero-badge">
                        <Sparkles size={16} className="text-accent" />
                        <span>The Premier Marketplace for Creators</span>
                    </motion.div>

                    <motion.h1 variants={itemVars} className="hero-title">
                        Build Faster with <span className="text-gradient">Production-Ready</span> Templates & AI Agents
                    </motion.h1>

                    <motion.p variants={itemVars} className="hero-subtitle">
                        Discover thousands of high-quality website templates, UI systems, and autonomous AI agents. Launch your next big idea in hours, not months.
                    </motion.p>

                    <motion.div variants={itemVars} className="hero-actions">
                        <Link href="/templates" className="btn-primary hero-btn">
                            Explore Templates
                            <ArrowRight size={18} />
                        </Link>
                        <Link href="/agents" className="btn-secondary hero-btn">
                            View AI Agents
                        </Link>
                    </motion.div>

                    <motion.div variants={itemVars} className="hero-stats">
                        <div className="stat-item">
                            <Layers size={24} className="stat-icon" />
                            <div>
                                <strong>5,000+</strong>
                                <span>Templates</span>
                            </div>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat-item">
                            <Bot size={24} className="stat-icon" />
                            <div>
                                <strong>200+</strong>
                                <span>AI Agents</span>
                            </div>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat-item">
                            <div className="avatars-group">
                                <div className="avatar bg-1"></div>
                                <div className="avatar bg-2"></div>
                                <div className="avatar bg-3"></div>
                            </div>
                            <div>
                                <strong>10k+</strong>
                                <span>Happy Creators</span>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>

                {/* 3D or Floating Element Representation */}
                <motion.div
                    className="hero-visual"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.3 }}
                >
                    <div className="hero-card primary-card">
                        <div className="card-header">
                            <div className="dots"><span></span><span></span><span></span></div>
                            <div className="card-title">SaaS Boilerplate</div>
                        </div>
                        <div className="card-body">
                            <div className="mock-skeleton s1"></div>
                            <div className="mock-skeleton s2"></div>
                            <div className="mock-skeleton s3"></div>
                        </div>
                    </div>

                    <motion.div
                        className="hero-card floating-card-1"
                        animate={{ y: [0, -10, 0] }}
                        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    >
                        <Bot size={28} className="text-accent mb-2" />
                        <div className="text-sm font-bold">Auto-Support Agent</div>
                        <div className="text-xs text-secondary mt-1">Deploy in 1-click</div>
                    </motion.div>

                    <motion.div
                        className="hero-card floating-card-2"
                        animate={{ y: [0, 10, 0] }}
                        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                    >
                        <div className="sales-chart">
                            <div className="bar b1"></div>
                            <div className="bar b2"></div>
                            <div className="bar b3"></div>
                            <div className="bar b4"></div>
                        </div>
                        <div className="text-xs font-bold mt-2">+124% Conversions</div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
