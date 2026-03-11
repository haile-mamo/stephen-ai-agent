import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    // Vapi ጥሪ ሲጀምር 'assistant-request' የሚል መልዕክት ይልካል
    if (body.message?.type === 'assistant-request') {
      const assistantId = body.message.assistantId;

      // ከ Supabase ላይ የዚህን አሲስታንት መረጃ መፈለግ
      const { data: client, error } = await supabase
        .from('clients')
        .select('system_prompt, business_name')
        .eq('retell_agent_id', assistantId) // 'retell_agent_id' በሚለው አምድ ውስጥ የ Vapi ID ካለ
        .single();

      if (error || !client) {
        console.error("Client not found for Assistant ID:", assistantId);
        return NextResponse.json({ error: "Client not found" }, { status: 404 });
      }

      // Vapi አሁን በደንበኛው ፕሮምፕት እንዲያወራ ትዕዛዝ መስጠት
      return NextResponse.json({
        assistant: {
          model: {
            messages: [
              {
                role: "system",
                content: client.system_prompt
              }
            ]
          },
          name: client.business_name
        }
      });
    }

    return NextResponse.json({ status: "ok" });
  } catch (err) {
    console.error("Vapi Webhook Error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}