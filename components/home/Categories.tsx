"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Layout, Smartphone, ShoppingBag, Code, Terminal, Bot, Settings, Globe } from "lucide-react";
import "./Categories.css";

const CATEGORIES = [
    { id: 1, name: "Landing Pages", icon: Layout, count: 1240, slug: "landing-pages" },
    { id: 2, name: "SaaS Boilerplates", icon: Settings, count: 560, slug: "saas-boilerplates" },
    { id: 3, name: "E-Commerce", icon: ShoppingBag, count: 890, slug: "ecommerce" },
    { id: 4, name: "Mobile Apps UI", icon: Smartphone, count: 420, slug: "mobile-apps" },
    { id: 5, name: "Admin Dashboards", icon: Terminal, count: 670, slug: "dashboards" },
    { id: 6, name: "AI Support Agents", icon: Bot, count: 150, slug: "ai-support" },
    { id: 7, name: "API Integrations", icon: Code, count: 320, slug: "api" },
    { id: 8, name: "Web3 & Crypto", icon: Globe, count: 210, slug: "web3" },
];

export default function Categories() {
    return (
        <section className="categories-section">
            <div className="container">
                <h2 className="section-title text-center mb-xl">Explore by <span className="text-gradient">Category</span></h2>

                <div className="categories-grid">
                    {CATEGORIES.map((category, index) => {
                        const Icon = category.icon;
                        return (
                            <Link href={`/category/${category.slug}`} key={category.id}>
                                <motion.div
                                    className="category-card"
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.05, duration: 0.4 }}
                                >
                                    <div className="category-icon-wrapper">
                                        <Icon size={28} className="category-icon" />
                                    </div>
                                    <h3 className="category-name">{category.name}</h3>
                                    <p className="category-count">{category.count} Products</p>
                                </motion.div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
