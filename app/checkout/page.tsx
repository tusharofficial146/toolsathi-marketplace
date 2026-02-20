"use client";

import { useState } from "react";
import Link from "next/link";
import { ShieldCheck, CreditCard, ShoppingCart, Lock } from "lucide-react";
import { loadRazorpay } from "@/lib/razorpay";
import "./Checkout.css";

// Mock Cart Data
const CART_ITEM = {
    id: 1,
    title: "SaaS Starter Kit Pro - Next.js & Stripe",
    creator: "Alex Design Labs",
    price: 49,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=300&q=80"
};

export default function CheckoutPage() {
    const [isProcessing, setIsProcessing] = useState(false);

    const handlePayment = async () => {
        setIsProcessing(true);

        const res = await loadRazorpay();
        if (!res) {
            alert("Razorpay SDK failed to load. Are you online?");
            setIsProcessing(false);
            return;
        }

        try {
            const data = await fetch("/api/razorpay/create-order", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ amount: CART_ITEM.price })
            }).then((t) => t.json());

            if (!data.order) {
                alert("Server error. Please try again.");
                setIsProcessing(false);
                return;
            }

            const options = {
                key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "mock_key_id",
                amount: data.order.amount,
                currency: data.order.currency,
                name: "Toolsathi Marketplace",
                description: `Purchase: ${CART_ITEM.title}`,
                order_id: data.order.id,
                handler: function (response: any) {
                    // Usually you'd verify this signature on the server via webhook
                    alert(`Payment successful! Payment ID: ${response.razorpay_payment_id}`);
                    setIsProcessing(false);
                },
                prefill: {
                    name: "John Doe",
                    email: "john@example.com",
                    contact: "9999999999"
                },
                theme: {
                    color: "#3b82f6"
                }
            };

            const paymentObject = new (window as any).Razorpay(options);
            paymentObject.on("payment.failed", function (response: any) {
                alert("Payment Failed");
                setIsProcessing(false);
            });
            paymentObject.open();

        } catch (error) {
            console.error(error);
            setIsProcessing(false);
        }
    };

    return (
        <div className="checkout-page container">
            <div className="checkout-layout">

                {/* Left: Billing Info & Payment Method */}
                <div className="checkout-main">
                    <h1 className="checkout-title">Secure Checkout</h1>
                    <p className="checkout-subtitle">Complete your purchase securely.</p>

                    <div className="checkout-section">
                        <h2 className="section-title">Billing Details</h2>
                        <form className="billing-form">
                            <div className="form-row">
                                <div className="form-group flex-1">
                                    <label>First Name</label>
                                    <input type="text" placeholder="John" className="checkout-input" />
                                </div>
                                <div className="form-group flex-1">
                                    <label>Last Name</label>
                                    <input type="text" placeholder="Doe" className="checkout-input" />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Email Address</label>
                                <input type="email" placeholder="john@example.com" className="checkout-input" />
                            </div>
                            <div className="form-group">
                                <label>Country / Region</label>
                                <select className="checkout-input">
                                    <option>United States</option>
                                    <option>India</option>
                                    <option>United Kingdom</option>
                                    <option>Canada</option>
                                </select>
                            </div>
                        </form>
                    </div>

                    <div className="checkout-section mt-xl">
                        <h2 className="section-title">Payment Method</h2>

                        <div className="payment-options">
                            <div className="payment-option selected">
                                <div className="option-header">
                                    <input type="radio" checked readOnly />
                                    <div className="option-labels">
                                        <span className="method-name">Razorpay</span>
                                        <span className="method-desc">Pay Securely via UPI, Cards, NetBanking</span>
                                    </div>
                                    <CreditCard className="text-accent" />
                                </div>
                            </div>
                        </div>

                        <p className="security-notice mt-md">
                            <Lock size={14} /> Your payment information is encrypted and securely processed by Razorpay. Toolsathi does not store your card details.
                        </p>
                    </div>
                </div>

                {/* Right: Order Summary */}
                <aside className="checkout-sidebar">
                    <div className="order-summary-card glass-panel">
                        <h3 className="summary-title">Order Summary</h3>

                        <div className="cart-item">
                            <div className="item-image-wrapper">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={CART_ITEM.image} alt={CART_ITEM.title} />
                            </div>
                            <div className="item-details">
                                <h4 className="item-title">{CART_ITEM.title}</h4>
                                <div className="item-creator">by {CART_ITEM.creator}</div>
                                <div className="item-price">${CART_ITEM.price}</div>
                            </div>
                        </div>

                        <div className="summary-section">
                            <div className="summary-row">
                                <span>Subtotal</span>
                                <span>${CART_ITEM.price.toFixed(2)}</span>
                            </div>
                            <div className="summary-row">
                                <span>Tax (0%)</span>
                                <span>$0.00</span>
                            </div>
                        </div>

                        <div className="summary-total">
                            <span>Total</span>
                            <span>${CART_ITEM.price.toFixed(2)}</span>
                        </div>

                        <button
                            className="btn-primary w-full pay-btn"
                            onClick={handlePayment}
                            disabled={isProcessing}
                        >
                            {isProcessing ? "Processing..." : `Pay $${CART_ITEM.price.toFixed(2)} Securely`}
                        </button>
                        <div className="money-back">
                            <ShieldCheck size={16} className="text-success" />
                            <span>14-Day Money Back Guarantee</span>
                        </div>
                    </div>
                </aside>

            </div>
        </div>
    );
}
