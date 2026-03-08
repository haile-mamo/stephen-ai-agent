"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // አሁን ምንም አይነት ኢሜይል እና ፓስወርድ ቢገባ ቀጥታ ያስገባል
    router.push("/dashboard");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 text-black font-sans">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-2xl border border-gray-200">
        <div className="space-y-2 text-center">
          <h2 className="text-3xl font-extrabold text-blue-600">Retell Portal</h2>
          <p className="text-gray-500 text-sm">Welcome back! Please login to your account.</p>
        </div>
        
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Email Address</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-blue-500 transition-all" 
              placeholder="Enter your email"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-blue-500 transition-all" 
              placeholder="Any password works"
              required
            />
          </div>
          <button 
            type="submit" 
            className="w-full py-3 font-bold text-white bg-blue-600 rounded-md hover:bg-blue-700 active:scale-[0.98] transition-all shadow-lg shadow-blue-200"
          >
            Login
          </button>
        </form>
        <p className="text-center text-xs text-gray-400">
          Secure access for Stephen's Retell Clients
        </p>
      </div>
    </div>
  );
}