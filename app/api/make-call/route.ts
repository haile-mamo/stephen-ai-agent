import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const { phoneNumber, assistantId } = await request.json();
  const provider = process.env.VOICE_PROVIDER;
  const apiKey = provider === 'retell' ? process.env.RETELL_API_KEY : process.env.VAPI_PRIVATE_KEY;

  try {
    // Retell ከሆነ የራሱ Endpoint አለው፣ Vapi ከሆነም የራሱ
    const url = provider === 'retell' 
      ? 'https://api.retellai.com/create-phone-call' 
      : 'https://api.vapi.ai/call/phone';

    const body = provider === 'retell' 
      ? { from_number: process.env.FROM_NUMBER, to_number: phoneNumber, agent_id: assistantId }
      : { customer: { number: phoneNumber }, assistantId: assistantId };

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'ጥሪው አልተሳካም' }, { status: 500 });
  }
}