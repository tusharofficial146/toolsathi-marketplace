import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export default function PricingPage() {
    return (
        <div className="container" style={{ paddingTop: '120px', paddingBottom: '120px' }}>
            <div style={{ textAlign: 'center', marginBottom: '80px', maxWidth: '600px', margin: '0 auto 64px auto' }}>
                <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '16px', fontFamily: 'var(--font-display)' }}>
                    Simple, Transparent <span className="text-gradient">Pricing</span>
                </h1>
                <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                    No hidden fees. Choose the model that works best for you as a buyer or creator.
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '32px', maxWidth: '1000px', margin: '0 auto' }}>

                {/* Buyer Plan */}
                <div className="glass-panel" style={{ padding: '48px', borderRadius: 'var(--radius-2xl)', border: '1px solid var(--border-color)' }}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>For Buyers</h3>
                    <div style={{ fontSize: '3rem', fontWeight: '800', fontFamily: 'var(--font-display)', marginBottom: '24px' }}>Pay Per Item</div>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', minHeight: '60px' }}>
                        Browse the marketplace and only pay for exactly what you need. No monthly subscriptions required.
                    </p>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '40px' }}>
                        <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><CheckCircle2 className="text-success" size={20} /> Lifetime updates for purchased items</li>
                        <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><CheckCircle2 className="text-success" size={20} /> 6 months of creator support</li>
                        <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><CheckCircle2 className="text-success" size={20} /> Secure digital delivery</li>
                        <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><CheckCircle2 className="text-success" size={20} /> Community access</li>
                    </ul>
                    <Link href="/browse" className="btn-secondary w-full" style={{ display: 'flex', justifyContent: 'center' }}>Browse Marketplace</Link>
                </div>

                {/* Creator Plan */}
                <div className="glass-panel" style={{ padding: '48px', borderRadius: 'var(--radius-2xl)', border: '2px solid var(--accent-primary)', position: 'relative' }}>
                    <div style={{ position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)', background: 'var(--accent-primary)', color: 'var(--bg-primary)', padding: '4px 16px', borderRadius: 'var(--radius-full)', fontSize: '0.875rem', fontWeight: '700' }}>MOST POPULAR</div>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>For Creators</h3>
                    <div style={{ fontSize: '3rem', fontWeight: '800', fontFamily: 'var(--font-display)', marginBottom: '24px' }}>15% <span style={{ fontSize: '1rem', color: 'var(--text-tertiary)', fontWeight: 'normal' }}>Commission</span></div>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', minHeight: '60px' }}>
                        It's completely free to join and host your products. We only take a 15% cut when you make a sale.
                    </p>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '40px' }}>
                        <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><CheckCircle2 className="text-success" size={20} /> Free file hosting & delivery</li>
                        <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><CheckCircle2 className="text-success" size={20} /> Global audience reach</li>
                        <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><CheckCircle2 className="text-success" size={20} /> Advanced analytics dashboard</li>
                        <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><CheckCircle2 className="text-success" size={20} /> Automated payouts via Razorpay/Stripe</li>
                    </ul>
                    <Link href="/creators" className="btn-primary w-full" style={{ display: 'flex', justifyContent: 'center' }}>Become a Seller</Link>
                </div>

            </div>
        </div>
    );
}
