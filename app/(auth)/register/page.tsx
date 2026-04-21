import RegisterForm from "@/app/components/registerPage";

export default function RegisterPage() {
  return (
    <div className="relative min-h-screen bg-linear-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-linear-to-br from-blue-600/10 via-purple-600/10 to-pink-600/10" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse delay-2000" />

      {/* Main content */}
      <div className="relative z-10 w-full max-w-md mx-4">
        <RegisterForm />

        {/* Footer */}
        <p className="text-center text-gray-500 text-sm mt-6">
          © 2026 Budget App. All rights reserved.
        </p>
      </div>
    </div>
  );
}
