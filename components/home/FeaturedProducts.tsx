"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Star, Download, TrendingUp } from "lucide-react";
import "./FeaturedProducts.css";

const DUMMY_PRODUCTS = [
    {
        id: 1,
        title: "SaaS Starter Kit Pro",
        type: "Template",
        price: 49,
        rating: 4.9,
        reviews: 128,
        downloads: 2450,
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",
        tags: ["Next.js", "React", "Stripe"]
    },
    {
        id: 2,
        title: "Customer Support AI Agent",
        type: "AI Agent",
        price: 129,
        rating: 5.0,
        reviews: 84,
        downloads: 890,
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=600&q=80",
        tags: ["OpenAI", "LangChain", "Python"]
    },
    {
        id: 3,
        title: "Fintech Dashboard UI",
        type: "UI Kit",
        price: 29,
        rating: 4.7,
        reviews: 210,
        downloads: 5120,
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
        tags: ["Figma", "Design System"]
    }
];

export default function FeaturedProducts() {
    return (
        <section className="featured-section">
            <div className="container">
                <div className="section-header">
                    <div>
                        <div className="badge-trending">
                            <TrendingUp size={16} /> Trending This Week
                        </div>
                        <h2 className="section-title">Production-Ready <span className="text-gradient">Assets</span></h2>
                    </div>
                    <Link href="/browse" className="btn-secondary view-all-btn">
                        View All <ArrowRight size={16} />
                    </Link>
                </div>

                <div className="products-grid">
                    {DUMMY_PRODUCTS.map((product, index) => (
                        <motion.div
                            key={product.id}
                            className="product-card"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                        >
                            <div className="product-image-wrapper">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={product.image} alt={product.title} className="product-image" />
                                <div className="product-type-badge">{product.type}</div>
                            </div>

                            <div className="product-info">
                                <div className="product-tags">
                                    {product.tags.map(tag => (
                                        <span key={tag} className="tag">{tag}</span>
                                    ))}
                                </div>

                                <h3 className="product-title">
                                    <Link href={`/product/${product.id}`}>{product.title}</Link>
                                </h3>

                                <div className="product-meta">
                                    <div className="rating">
                                        <Star size={14} className="star-icon filled" />
                                        <span>{product.rating}</span>
                                        <span className="reviews">({product.reviews})</span>
                                    </div>
                                    <div className="downloads">
                                        <Download size={14} />
                                        <span>{product.downloads}</span>
                                    </div>
                                </div>

                                <div className="product-footer">
                                    <div className="price">${product.price}</div>
                                    <button className="btn-primary buy-btn">Get Now</button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
