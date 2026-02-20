import { NextResponse } from "next/server";
import crypto from "crypto";

export async function POST(req: Request) {
    try {
        const body = await req.text();
        const signature = req.headers.get("x-razorpay-signature");

        // Validate signature
        const expectedSignature = crypto
            .createHmac("sha256", process.env.RAZORPAY_WEBHOOK_SECRET || "mock_webhook_secret")
            .update(body)
            .digest("hex");

        if (expectedSignature !== signature) {
            return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
        }

        const event = JSON.parse(body);

        // Handle different Razorpay events here
        if (event.event === "payment.captured") {
            // e.g., Update Firestore user document with purchased item
            console.log("Payment successfully captured", event.payload.payment.entity);
        }

        return NextResponse.json({ status: "ok" }, { status: 200 });
    } catch (error: any) {
        console.error("Webhook processing error:", error);
        return NextResponse.json({ error: error.message || "Webhook processing failed" }, { status: 500 });
    }
}
