"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, User as UserIcon, Eye, EyeOff, ArrowRight } from "lucide-react";
import "../../components/auth/Auth.css";

import { createUserWithEmailAndPassword, updateProfile, signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase/config";

export default function SignupPage() {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);
    const [role, setRole] = useState<"buyer" | "seller">("buyer");

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        if (password.length < 8) {
            setError("Password must be at least 8 characters long.");
            return;
        }

        setLoading(true);

        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            await updateProfile(user, { displayName: name });

            await setDoc(doc(db, "users", user.uid), {
                uid: user.uid,
                email: user.email,
                displayName: name,
                photoURL: null,
                role: role,
                createdAt: new Date().toISOString(),
                purchasedItems: [],
                wishlist: []
            });

            router.push(role === "seller" ? "/dashboard/seller" : "/dashboard/buyer");
        } catch (err: any) {
            setError(err.message || "Failed to create account");
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleSignup = async () => {
        setError("");
        setLoading(true);
        const provider = new GoogleAuthProvider();

        try {
            const result = await signInWithPopup(auth, provider);
            const user = result.user;

            const userDocRef = doc(db, "users", user.uid);
            const userDocSnap = await getDoc(userDocRef);

            if (!userDocSnap.exists()) {
                await setDoc(userDocRef, {
                    uid: user.uid,
                    email: user.email,
                    displayName: user.displayName,
                    photoURL: user.photoURL,
                    role: role,
                    createdAt: new Date().toISOString(),
                    purchasedItems: [],
                    wishlist: []
                });
            }
            // Route based on role recorded (or updated if user existed, we might want to preserve their actual role)
            const activeRole = userDocSnap.exists() ? userDocSnap.data().role : role;
            router.push(activeRole === "seller" ? "/dashboard/seller" : "/dashboard/buyer");
        } catch (err: any) {
            setError(err.message || "Failed to sign up with Google");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page container">
            <div className="auth-container glass-panel">
                <div className="auth-header">
                    <Link href="/" className="logo">
                        Toolsathi<span className="text-gradient">.</span>
                    </Link>
                    <h1 className="auth-title">Create an Account</h1>
                    <p className="auth-subtitle">Join thousands of creators and developers.</p>
                </div>

                <div className="role-selector">
                    <button
                        className={`role-btn ${role === 'buyer' ? 'active' : ''}`}
                        onClick={() => setRole('buyer')}
                    >
                        I'm a Buyer
                    </button>
                    <button
                        className={`role-btn ${role === 'seller' ? 'active' : ''}`}
                        onClick={() => setRole('seller')}
                    >
                        I'm a Creator / Seller
                    </button>
                </div>

                <form className="auth-form" onSubmit={handleSignup}>
                    {error && <div className="auth-error text-center mb-md" style={{ color: 'var(--accent-primary)', fontSize: '0.875rem' }}>{error}</div>}
                    <div className="form-group">
                        <label htmlFor="name">Full Name</label>
                        <div className="input-wrapper">
                            <UserIcon className="input-icon" size={18} />
                            <input
                                type="text"
                                id="name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="John Doe"
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <div className="input-wrapper">
                            <Mail className="input-icon" size={18} />
                            <input
                                type="email"
                                id="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@example.com"
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <div className="input-wrapper">
                            <Lock className="input-icon" size={18} />
                            <input
                                type={showPassword ? "text" : "password"}
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                required
                            />
                            <button
                                type="button"
                                className="toggle-password"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                        <p className="password-hint">Must be at least 8 characters long.</p>
                    </div>

                    <button type="submit" className="btn-primary auth-submit" disabled={loading}>
                        {loading ? "Creating Account..." : <><>Create Account</> <ArrowRight size={18} /></>}
                    </button>
                </form>

                <div className="auth-divider">
                    <span>OR</span>
                </div>

                <button type="button" className="btn-secondary oauth-btn" onClick={handleGoogleSignup} disabled={loading}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" width="20" height="20" />
                    Sign up with Google
                </button>

                <p className="auth-footer text-center mt-md text-sm text-tertiary">
                    By signing up, you agree to our <Link href="/terms">Terms of Service</Link> and <Link href="/privacy">Privacy Policy</Link>.
                </p>
                <p className="auth-footer mt-md">
                    Already have an account? <Link href="/login" className="text-accent">Log in</Link>
                </p>
            </div>
        </div>
    );
}
