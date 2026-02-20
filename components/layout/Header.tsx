"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, ShoppingCart, Menu, X, User, LogOut, LayoutDashboard } from "lucide-react";
import { useAuth } from "@/components/providers/AuthProvider";
import { auth } from "@/lib/firebase/config";
import { signOut } from "firebase/auth";
import "./Header.css";

export default function Header() {
    const { user, userData } = useAuth();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [showUserDropdown, setShowUserDropdown] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleLogout = async () => {
        await signOut(auth);
        window.location.href = "/";
    };

    const getDashboardLink = () => {
        if (!userData) return "/dashboard/buyer";
        if (userData.role === "admin") return "/dashboard/admin";
        if (userData.role === "seller") return "/dashboard/seller";
        return "/dashboard/buyer";
    };

    return (
        <header className={`header ${isScrolled ? "scrolled" : ""}`}>
            <div className="container header-container">
                <Link href="/" className="logo">
                    Toolsathi<span className="text-gradient">.</span>
                </Link>

                <nav className="desktop-nav">
                    <Link href="/templates" className="nav-link">Templates</Link>
                    <Link href="/agents" className="nav-link">AI Agents</Link>
                    <Link href="/creators" className="nav-link">Creators</Link>
                </nav>

                <div className="search-bar desktop-search">
                    <Search className="search-icon" size={18} />
                    <input type="text" placeholder="Search templates, agents..." />
                </div>

                <div className="header-actions">
                    <button className="icon-btn" aria-label="Cart">
                        <ShoppingCart size={20} />
                    </button>

                    {user ? (
                        <div className="user-nav">
                            <button
                                className="user-profile-btn"
                                onClick={() => setShowUserDropdown(!showUserDropdown)}
                            >
                                {user.photoURL ? (
                                    <img src={user.photoURL} alt="User" className="user-avatar" />
                                ) : (
                                    <div className="user-avatar-placeholder">
                                        <User size={16} />
                                    </div>
                                )}
                            </button>

                            {showUserDropdown && (
                                <div className="user-dropdown glass-panel">
                                    <div className="dropdown-header">
                                        <p className="user-name">{user.displayName || "User"}</p>
                                        <p className="user-email">{user.email}</p>
                                    </div>
                                    <div className="dropdown-divider"></div>
                                    <Link href={getDashboardLink()} className="dropdown-item" onClick={() => setShowUserDropdown(false)}>
                                        <LayoutDashboard size={16} /> Dashboard
                                    </Link>
                                    <button onClick={handleLogout} className="dropdown-item logout-red">
                                        <LogOut size={16} /> Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <Link href="/login" className="btn-primary login-btn">
                            <User size={18} style={{ marginRight: '8px' }} />
                            Login
                        </Link>
                    )}
                    <button
                        className="mobile-toggle icon-btn"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {isMobileMenuOpen && (
                <div className="mobile-menu glass-panel">
                    <div className="search-bar mobile-search">
                        <Search className="search-icon" size={18} />
                        <input type="text" placeholder="Search..." />
                    </div>
                    <Link href="/templates" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Templates</Link>
                    <Link href="/agents" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>AI Agents</Link>
                    <Link href="/creators" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Creators</Link>
                    <Link href="/login" className="btn-primary" onClick={() => setIsMobileMenuOpen(false)}>Login</Link>
                </div>
            )}
        </header>
    );
}
