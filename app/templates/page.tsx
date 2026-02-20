import Link from "next/link";
import { ArrowRight, LayoutTemplate } from "lucide-react";

export default function TemplatesPage() {
    return (
        <div className="container" style={{ paddingTop: '160px', paddingBottom: '120px', minHeight: '80vh' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
                <LayoutTemplate size={64} className="text-accent" style={{ margin: '0 auto 24px auto' }} />
                <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '24px', fontFamily: 'var(--font-display)' }}>
                    Premium Website <span className="text-gradient">Templates</span>
                </h1>
                <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '40px', lineHeight: '1.6' }}>
                    Launch your next project 10x faster. Browse our collection of meticulously crafted, SEO-optimized, and production-ready Next.js and React templates.
                </p>
                <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Link href="/browse" className="btn-primary" style={{ padding: '16px 32px', fontSize: '1.125rem' }}>
                        Browse Templates <ArrowRight size={20} />
                    </Link>
                    <Link href="/creators" className="btn-secondary" style={{ padding: '16px 32px', fontSize: '1.125rem' }}>
                        Sell Your Templates
                    </Link>
                </div>
            </div>
        </div>
    );
}
