"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // ዌብሳይቱ እንደተከፈተ ወደ /login ይልከዋል
    router.push("/login");
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-white text-black font-sans">
      <p className="animate-pulse">Loading...</p>
    </div>
  );
}