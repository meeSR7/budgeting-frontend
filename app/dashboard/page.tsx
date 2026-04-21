'use client';

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { getToken } from "@/app/lib/auth";
import toast from "react-hot-toast";

    export default function DashboardPage() {

    const router = useRouter();
    useEffect(() => {
        const token = getToken();
        if (!token) {
            router.replace("/login");
            toast.error("Please log in to access the dashboard.");
        }
    }, [router]);

    return (
        <div className="min-h-screen bg-linear-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center">
      <h1 className="text-4xl font-bold text-white">Welcome to your Dashboard!</h1>
    </div>
  );
}