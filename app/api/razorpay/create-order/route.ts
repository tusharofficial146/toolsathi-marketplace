import { NextResponse } from "next/server";
import Razorpay from "razorpay";

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID as string || "mock_key_id",
    key_secret: process.env.RAZORPAY_KEY_SECRET as string || "mock_key_secret",
});

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { amount, currency = "USD", receipt } = body;

        if (!amount) {
            return NextResponse.json({ error: "Amount is required" }, { status: 400 });
        }

        const options = {
            amount: Math.round(amount * 100), // Convert to smallest currency unit (e.g., cents/paise)
            currency,
            receipt: receipt || `receipt_${Date.now()}`,
        };

        const order = await razorpay.orders.create(options);
        return NextResponse.json({ order }, { status: 200 });
    } catch (error: any) {
        console.error("Razorpay Order Creation Error:", error);
        return NextResponse.json({ error: error.message || "Something went wrong" }, { status: 500 });
    }
}
