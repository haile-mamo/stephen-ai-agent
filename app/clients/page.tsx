"use client";

import { useState, useEffect } from "react";
import { supabase } from "../../lib/supabase"; // ፋይሉ ያለበትን መንገድ ያረጋግጡ
import Link from "next/link";

export default function ClientsPage() {
  const [clients, setClients] = useState<any[]>([]);
  const [businessName, setBusinessName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);

  // ደንበኞችን ከ Supabase ለማምጣት
  async function fetchClients() {
    setLoading(true);
    const { data, error } = await supabase
      .from("clients")
      .select("*")
      .order("id", { ascending: false });

    if (!error) {
      setClients(data || []);
    }
    setLoading(false);
  }

  useEffect(() => {
    fetchClients();
  }, []);

  // አዲስ ደንበኛ ለመመዝገብ
  const addClient = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase
      .from("clients")
      .insert([{ business_name: businessName, email: email }]);

    if (error) {
      alert("Error: " + error.message);
    } else {
      setBusinessName("");
      setEmail("");
      fetchClients(); // ዝርዝሩን ለማደስ
    }
  };

  return (
    <div className="p-8 max-w-5xl mx-auto text-black bg-gray-50 min-h-screen">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-extrabold text-blue-700">Stephen's Client Manager</h1>
        <p className="text-gray-500 mt-2">Manage your businesses and their AI agents.</p>
      </header>

      {/* ደንበኛ መመዝገቢያ ቅጽ */}
      <form onSubmit={addClient} className="bg-white p-8 rounded-3xl shadow-xl mb-12 border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold mb-2 ml-1 text-gray-700">Business Name</label>
            <input
              type="text"
              placeholder="e.g. Abyssinia Hotel"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              className="w-full p-4 border-2 rounded-2xl outline-none focus:border-blue-500 bg-gray-50 transition-all text-black"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2 ml-1 text-gray-700">Email Address</label>
            <input
              type="email"
              placeholder="hotel@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-4 border-2 rounded-2xl outline-none focus:border-blue-500 bg-gray-50 transition-all text-black"
              required
            />
          </div>
        </div>
        <button
          type="submit"
          className="mt-8 w-full bg-blue-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 hover:shadow-lg active:scale-[0.98] transition-all"
        >
          + Create New Client
        </button>
      </form>

      {/* የተመዘገቡ ደንበኞች ዝርዝር */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {loading ? (
          <div className="col-span-full text-center py-10 text-gray-400 animate-pulse">Loading clients...</div>
        ) : clients.length === 0 ? (
          <div className="col-span-full text-center py-10 text-gray-400">No clients registered yet.</div>
        ) : (
          clients.map((client) => (
            <div 
              key={client.id} 
              className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-2xl hover:-translate-y-1 transition-all group"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="h-12 w-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 font-bold text-xl">
                  {client.business_name[0]}
                </div>
                <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full">Active</span>
              </div>
              
              <h3 className="text-xl font-bold text-gray-800 mb-1">{client.business_name}</h3>
              <p className="text-gray-500 text-sm mb-6">{client.email}</p>
              
              <Link 
                href={`/clients/${client.id}`}
                className="flex items-center justify-center w-full bg-gray-900 text-white py-3 rounded-xl font-bold hover:bg-blue-600 transition-colors"
              >
                Configure AI Agent →
              </Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
}