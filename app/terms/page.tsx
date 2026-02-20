export default function TermsPage() {
    return (
        <div className="container" style={{ paddingTop: '120px', paddingBottom: '120px', maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ marginBottom: '64px' }}>
                <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '16px', fontFamily: 'var(--font-display)' }}>
                    Terms of <span className="text-gradient">Service</span>
                </h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem' }}>Last Updated: October 24, 2024</p>
            </div>

            <div className="prose">
                <h2 style={{ fontSize: '2rem', marginBottom: '24px', fontFamily: 'var(--font-display)' }}>1. Acceptance of Terms</h2>
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8', marginBottom: '32px' }}>
                    By accessing and using Toolsathi ("the Platform", "we", "us"), you agree to comply with and be bound by these Terms of Service. If you do not agree, please do not use the Platform.
                </p>

                <h2 style={{ fontSize: '2rem', marginBottom: '24px', fontFamily: 'var(--font-display)' }}>2. Digital Asset Licenses</h2>
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8', marginBottom: '32px' }}>
                    When you purchase an item on Toolsathi, you are acquiring a license to use that item, not ownership of the item itself. The scope of use is defined by the specific license type (e.g., Standard, Extended) purchased.
                </p>

                <h2 style={{ fontSize: '2rem', marginBottom: '24px', fontFamily: 'var(--font-display)' }}>3. Creator Obligations</h2>
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8', marginBottom: '32px' }}>
                    Creators warrant that they own all intellectual property rights for the items they upload. Toolsathi reserves the right to remove any content that violates copyright laws or our quality standards without prior notice.
                </p>
            </div>
        </div>
    );
}
