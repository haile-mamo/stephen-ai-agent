import { NextResponse } from "next/server";

export async function GET() {
  try {
    const res = await fetch("https://api.vapi.ai/call", {
      headers: {
        Authorization: `Bearer ${process.env.VAPI_PRIVATE_KEY}`,
      },
    });
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: "ጥሪዎችን ማምጣት አልተቻለም" }, { status: 500 });
  }
}