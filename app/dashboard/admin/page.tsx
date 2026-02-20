"use client";

import { Users, CreditCard, Activity, Package } from "lucide-react";

export default function AdminDashboard() {
    return (
        <div>
            <div className="dashboard-header">
                <h1 className="dashboard-title">Platform Overview</h1>
                <p className="dashboard-subtitle">Monitor the overall health and performance of the Toolsathi marketplace.</p>
            </div>

            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-card-icon">
                        <CreditCard size={24} />
                    </div>
                    <div>
                        <div className="stat-value">$124,500.00</div>
                        <div className="stat-label">Gross Volume (30d)</div>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-card-icon">
                        <Users size={24} />
                    </div>
                    <div>
                        <div className="stat-value">12.4K</div>
                        <div className="stat-label">Active Users</div>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-card-icon">
                        <Package size={24} />
                    </div>
                    <div>
                        <div className="stat-value">458</div>
                        <div className="stat-label">Total Listings</div>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-card-icon">
                        <Activity size={24} />
                    </div>
                    <div>
                        <div className="stat-value">99.9%</div>
                        <div className="stat-label">Uptime</div>
                    </div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                <div className="content-card">
                    <h3 className="card-title">Pending Approvals</h3>
                    <div style={{ padding: '20px 0', textAlign: 'center', color: 'var(--text-secondary)' }}>
                        No new products waiting for review.
                    </div>
                </div>
                <div className="content-card">
                    <h3 className="card-title">Recent Payout Requests</h3>
                    <div style={{ padding: '20px 0', textAlign: 'center', color: 'var(--text-secondary)' }}>
                        All creator payouts are processed.
                    </div>
                </div>
            </div>
        </div>
    );
}
