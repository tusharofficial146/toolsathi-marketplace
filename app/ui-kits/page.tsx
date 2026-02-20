import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";

export default function UIKitsPage() {
    return (
        <div className="container" style={{ paddingTop: '160px', paddingBottom: '120px', minHeight: '80vh' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
                <Layers size={64} className="text-accent" style={{ margin: '0 auto 24px auto' }} />
                <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '24px', fontFamily: 'var(--font-display)' }}>
                    Beautiful <span className="text-gradient">UI Systems</span>
                </h1>
                <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '40px', lineHeight: '1.6' }}>
                    Stop reinventing the wheel. Speed up your design and development process with comprehensive, accessible, and customizable UI kits.
                </p>
                <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Link href="/browse" className="btn-primary" style={{ padding: '16px 32px', fontSize: '1.125rem' }}>
                        View UI Kits <ArrowRight size={20} />
                    </Link>
                </div>
            </div>
        </div>
    );
}
