import Link from "next/link";
import "./Footer.css";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <Link href="/" className="logo">
                            Toolsathi<span className="text-gradient">.</span>
                        </Link>
                        <p className="footer-bio">
                            The premier digital marketplace for production-ready website templates and autonomous AI agents. Built for developers, designers, and founders.
                        </p>
                    </div>

                    <div className="footer-links-group">
                        <h4 className="footer-heading">Products</h4>
                        <Link href="/templates" className="footer-link">Website Templates</Link>
                        <Link href="/agents" className="footer-link">AI Agents</Link>
                        <Link href="/ui-kits" className="footer-link">UI Systems</Link>
                        <Link href="/pricing" className="footer-link">Pricing</Link>
                    </div>

                    <div className="footer-links-group">
                        <h4 className="footer-heading">Company</h4>
                        <Link href="/about" className="footer-link">About Us</Link>
                        <Link href="/creators" className="footer-link">Become a Creator</Link>
                        <Link href="/blog" className="footer-link">Blog</Link>
                        <Link href="/contact" className="footer-link">Contact</Link>
                    </div>

                    <div className="footer-links-group">
                        <h4 className="footer-heading">Legal</h4>
                        <Link href="/terms" className="footer-link">Terms of Service</Link>
                        <Link href="/privacy" className="footer-link">Privacy Policy</Link>
                        <Link href="/licenses" className="footer-link">License Details</Link>
                        <Link href="/refunds" className="footer-link">Refund Policy</Link>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p className="copyright">
                        &copy; {currentYear} Toolsathi Marketplace. All rights reserved.
                    </p>
                    <div className="social-links">
                        <a href="#" aria-label="Twitter">Twitter</a>
                        <a href="#" aria-label="GitHub">GitHub</a>
                        <a href="#" aria-label="Discord">Discord</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
