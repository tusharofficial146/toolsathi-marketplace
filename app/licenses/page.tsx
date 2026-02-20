export default function LicensesPage() {
    return (
        <div className="container" style={{ paddingTop: '120px', paddingBottom: '120px', maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ marginBottom: '64px' }}>
                <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '16px', fontFamily: 'var(--font-display)' }}>
                    <span className="text-gradient">License</span> Details
                </h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem' }}>Understanding your rights to use Toolsathi assets.</p>
            </div>

            <div className="prose">
                <h2 style={{ fontSize: '2rem', marginBottom: '24px', fontFamily: 'var(--font-display)' }}>Standard License</h2>
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8', marginBottom: '32px' }}>
                    The Standard License allows you to use the purchased digital asset (template, UI kit, or AI agent) for a single personal or commercial project for yourself or one client. You cannot redistribute or resell the asset as a standalone product.
                </p>

                <h2 style={{ fontSize: '2rem', marginBottom: '24px', fontFamily: 'var(--font-display)' }}>Extended License</h2>
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8', marginBottom: '32px' }}>
                    The Extended License allows you to use the asset in an unlimited number of projects. You can integrate the asset into a larger commercial product (like a SaaS platform) where the end-user is charged, but you still cannot resell the asset in its original, raw form.
                </p>

                <h2 style={{ fontSize: '2rem', marginBottom: '24px', fontFamily: 'var(--font-display)' }}>Free License</h2>
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8', marginBottom: '32px' }}>
                    Items marked as "Free" require attribution unless otherwise specified by the creator.
                </p>
            </div>
        </div>
    );
}
