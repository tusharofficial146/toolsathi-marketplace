"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import {
    LayoutDashboard,
    ShoppingBag,
    Download,
    Heart,
    Settings,
    LogOut,
    Package,
    TrendingUp,
    CreditCard,
    Users
} from "lucide-react";
import "./Dashboard.css";

// Dynamic sidebar based on role (derived from URL for UI demo purposes)
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isAdmin = pathname.includes("/admin");
    const isSeller = pathname.includes("/seller");

    let navItems = [];

    if (isAdmin) {
        navItems = [
            { name: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
            { name: "Platform Users", href: "/dashboard/admin/users", icon: Users },
            { name: "All Products", href: "/dashboard/admin/products", icon: Package },
            { name: "Revenue", href: "/dashboard/admin/revenue", icon: TrendingUp },
            { name: "Settings", href: "/dashboard/admin/settings", icon: Settings },
        ];
    } else if (isSeller) {
        navItems = [
            { name: "Dashboard", href: "/dashboard/seller", icon: LayoutDashboard },
            { name: "My Products", href: "/dashboard/seller/products", icon: Package },
            { name: "Earnings", href: "/dashboard/seller/earnings", icon: TrendingUp },
            { name: "Payouts", href: "/dashboard/seller/payouts", icon: CreditCard },
            { name: "Settings", href: "/dashboard/seller/settings", icon: Settings },
        ];
    } else {
        // Buyer Default
        navItems = [
            { name: "My Purchases", href: "/dashboard/buyer", icon: ShoppingBag },
            { name: "Downloads", href: "/dashboard/buyer/downloads", icon: Download },
            { name: "Wishlist", href: "/dashboard/buyer/wishlist", icon: Heart },
            { name: "Settings", href: "/dashboard/buyer/settings", icon: Settings },
        ];
    }

    return (
        <div className="dashboard-layout container">
            {/* Dashboard Sidebar */}
            <aside className="dashboard-sidebar glass-panel">
                <div className="user-profile-summary">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop"
                        alt="User Avatar"
                        className="user-avatar"
                    />
                    <div>
                        <h3 className="user-name">John Doe</h3>
                        <span className="user-role">{isAdmin ? "Admin" : isSeller ? "Creator" : "Buyer"}</span>
                    </div>
                </div>

                <nav className="dashboard-nav">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center gap-md nav-item ${isActive ? "active" : ""}`}
                            >
                                <Icon size={18} />
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>

                <div className="logout-wrapper">
                    <button className="nav-item logout-btn">
                        <LogOut size={18} />
                        Log Out
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="dashboard-main">
                {children}
            </main>
        </div>
    );
}
