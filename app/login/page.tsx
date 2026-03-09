"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/dashboard");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f8fafc] text-slate-900 font-sans">
      <div className="w-full max-w-md p-10 space-y-8 bg-white rounded-3xl shadow-2xl border border-slate-100">
        <div className="text-center space-y-2">
          <h2 className="text-4xl font-black tracking-tight text-blue-600 uppercase">Stephen's AI</h2>
          <p className="text-slate-500 font-semibold text-sm">Advanced Voice Intelligence for Business Automation</p>
        </div>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Account Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-5 py-4 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all bg-slate-50/50" 
              placeholder="admin@stephen-ai.com"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Security Key</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-5 py-4 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all bg-slate-50/50" 
              placeholder="••••••••"
              required
            />
          </div>

          <button 
            type="submit" 
            className="w-full py-4 font-black text-white bg-slate-900 rounded-2xl hover:bg-blue-600 active:scale-[0.98] transition-all shadow-xl text-lg uppercase tracking-tight"
          >
            Access Dashboard
          </button>
        </form>

        <div className="pt-6 border-t border-slate-50 text-center">
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">
            System Secured by Vapi & Stripe Infrastructure
          </p>
        </div>
      </div>
    </div>
  );
}