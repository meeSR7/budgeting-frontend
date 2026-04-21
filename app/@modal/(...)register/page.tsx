"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useEffect } from "react";
import RegisterForm from "@/app/components/registerPage";

export default function RegisterModal() {
  const router = useRouter();

  useEffect(() => {
  const handleEsc = (e: KeyboardEvent) => {
    if (e.key === "Escape") router.back();
  };

  window.addEventListener("keydown", handleEsc);
  return () => window.removeEventListener("keydown", handleEsc);
}, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Background overlay */}
      {/* <div
        className="absolute inset-0 bg-black/70 backdrop-blur-md"
        onClick={() => router.back()}
      /> */}

      <motion.div
        className="absolute inset-0 bg-black/50 backdrop-blur-md"
        onClick = {() => router.back()}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />

      {/* Modal content */}
      <motion.div
        className="relative w-full max-w-md"
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ duration: 0.25 }}
      >
        <div className="bg-white rounded-2xl shadow-2xl p-6">
          <RegisterForm />
        </div>
      </motion.div>
    </div>
  );
}
