import Link from "next/link";
import { ArrowRight } from "lucide-react";

const POSTS = [
    {
        id: 1,
        title: "How to Choose the Right Next.js Template for Your SaaS",
        excerpt: "A comprehensive guide to evaluating code quality, SEO readiness, and scalability when purchasing a boilerplate.",
        category: "Development",
        date: "Oct 24, 2024",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 2,
        title: "10 AI Agents That Will Automate Your Customer Support",
        excerpt: "Discover the top-rated AI agents on Toolsathi that can reduce your support ticket volume by up to 70%.",
        category: "AI & Automation",
        date: "Oct 20, 2024",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 3,
        title: "Creator Spotlight: Behind the Top Selling UI Kit",
        excerpt: "An interview with Alex Design Labs on how they engineered a UI kit that generated $100k in its first month.",
        category: "Creator Stories",
        date: "Oct 15, 2024",
        image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80"
    }
];

export default function BlogPage() {
    return (
        <div className="container" style={{ paddingTop: '120px', paddingBottom: '120px' }}>
            <div style={{ textAlign: 'center', marginBottom: '80px', maxWidth: '800px', margin: '0 auto 80px auto' }}>
                <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '16px', fontFamily: 'var(--font-display)' }}>
                    Toolsathi <span className="text-gradient">Blog</span>
                </h1>
                <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                    Insights, tutorials, and stories from the world's leading community of creators and developers.
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '32px' }}>
                {POSTS.map((post) => (
                    <div key={post.id} className="glass-panel" style={{ borderRadius: 'var(--radius-xl)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                        <div style={{ height: '240px', width: '100%', position: 'relative' }}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={post.image} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            <div style={{ position: 'absolute', top: '16px', left: '16px', background: 'rgba(10,10,10,0.8)', backdropFilter: 'blur(8px)', padding: '4px 12px', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-primary)' }}>
                                {post.category}
                            </div>
                        </div>
                        <div style={{ padding: '32px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                            <div style={{ fontSize: '0.875rem', color: 'var(--text-tertiary)', marginBottom: '12px' }}>{post.date}</div>
                            <h2 style={{ fontSize: '1.5rem', marginBottom: '16px', lineHeight: '1.4' }}>{post.title}</h2>
                            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '24px', flex: 1 }}>{post.excerpt}</p>
                            <Link href="#" className="text-accent" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '600' }}>
                                Read Article <ArrowRight size={16} />
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
