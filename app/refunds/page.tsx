export default function RefundsPage() {
    return (
        <div className="container" style={{ paddingTop: '120px', paddingBottom: '120px', maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ marginBottom: '64px' }}>
                <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '16px', fontFamily: 'var(--font-display)' }}>
                    Refund <span className="text-gradient">Policy</span>
                </h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem' }}>Our 14-Day Money Back Guarantee.</p>
            </div>

            <div className="prose">
                <h2 style={{ fontSize: '2rem', marginBottom: '24px', fontFamily: 'var(--font-display)' }}>Digital Asset Refunds</h2>
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8', marginBottom: '32px' }}>
                    Due to the nature of digital products, refunds are evaluated on a case-by-case basis. We offer a conditional 14-day refund policy for all assets purchased on Toolsathi.
                </p>

                <h2 style={{ fontSize: '2rem', marginBottom: '24px', fontFamily: 'var(--font-display)' }}>Eligible Situations</h2>
                <ul style={{ color: 'var(--text-secondary)', lineHeight: '1.8', marginBottom: '32px', paddingLeft: '24px' }}>
                    <li>The product does not function as described and demonstrated in the live preview.</li>
                    <li>The product has a critical security flaw or bug that the creator is unable or unwilling to fix.</li>
                    <li>You were double-charged for the same item.</li>
                </ul>

                <h2 style={{ fontSize: '2rem', marginBottom: '24px', fontFamily: 'var(--font-display)' }}>Ineligible Situations</h2>
                <ul style={{ color: 'var(--text-secondary)', lineHeight: '1.8', marginBottom: '32px', paddingLeft: '24px' }}>
                    <li>You changed your mind after downloading the product.</li>
                    <li>You do not have the technical expertise required to use the product.</li>
                    <li>You bought the item by mistake.</li>
                </ul>

                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8', marginTop: '48px', fontStyle: 'italic' }}>
                    To request a refund, please contact support@toolsathi.com within 14 days of your purchase with your order ID.
                </p>
            </div>
        </div>
    );
}
