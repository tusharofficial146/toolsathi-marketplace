"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, SlidersHorizontal, Star, Download, Sparkles } from "lucide-react";
import { getProducts, Product } from "@/lib/firebase/db";
import "./Browse.css";

// Constants for filters
const CATEGORIES = ["All Categories", "Templates", "UI Kits", "AI Agents", "Dashboards", "Landing Pages"];
const TECH_STACKS = ["All Tech", "React", "Next.js", "Vue", "Tailwind CSS", "Figma", "Python", "LangChain"];
const SORTS = ["Newest", "Most Popular", "Highest Rated", "Price: Low to High", "Price: High to Low"];


export default function BrowsePage() {
    const [activeCategory, setActiveCategory] = useState("All Categories");
    const [activeTech, setActiveTech] = useState("All Tech");
    const [activeSort, setActiveSort] = useState("Newest");
    const [searchQuery, setSearchQuery] = useState("");

    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchProducts() {
            setLoading(true);
            const fetchedProducts = await getProducts({
                category: activeCategory,
                techStack: activeTech
            });
            // Client-side search & sort could be handled here
            // For production, you'd typically send search/sort queries directly to Algolia or use more advanced Firestore queries.
            let displayProducts = [...fetchedProducts];

            if (searchQuery) {
                const lowerQ = searchQuery.toLowerCase();
                displayProducts = displayProducts.filter(p =>
                    p.title.toLowerCase().includes(lowerQ) ||
                    p.features?.some(feat => feat.toLowerCase().includes(lowerQ)) ||
                    p.techStack?.some(tech => tech.toLowerCase().includes(lowerQ))
                );
            }

            if (activeSort === "Price: Low to High") displayProducts.sort((a, b) => a.price - b.price);
            if (activeSort === "Price: High to Low") displayProducts.sort((a, b) => b.price - a.price);
            if (activeSort === "Highest Rated") displayProducts.sort((a, b) => b.rating - a.rating);
            if (activeSort === "Most Popular") displayProducts.sort((a, b) => b.salesCount - a.salesCount);

            setProducts(displayProducts);
            setLoading(false);
        }

        // Add artificial delay for loading state demo, remove in production
        const timeout = setTimeout(() => {
            fetchProducts();
        }, 300);
        return () => clearTimeout(timeout);
    }, [activeCategory, activeTech, activeSort, searchQuery]);

    return (
        <div className="browse-page container">
            {/* Header Area */}
            <div className="browse-header">
                <div>
                    <h1 className="browse-title">Explore <span className="text-gradient">Digital Assets</span></h1>
                    <p className="browse-subtitle">Find the perfect template, UI kit, or AI agent for your next project.</p>
                </div>
            </div>

            <div className="browse-layout">
                {/* Sidebar Filters */}
                <aside className="browse-sidebar">
                    <div className="filter-group">
                        <h3 className="filter-title">Categories</h3>
                        <div className="filter-list">
                            {CATEGORIES.map(cat => (
                                <label key={cat} className="filter-item">
                                    <input
                                        type="radio"
                                        name="category"
                                        checked={activeCategory === cat}
                                        onChange={() => setActiveCategory(cat)}
                                    />
                                    <span>{cat}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="filter-group">
                        <h3 className="filter-title">Tech Stack</h3>
                        <div className="filter-list">
                            {TECH_STACKS.map(tech => (
                                <label key={tech} className="filter-item">
                                    <input
                                        type="radio"
                                        name="tech"
                                        checked={activeTech === tech}
                                        onChange={() => setActiveTech(tech)}
                                    />
                                    <span>{tech}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="filter-group">
                        <h3 className="filter-title">Price Range</h3>
                        <div className="price-inputs">
                            <input type="number" placeholder="Min $" className="price-input" />
                            <span> - </span>
                            <input type="number" placeholder="Max $" className="price-input" />
                        </div>
                    </div>
                </aside>

                {/* Main Content Area */}
                <main className="browse-main">
                    {/* Top Bar for Search & Sort */}
                    <div className="browse-topbar">
                        <div className="search-container">
                            <Search size={18} className="search-icon" />
                            <input
                                type="text"
                                placeholder="Search templates, agents, tags..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="search-input"
                            />
                        </div>

                        <div className="sort-container">
                            <span className="sort-label">Sort by:</span>
                            <select
                                className="sort-select"
                                value={activeSort}
                                onChange={(e) => setActiveSort(e.target.value)}
                            >
                                {SORTS.map(sort => (
                                    <option key={sort} value={sort}>{sort}</option>
                                ))}
                            </select>
                        </div>

                        <button className="mobile-filter-btn icon-btn">
                            <SlidersHorizontal size={20} />
                        </button>
                    </div>

                    {/* Product Grid */}
                    {loading ? (
                        <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>Loading products...</div>
                    ) : products.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>No products found.</div>
                    ) : (
                        <div className="browse-grid">
                            {products.map((product) => (
                                <div key={product.id} className="product-card">
                                    <div className="product-image-wrapper">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img src={product.thumbnail || "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80"} alt={product.title} className="product-image" />
                                        <div className="product-type-badge">{product.category}</div>
                                    </div>

                                    <div className="product-info">
                                        <div className="product-tags">
                                            {product.techStack?.slice(0, 3).map((tag: string) => (
                                                <span key={tag} className="tag">{tag}</span>
                                            ))}
                                            {(product.techStack?.length || 0) > 3 && <span className="tag">+{product.techStack.length - 3}</span>}
                                        </div>

                                        <h3 className="product-title">
                                            <Link href={`/product/${product.id}`}>{product.title}</Link>
                                        </h3>

                                        <div className="product-meta">
                                            <div className="rating">
                                                <Star size={14} className="star-icon filled" />
                                                <span>{product.rating || 0}</span>
                                                <span className="reviews">({product.reviewsCount || 0})</span>
                                            </div>
                                            <div className="downloads">
                                                <Download size={14} />
                                                <span>{product.salesCount || 0}</span>
                                            </div>
                                        </div>

                                        <div className="product-footer">
                                            <div className="price">${product.price}</div>
                                            <Link href={`/product/${product.id}`} className="btn-secondary view-btn">View Details</Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="load-more-container">
                        <button className="btn-secondary load-more-btn">
                            <Sparkles size={16} /> Load More Products
                        </button>
                    </div>
                </main>
            </div>
        </div>
    );
}
