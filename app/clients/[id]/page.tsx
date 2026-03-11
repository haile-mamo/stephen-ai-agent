// input ያለበት ቦታ ላይ እንዲህ ቀይረው
<div>
  <label className="block text-lg font-bold mb-3 text-gray-800">Vapi Assistant ID</label>
  <input
    type="text"
    value={retellAgentId} // ስሙን መቀየር ትችላለህ ግን ዳታቤዝህ ላይ ያለው ይሄ ከሆነ ይቆይ
    onChange={(e) => setRetellAgentId(e.target.value)}
    className="w-full p-4 border-2 rounded-2xl outline-none focus:border-blue-500"
    placeholder="vapi-assistant-uuid-here..."
  />
</div>