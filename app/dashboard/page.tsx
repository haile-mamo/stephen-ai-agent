"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Vapi from "@vapi-ai/web";

// 1. Initialize Vapi with your Public Key
const vapi = new Vapi("5b3e50be-a3cd-45dc-becb-57314d75e613");

function DashboardContent() {
  const [calls, setCalls] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCalling, setIsCalling] = useState(false);
  const searchParams = useSearchParams();
  
  const isSuccess = searchParams.get("success") === "true";
  const balance = isSuccess ? "$10.00" : "$0.00";

  useEffect(() => {
    async function fetchCalls() {
      try {
        const res = await fetch("/api/calls");
        const data = await res.json();
        setCalls(Array.isArray(data) ? data.slice(0, 5) : []);
      } catch (error) {
        console.error("Failed to fetch history:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchCalls();
  }, []);

  const handleCall = async () => {
    if (isCalling) {
      vapi.stop();
      setIsCalling(false);
      return;
    }

    setIsCalling(true);
    try {
      await vapi.start("a49e1c21-ca0e-410a-b23e-bdd41941cc1e"); 
      vapi.on("call-end", () => setIsCalling(false));
      vapi.on("error", (err) => {
        console.error("Vapi Error:", err);
        setIsCalling(false);
      });
    } catch (err) {
      console.error("Connection failed:", err);
      setIsCalling(false);
    }
  };

  const handleCheckout = async () => {
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });
      const data = await res.json();
      if (data.url) window.location.href = data.url; 
    } catch (error) {
      alert("Checkout error. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] p-6 md:p-12 font-sans text-slate-900">
      <div className="max-w-6xl mx-auto">
        
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <div>
            <h1 className="text-4xl font-black tracking-tight text-slate-800">AI Dashboard</h1>
            <p className="text-slate-500 mt-2 text-lg">Manage your voice assistant</p>
          </div>
          
          <div className="mt-6 md:mt-0 bg-blue-50 p-6 rounded-2xl border border-blue-100 min-w-[240px] text-right">
            <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-1">Available Credits</p>
            <p className={`text-4xl font-black ${isSuccess ? 'text-green-600' : 'text-slate-800'}`}>
              {balance}
            </p>
            <button onClick={handleCheckout} className="mt-4 w-full bg-blue-600 text-white text-sm py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg">
              Add $10.00 Credits
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 bg-white p-10 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
            <h2 className="text-xl font-bold self-start mb-6 text-slate-800">Voice Assistant</h2>
            <div className={`w-32 h-32 bg-slate-900 rounded-full flex items-center justify-center text-white text-5xl font-black mb-6 shadow-2xl ${isCalling ? 'animate-pulse bg-red-500' : ''}`}>
              {isCalling ? "●" : "AI"}
            </div>
            <button onClick={handleCall} className={`w-full py-5 rounded-2xl font-black text-lg transition-all ${isCalling ? "bg-red-500 text-white" : "bg-slate-900 text-white"}`}>
              {isCalling ? "END SESSION" : "START CALL"}
            </button>
          </div>

          <div className="lg:col-span-2 bg-white p-10 rounded-3xl shadow-sm border border-slate-100">
            <h2 className="text-xl font-bold mb-6 text-slate-800">Call History</h2>
            <div className="overflow-hidden rounded-2xl border border-slate-50">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-bold">
                  <tr>
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4">Duration</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {loading ? (
                    <tr><td colSpan={3} className="text-center py-20 animate-pulse">Loading history...</td></tr>
                  ) : calls.length > 0 ? (
                    calls.map((call) => (
                      <tr key={call.id} className="hover:bg-slate-50">
                        <td className="px-6 py-5 text-sm">{new Date(call.createdAt).toLocaleDateString()}</td>
                        <td className="px-6 py-5 text-sm font-bold">{Math.floor(call.duration || 0)}s</td>
                        <td className="px-6 py-5"><span className="bg-green-50 text-green-600 px-3 py-1 rounded-full text-[10px] font-black uppercase">{call.status}</span></td>
                      </tr>
                    ))
                  ) : (
                    <tr><td colSpan={3} className="text-center py-20 italic text-slate-400">No calls recorded yet.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <Suspense fallback={<div>Loading Dashboard...</div>}>
      <DashboardContent />
    </Suspense>
  );
}