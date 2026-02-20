"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Star, Download, ShieldCheck, CheckCircle2, MonitorPlay, ShoppingCart, MessageSquare, ArrowRight } from "lucide-react";
import { getProductById, Product } from "@/lib/firebase/db";
import "./Product.css";

// Mock Product Data
const PRODUCT = {
    id: 1,
    title: "SaaS Starter Kit Pro - Next.js & Stripe",
    creator: {
        name: "Alex Design Labs",
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop",
        rating: 4.9,
        sales: 12500
    },
    price: 49,
    rating: 4.8,
    reviews: 128,
    sales: 2450,
    updatedAt: "Oct 24, 2024",
    version: "2.1.0",
    images: [
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "The ultimate Next.js starter kit for your next SaaS. Includes authentication, Stripe subscriptions, a beautiful admin dashboard, and SEO optimization right out of the box.",
    features: [
        "Next.js App Router Support",
        "Stripe Subscription Integration",
        "Firebase Authentication",
        "Tailwind CSS / Vanilla CSS support",
        "SEO Optimized structure",
        "Admin Dashboard included"
    ],
    techStack: ["React 19", "Next.js", "Firebase", "Stripe", "Framer Motion"],
    included: ["Full Source Code", "Figma Design Files", "6 Months Support", "Lifetime Updates"]
};

export default function ProductPage({ params }: { params: { id: string } }) {
    const [activeTab, setActiveTab] = useState("overview");
    const [productData, setProductData] = useState<any>(PRODUCT);
    const [activeImage, setActiveImage] = useState(PRODUCT.images[0]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchProduct() {
            setLoading(true);
            const data = await getProductById(params.id);
            if (data) {
                // Merge real data with mock defaults to ensure the UI doesn't break for missing fields (like version/included)
                setProductData({ ...PRODUCT, ...data });
                if (data.images && data.images.length > 0) setActiveImage(data.images[0]);
                else if (data.thumbnail) setActiveImage(data.thumbnail);
            }
            setLoading(false);
        }
        fetchProduct();
    }, [params.id]);

    if (loading) return <div className="product-page container" style={{ paddingTop: '160px', textAlign: 'center' }}>Loading product details...</div>;

    return (
        <div className="product-page container">
            {/* Breadcrumbs */}
            <div className="breadcrumbs">
                <Link href="/">Home</Link>
                <span className="separator">/</span>
                <Link href="/browse">Templates</Link>
                <span className="separator">/</span>
                <span className="current">SaaS Starter Kits</span>
            </div>

            <div className="product-layout">
                {/* Left Column: Gallery & Details */}
                <div className="product-main">
                    <div className="product-header-mobile">
                        <h1 className="product-title">{productData.title}</h1>
                        <div className="creator-info">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={productData.creator?.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop"} alt={productData.creatorName || productData.creator?.name || "Creator"} className="creator-avatar" />
                            <span>By <strong>{productData.creatorName || productData.creator?.name || "Verified Creator"}</strong></span>
                        </div>
                    </div>

                    {/* Image Gallery */}
                    <div className="gallery-section">
                        <div className="main-image-wrapper">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={activeImage} alt="Product Preview" className="main-image" />
                            <button className="demo-overlay-btn">
                                <MonitorPlay size={20} /> Live Preview
                            </button>
                        </div>
                        <div className="thumbnail-list">
                            {(productData.images || PRODUCT.images).map((img: string, i: number) => (
                                <button
                                    key={i}
                                    className={`thumbnail-btn ${activeImage === img ? 'active' : ''}`}
                                    onClick={() => setActiveImage(img)}
                                >
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={img} alt={`Thumbnail ${i + 1}`} />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Tabbed Interface */}
                    <div className="product-tabs">
                        <div className="tab-headers">
                            <button
                                className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
                                onClick={() => setActiveTab('overview')}
                            >
                                Overview
                            </button>
                            <button
                                className={`tab-btn ${activeTab === 'features' ? 'active' : ''}`}
                                onClick={() => setActiveTab('features')}
                            >
                                Features & Tech
                            </button>
                            <button
                                className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
                                onClick={() => setActiveTab('reviews')}
                            >
                                Reviews ({productData.reviewsCount || productData.reviews})
                            </button>
                        </div>

                        <div className="tab-content">
                            {activeTab === 'overview' && (
                                <div className="overview-tab">
                                    <h3 className="tab-section-title">Description</h3>
                                    <p className="description-text">{productData.description}</p>

                                    <div className="highlights-grid">
                                        <div className="highlight-item">
                                            <ShieldCheck className="text-success" size={24} />
                                            <div>
                                                <h4>Quality Verified</h4>
                                                <p>Manually reviewed by our team</p>
                                            </div>
                                        </div>
                                        <div className="highlight-item">
                                            <Download className="text-accent" size={24} />
                                            <div>
                                                <h4>Instant Delivery</h4>
                                                <p>Secure download after purchase</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'features' && (
                                <div className="features-tab">
                                    <div className="feature-columns">
                                        <div className="feature-col">
                                            <h3 className="tab-section-title">Key Features</h3>
                                            <ul className="check-list">
                                                {(productData.features || PRODUCT.features).map((feat: string, i: number) => (
                                                    <li key={i}><CheckCircle2 size={18} className="text-success" /> {feat}</li>
                                                ))}
                                            </ul>
                                        </div>
                                        <div className="feature-col">
                                            <h3 className="tab-section-title">Tech Stack</h3>
                                            <div className="tags-container">
                                                {(productData.techStack || PRODUCT.techStack).map((tech: string, i: number) => (
                                                    <span key={i} className="tech-tag">{tech}</span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'reviews' && (
                                <div className="reviews-tab">
                                    <div className="reviews-summary">
                                        <div className="huge-rating">
                                            <span className="score">{productData.rating}</span>
                                            <div className="stars">
                                                {[1, 2, 3, 4, 5].map(i => <Star key={i} size={20} className="star-icon filled" />)}
                                            </div>
                                            <span className="total-reviews">Based on {productData.reviewsCount || productData.reviews} reviews</span>
                                        </div>
                                    </div>
                                    {/* Mock Review Item */}
                                    <div className="review-item">
                                        <div className="review-header">
                                            <div className="reviewer">
                                                <div className="avatar bg-1"></div>
                                                <div>
                                                    <strong>David S.</strong>
                                                    <div className="verified-badge"><CheckCircle2 size={12} /> Verified Buyer</div>
                                                </div>
                                            </div>
                                            <div className="stars">
                                                {[1, 2, 3, 4, 5].map(i => <Star key={i} size={14} className="star-icon filled" />)}
                                            </div>
                                        </div>
                                        <p className="review-text">Absolutely incredible template. Saved me at least 3 weeks of setup time for my new project. The code is extremely clean and well-documented.</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Right Column: Sticky Sidebar Checkout Info */}
                <aside className="product-sidebar">
                    <div className="sidebar-card glass-panel">
                        <h1 className="product-title-desktop">{productData.title}</h1>

                        <div className="creator-module">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={productData.creator?.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop"} alt="Creator" className="avatar" />
                            <div className="creator-info">
                                <span className="by">Created by</span>
                                <Link href="/creators" className="name">{productData.creatorName || productData.creator?.name}</Link>
                            </div>
                        </div>

                        <div className="stats-row">
                            <div className="stat">
                                <Star size={16} className="text-warning filled" />
                                <span><strong>{productData.rating}</strong> ({productData.reviewsCount || productData.reviews})</span>
                            </div>
                            <div className="stat">
                                <ShoppingCart size={16} className="text-secondary" />
                                <span><strong>{productData.salesCount || productData.sales}</strong> Sales</span>
                            </div>
                        </div>

                        <div className="price-box">
                            <div className="current-price">${productData.price}</div>
                            <div className="license-type">Standard License</div>
                        </div>

                        <div className="action-buttons">
                            <button className="btn-primary w-full btn-lg">
                                Buy Now
                            </button>
                            <button className="btn-secondary w-full btn-lg">
                                <MonitorPlay size={18} /> Live Preview
                            </button>
                        </div>

                        <div className="includes-list">
                            <h4 className="list-title">What's Included:</h4>
                            <ul>
                                {(productData.included || PRODUCT.included).map((item: string, i: number) => (
                                    <li key={i}><CheckCircle2 size={16} className="text-success" /> {item}</li>
                                ))}
                            </ul>
                        </div>

                        <div className="meta-list">
                            <div className="meta-item">
                                <span className="label">Last Updated:</span>
                                <span className="value">{productData.updatedAt || PRODUCT.updatedAt}</span>
                            </div>
                            <div className="meta-item">
                                <span className="label">Version:</span>
                                <span className="value">{productData.version || PRODUCT.version}</span>
                            </div>
                        </div>

                        <button className="support-btn">
                            <MessageSquare size={16} /> Contact Creator Support
                        </button>
                    </div>
                </aside>
            </div>
        </div>
    );
}
