"use client";

import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();

  const calls = [
    { id: 1, customer: "Robert Smith", duration: "5:20", status: "Completed", sentiment: "Positive" },
    { id: 2, customer: "Sarah Jenkins", duration: "2:45", status: "Completed", sentiment: "Neutral" },
    { id: 3, customer: "John Doe", duration: "0:15", status: "Failed", sentiment: "N/A" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-8 text-black font-sans">
      <nav className="flex justify-between items-center mb-8 bg-white p-6 rounded-lg shadow-sm">
        <h1 className="text-2xl font-bold text-blue-600 tracking-tight">Retell Analytics</h1>
        <button 
          onClick={() => router.push("/")}
          className="px-4 py-2 border border-red-500 text-red-500 rounded-md hover:bg-red-50 transition font-medium"
        >
          Logout
        </button>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <p className="text-gray-500 text-sm font-medium uppercase tracking-wider">Total Calls</p>
          <p className="text-3xl font-bold mt-1 text-blue-900">1,284</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <p className="text-gray-500 text-sm font-medium uppercase tracking-wider">Total Minutes</p>
          <p className="text-3xl font-bold mt-1 text-green-600">450 min</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <p className="text-gray-500 text-sm font-medium uppercase tracking-wider">Missed Calls</p>
          <p className="text-3xl font-bold mt-1 text-red-500">12</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-lg font-bold">Recent Calls</h3>
        </div>
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-4 text-sm font-semibold text-gray-600">Customer</th>
              <th className="p-4 text-sm font-semibold text-gray-600">Duration</th>
              <th className="p-4 text-sm font-semibold text-gray-600">Status</th>
              <th className="p-4 text-sm font-semibold text-gray-600">Sentiment</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {calls.map((call) => (
              <tr key={call.id} className="hover:bg-gray-50 transition">
                <td className="p-4 text-sm font-medium">{call.customer}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${call.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {call.status}
                  </span>
                </td>
                <td className="p-4 text-sm text-gray-600">{call.sentiment}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}