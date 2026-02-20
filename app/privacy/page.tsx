export default function PrivacyPage() {
    return (
        <div className="container" style={{ paddingTop: '120px', paddingBottom: '120px', maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ marginBottom: '64px' }}>
                <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '16px', fontFamily: 'var(--font-display)' }}>
                    Privacy <span className="text-gradient">Policy</span>
                </h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem' }}>Last Updated: October 24, 2024</p>
            </div>

            <div className="prose">
                <h2 style={{ fontSize: '2rem', marginBottom: '24px', fontFamily: 'var(--font-display)' }}>Data Collection</h2>
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8', marginBottom: '32px' }}>
                    We collect minimal personal data required to operate the platform, process transactions, and provide customer support. This includes your email address, billing information (processed securely by Razorpay/Stripe), and usage analytics.
                </p>

                <h2 style={{ fontSize: '2rem', marginBottom: '24px', fontFamily: 'var(--font-display)' }}>Data Usage</h2>
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8', marginBottom: '32px' }}>
                    Your data is used strictly to deliver your purchased digital assets, calculate creator payouts, and improve our services. We do not sell your personal information to third parties.
                </p>
            </div>
        </div>
    );
}
