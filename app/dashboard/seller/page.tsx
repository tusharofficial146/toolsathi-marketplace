"use client";

import { DollarSign, Upload, Users, Eye, PlusCircle } from "lucide-react";

export default function SellerDashboard() {
    return (
        <div>
            <div className="dashboard-header">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h1 className="dashboard-title">Seller Dashboard</h1>
                        <p className="dashboard-subtitle">Track your earnings, products, and overall performance.</p>
                    </div>
                    <button className="btn-primary" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <PlusCircle size={18} /> Upload New Product
                    </button>
                </div>
            </div>

            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-card-icon">
                        <DollarSign size={24} />
                    </div>
                    <div>
                        <div className="stat-value">$12,450.00</div>
                        <div className="stat-label">Total Earnings</div>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-card-icon">
                        <Users size={24} />
                    </div>
                    <div>
                        <div className="stat-value">1,204</div>
                        <div className="stat-label">Total Customers</div>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-card-icon">
                        <Upload size={24} />
                    </div>
                    <div>
                        <div className="stat-value">8</div>
                        <div className="stat-label">Active Products</div>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-card-icon">
                        <Eye size={24} />
                    </div>
                    <div>
                        <div className="stat-value">45.2K</div>
                        <div className="stat-label">Profile Views</div>
                    </div>
                </div>
            </div>

            <div className="content-card">
                <h3 className="card-title">Recent Sales</h3>
                {/* Placeholder for table */}
                <div style={{ padding: '20px 0', textAlign: 'center', color: 'var(--text-secondary)' }}>
                    Recent sales activity will appear here. No new sales today.
                </div>
            </div>
        </div>
    );
}
