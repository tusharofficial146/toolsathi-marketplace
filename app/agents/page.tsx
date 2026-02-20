import Link from "next/link";
import { ArrowRight, Bot } from "lucide-react";

export default function AgentsPage() {
    return (
        <div className="container" style={{ paddingTop: '160px', paddingBottom: '120px', minHeight: '80vh' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
                <Bot size={64} className="text-accent" style={{ margin: '0 auto 24px auto' }} />
                <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '24px', fontFamily: 'var(--font-display)' }}>
                    Autonomous <span className="text-gradient">AI Agents</span>
                </h1>
                <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '40px', lineHeight: '1.6' }}>
                    Automate your workflows with state-of-the-art AI agents. From customer support to data analysis, find the perfect pre-trained agent for your business.
                </p>
                <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Link href="/browse" className="btn-primary" style={{ padding: '16px 32px', fontSize: '1.125rem' }}>
                        Explore AI Agents <ArrowRight size={20} />
                    </Link>
                </div>
            </div>
        </div>
    );
}
