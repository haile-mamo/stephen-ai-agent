import { NextResponse } from 'next/server';

export async function GET() {
  const provider = process.env.VOICE_PROVIDER; // 'retell' ወይም 'vapi'
  
  // እንደ ምርጫው API Key እና URL ይቀያየራል
  const apiKey = provider === 'retell' 
    ? process.env.RETELL_API_KEY 
    : process.env.VAPI_PRIVATE_KEY;

  const url = provider === 'retell' 
    ? 'https://api.retellai.com/list-agents' 
    : 'https://api.vapi.ai/assistant';

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
    });

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'ግንኙነት ተቋርጧል' }, { status: 500 });
  }
}