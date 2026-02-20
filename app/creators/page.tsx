import Link from "next/link";
import { ArrowRight, DollarSign, UploadCloud, Users, CheckCircle2 } from "lucide-react";

export default function CreatorsPage() {
    return (
        <div className="container" style={{ paddingTop: '120px', paddingBottom: '120px' }}>

            {/* Hero Section */}
            <div style={{ textAlign: 'center', marginBottom: '80px', maxWidth: '800px', margin: '0 auto 80px auto' }}>
                <h1 style={{ fontSize: 'clamp(3rem, 6vw, 4.5rem)', marginBottom: '24px', fontFamily: 'var(--font-display)', lineHeight: '1.2' }}>
                    Monetize Your <span className="text-gradient">Digital Craft</span>
                </h1>
                <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '40px', lineHeight: '1.6' }}>
                    Join the premier marketplace for developers and designers. Keep up to 90% of your revenue, reach thousands of buyers daily, and build a sustainable passive income.
                </p>
                <Link href="/signup" className="btn-primary" style={{ padding: '16px 40px', fontSize: '1.25rem' }}>
                    Start Selling Today <ArrowRight size={20} />
                </Link>
            </div>

            {/* Benefits Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px', marginBottom: '100px' }}>
                <div className="glass-panel" style={{ padding: '40px', borderRadius: 'var(--radius-xl)' }}>
                    <DollarSign size={40} className="text-success" style={{ marginBottom: '24px' }} />
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '16px' }}>Industry-best Payouts</h3>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>We believe creators should keep what they earn. Enjoy an 85% base revenue share, scaling up to 90% for top earners.</p>
                </div>
                <div className="glass-panel" style={{ padding: '40px', borderRadius: 'var(--radius-xl)' }}>
                    <Users size={40} className="text-accent" style={{ marginBottom: '24px' }} />
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '16px' }}>Massive Audience</h3>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>Get your products in front of thousands of founders, developers, and agencies actively looking to buy premium assets.</p>
                </div>
                <div className="glass-panel" style={{ padding: '40px', borderRadius: 'var(--radius-xl)' }}>
                    <UploadCloud size={40} className="text-warning" style={{ marginBottom: '24px' }} />
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '16px' }}>Zero Hosting Fees</h3>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>Upload your codebases and assets directly to our secure infrastructure. We handle delivery, licensing, and file hosting completely free.</p>
                </div>
            </div>

            {/* How it Works */}
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '48px', fontFamily: 'var(--font-display)' }}>How it Works</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    {[
                        "1. Apply to become a creator and set up your seller profile.",
                        "2. Upload your Next.js templates, AI agents, or UI kits.",
                        "3. Our team reviews your code for quality and security.",
                        "4. Your product goes live. We handle payments and downloads.",
                        "5. Get paid instantly via Stripe or Razorpay every 15 days."
                    ].map((step, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '24px', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }}>
                            <CheckCircle2 size={24} className="text-accent" />
                            <span style={{ fontSize: '1.125rem' }}>{step}</span>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
}
