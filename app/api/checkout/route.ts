import { NextResponse } from "next/server";
import Stripe from "stripe";

// የ Stripe ቁልፍን ከ Environment Variables እናገኛለን
const stripeKey = process.env.STRIPE_SECRET_KEY || "";

const stripe = new Stripe(stripeKey, {
  apiVersion: "2023-10-16" as any,
});

export async function POST() {
  // ቁልፉ ከሌለ ለተጠቃሚው ስህተት ያሳያል
  if (!stripeKey) {
    console.error("Missing STRIPE_SECRET_KEY");
    return NextResponse.json({ error: "Stripe Key is missing" }, { status: 500 });
  }

  // የዌብሳይቱን ሊንክ በትክክል እንዲያገኝ እናደርጋለን
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://retell-dashboard-livid.vercel.app";

  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: "Stephen's AI Credits",
              description: "Purchase credits for Stephen's AI voice calls",
            },
            unit_amount: 1000, // $10.00 (በ ሳንቲም/Cents ስለሚቆጠር)
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      // ክፍያው ሲሳካ ወይም ሲሰረዝ ተመልሶ የሚመጣበት ሊንክ
      success_url: `${baseUrl}/dashboard?success=true`,
      cancel_url: `${baseUrl}/dashboard?canceled=true`,
    });

    // የ Stripe Checkout ሊንክን ለ Front-end እንልካለን
    return NextResponse.json({ url: session.url });
  } catch (error: any) {
    console.error("Stripe Checkout Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error", details: error.message },
      { status: 500 }
    );
  }
}