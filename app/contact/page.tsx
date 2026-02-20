import { Mail, MessageSquare, MapPin } from "lucide-react";

export default function ContactPage() {
    return (
        <div className="container" style={{ paddingTop: '120px', paddingBottom: '120px' }}>
            <div style={{ textAlign: 'center', marginBottom: '80px', maxWidth: '800px', margin: '0 auto 64px auto' }}>
                <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '16px', fontFamily: 'var(--font-display)' }}>
                    Get in <span className="text-gradient">Touch</span>
                </h1>
                <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                    Have a question about a product, your account, or partnering with us? Our team is here to help.
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 400px) 1fr', gap: '48px', maxWidth: '1000px', margin: '0 auto' }}>

                {/* Contact Info */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                    <div className="glass-panel" style={{ padding: '32px', borderRadius: 'var(--radius-lg)' }}>
                        <Mail className="text-accent" size={32} style={{ marginBottom: '16px' }} />
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>Email Support</h3>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>Our typical response time is under 4 hours during business days.</p>
                        <a href="mailto:support@toolsathi.com" style={{ color: 'var(--text-primary)', fontWeight: '600' }}>support@toolsathi.com</a>
                    </div>

                    <div className="glass-panel" style={{ padding: '32px', borderRadius: 'var(--radius-lg)' }}>
                        <MessageSquare className="text-success" size={32} style={{ marginBottom: '16px' }} />
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>Creator Partners</h3>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>Interested in becoming a top seller or exclusive partner?</p>
                        <a href="mailto:creators@toolsathi.com" style={{ color: 'var(--text-primary)', fontWeight: '600' }}>creators@toolsathi.com</a>
                    </div>

                    <div className="glass-panel" style={{ padding: '32px', borderRadius: 'var(--radius-lg)' }}>
                        <MapPin className="text-warning" size={32} style={{ marginBottom: '16px' }} />
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>Headquarters</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>San Francisco, CA<br />Remote First Company</p>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="glass-panel" style={{ padding: '48px', borderRadius: 'var(--radius-xl)' }}>
                    <h2 style={{ fontSize: '2rem', marginBottom: '32px', fontFamily: 'var(--font-display)' }}>Send a Message</h2>
                    <form style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <label style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>First Name</label>
                                <input type="text" style={{ padding: '12px 16px', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', color: 'var(--text-primary)' }} />
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <label style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Last Name</label>
                                <input type="text" style={{ padding: '12px 16px', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', color: 'var(--text-primary)' }} />
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <label style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Email Address</label>
                            <input type="email" style={{ padding: '12px 16px', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', color: 'var(--text-primary)' }} />
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <label style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Subject</label>
                            <select style={{ padding: '12px 16px', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', color: 'var(--text-primary)' }}>
                                <option>General Support</option>
                                <option>Billing & Refunds</option>
                                <option>Creator Help</option>
                                <option>Partnerships</option>
                            </select>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <label style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Message</label>
                            <textarea rows={5} style={{ padding: '12px 16px', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', color: 'var(--text-primary)', resize: 'vertical' }}></textarea>
                        </div>

                        <button type="button" className="btn-primary w-full" style={{ padding: '16px', fontSize: '1.125rem' }}>Send Message</button>
                    </form>
                </div>

            </div>
        </div>
    );
}
