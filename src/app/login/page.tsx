import Link from "next/link";

export default function LoginSelectPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-extrabold text-gray-900">Login / Sign Up</h1>
          <p className="text-gray-500 mt-2">Select how you want to continue</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link href="/login/student" className="bg-white rounded-2xl border-2 border-blue-200 p-8 text-center hover:shadow-lg hover:border-blue-400 hover:-translate-y-1 transition-all">
            <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-3xl mx-auto mb-4">🧑‍🎓</div>
            <p className="text-lg font-bold text-gray-900">Student</p>
            <p className="text-sm text-gray-500 mt-1">Login or create account</p>
          </Link>

          <Link href="/login/faculty" className="bg-white rounded-2xl border-2 border-blue-200 p-8 text-center hover:shadow-lg hover:border-blue-400 hover:-translate-y-1 transition-all">
            <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center text-3xl mx-auto mb-4">👨‍🏫</div>
            <p className="text-lg font-bold text-gray-900">Faculty</p>
            <p className="text-sm text-gray-500 mt-1">Login or create account</p>
          </Link>

          <Link href="/admin-login" className="bg-white rounded-2xl border-2 border-blue-200 p-8 text-center hover:shadow-lg hover:border-blue-400 hover:-translate-y-1 transition-all">
            <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center text-3xl mx-auto mb-4">🔐</div>
            <p className="text-lg font-bold text-gray-900">Admin</p>
            <p className="text-sm text-gray-500 mt-1">Authorized access only</p>
          </Link>
        </div>

        <p className="text-center text-sm text-gray-400 mt-8">
          <Link href="/" className="hover:text-blue-600 transition-colors">← Back to Home</Link>
        </p>
      </div>
    </div>
  );
}