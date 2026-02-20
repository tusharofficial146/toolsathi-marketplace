"use client";

import Link from "next/link";
import { Download, ExternalLink, PackageOpen } from "lucide-react";

// Mock Data
const PURCHASES = [
    { id: "ORD-1234", product: "SaaS Starter Kit Pro", type: "Template", date: "Oct 12, 2024", amount: 49 },
    { id: "ORD-1235", product: "Customer Support AI Agent", type: "AI Agent", date: "Sep 28, 2024", amount: 129 },
];

export default function BuyerDashboard() {
    return (
        <div>
            <div className="dashboard-header">
                <h1 className="dashboard-title">My Purchases</h1>
                <p className="dashboard-subtitle">Manage your purchased templates and digital assets.</p>
            </div>

            <div className="content-card">
                {PURCHASES.length > 0 ? (
                    <div className="overflow-x-auto" style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                                    <th style={{ padding: '12px 0', color: 'var(--text-secondary)' }}>Order ID</th>
                                    <th style={{ padding: '12px 0', color: 'var(--text-secondary)' }}>Product</th>
                                    <th style={{ padding: '12px 0', color: 'var(--text-secondary)' }}>Date</th>
                                    <th style={{ padding: '12px 0', color: 'var(--text-secondary)' }}>Amount</th>
                                    <th style={{ padding: '12px 0', color: 'var(--text-secondary)', textAlign: 'right' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {PURCHASES.map((item) => (
                                    <tr key={item.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                        <td style={{ padding: '16px 0', fontFamily: 'monospace' }}>{item.id}</td>
                                        <td style={{ padding: '16px 0' }}>
                                            <div style={{ fontWeight: 500 }}>{item.product}</div>
                                            <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>{item.type}</div>
                                        </td>
                                        <td style={{ padding: '16px 0', color: 'var(--text-secondary)' }}>{item.date}</td>
                                        <td style={{ padding: '16px 0', fontWeight: 600 }}>${item.amount}</td>
                                        <td style={{ padding: '16px 0', textAlign: 'right' }}>
                                            <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                                                <Link href={`/product/1`} className="btn-secondary" style={{ padding: '6px 12px', fontSize: '0.875rem' }}>
                                                    <ExternalLink size={14} style={{ marginRight: '4px' }} /> View
                                                </Link>
                                                <button className="btn-primary" style={{ padding: '6px 12px', fontSize: '0.875rem' }}>
                                                    <Download size={14} style={{ marginRight: '4px' }} /> Download
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div style={{ textAlign: 'center', padding: '40px 0' }}>
                        <PackageOpen size={48} style={{ color: 'var(--text-tertiary)', margin: '0 auto 16px auto' }} />
                        <h3>No purchases yet</h3>
                        <p style={{ color: 'var(--text-secondary)', marginTop: '8px', marginBottom: '24px' }}>
                            Explore our marketplace to find premium digital assets.
                        </p>
                        <Link href="/browse" className="btn-primary">Browse Marketplace</Link>
                    </div>
                )}
            </div>
        </div>
    );
}
