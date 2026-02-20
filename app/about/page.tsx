import { Building2, Users, Rocket, ShieldCheck } from "lucide-react";

export default function AboutPage() {
    return (
        <div className="container" style={{ paddingTop: '120px', paddingBottom: '120px' }}>
            <div style={{ textAlign: 'center', marginBottom: '80px', maxWidth: '800px', margin: '0 auto 80px auto' }}>
                <h1 style={{ fontSize: 'clamp(3rem, 6vw, 4.5rem)', marginBottom: '24px', fontFamily: 'var(--font-display)', lineHeight: '1.2' }}>
                    About <span className="text-gradient">Toolsathi</span>
                </h1>
                <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                    We are on a mission to empower creators and developers by providing the highest quality digital assets, from Next.js templates to autonomous AI agents.
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'center', marginBottom: '100px' }}>
                <div>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '24px', fontFamily: 'var(--font-display)' }}>Our Story</h2>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8', marginBottom: '16px' }}>
                        Toolsathi was born out of a simple frustration: finding high-quality, reliable, and production-ready code templates was too difficult. We wanted a marketplace that prioritized code quality over quantity.
                    </p>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}>
                        Today, we host thousands of premium assets used by startups, agencies, and enterprise teams globally. We strictly vet every submission to ensure it meets our rigorous standards.
                    </p>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                    <div className="glass-panel" style={{ padding: '32px', textAlign: 'center', borderRadius: 'var(--radius-xl)' }}>
                        <div style={{ fontSize: '3rem', fontWeight: '800', fontFamily: 'var(--font-display)', color: 'var(--accent-primary)' }}>10k+</div>
                        <div style={{ color: 'var(--text-secondary)' }}>Happy Creators</div>
                    </div>
                    <div className="glass-panel" style={{ padding: '32px', textAlign: 'center', borderRadius: 'var(--radius-xl)' }}>
                        <div style={{ fontSize: '3rem', fontWeight: '800', fontFamily: 'var(--font-display)', color: 'var(--warning)' }}>5k+</div>
                        <div style={{ color: 'var(--text-secondary)' }}>Premium Assets</div>
                    </div>
                    <div className="glass-panel" style={{ padding: '32px', textAlign: 'center', borderRadius: 'var(--radius-xl)', gridColumn: 'span 2' }}>
                        <div style={{ fontSize: '3rem', fontWeight: '800', fontFamily: 'var(--font-display)', color: 'var(--success)' }}>$2M+</div>
                        <div style={{ color: 'var(--text-secondary)' }}>Paid out to sellers</div>
                    </div>
                </div>
            </div>

            <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
                <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '48px', fontFamily: 'var(--font-display)' }}>Core Values</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '32px' }}>
                    <div style={{ padding: '24px', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)' }}>
                        <ShieldCheck size={32} className="text-success" style={{ marginBottom: '16px' }} />
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>Quality First</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>Every item is manually reviewed to ensure it works beautifully and securely.</p>
                    </div>
                    <div style={{ padding: '24px', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)' }}>
                        <Users size={32} className="text-accent" style={{ marginBottom: '16px' }} />
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>Creator Centric</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>We take the lowest commissions in the industry because creators deserve more.</p>
                    </div>
                    <div style={{ padding: '24px', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)' }}>
                        <Rocket size={32} className="text-warning" style={{ marginBottom: '16px' }} />
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>Innovation</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>We constantly update our stack to support the latest Next.js and AI tech.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
