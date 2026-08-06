"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type Mode = "choose" | "signup-form" | "signup-otp" | "login-email" | "login-otp";

const departments = [
  "Economics", "English", "Botany", "Chemistry", "Commerce", "Hindi", 
  "History", "Mathematics", "Philosophy", "Physics", "Political Science", 
  "Psychology", "Sociology", "Statistics", "Urdu", "BSc.IT", "BCA"
];

const designations = [
  "Principal", "Professor", "Assistant Professor", 
  "Associate Professor", "University Professor"
];

export default function FacultyAuthPage() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("choose");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [otp, setOtp] = useState("");
  const [showErrors, setShowErrors] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    dob: "",
    address: "",
    gender: "",
    courseOrDept: "",
    semesterOrDesignation: "",
  });

  const [loginEmail, setLoginEmail] = useState("");

  const updateForm = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (showErrors) setShowErrors(false); 
  };

  const requestSignupOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError("");
    
    if (!form.name || !form.email || !form.mobile || !form.dob || !form.address || !form.gender || !form.courseOrDept || !form.semesterOrDesignation) {
      setShowErrors(true);
      setError("Please fill in all required fields to continue.");
      return;
    }
    
    setLoading(true);
    try {
      const res = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.email, purpose: "signup" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to send OTP");
        return;
      }
      setMode("signup-otp");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const verifySignupOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError("");
    if (!otp) {
      setError("Please enter the OTP code.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: "faculty", ...form, otp }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Signup failed");
        return;
      }
      router.push("/");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const requestLoginOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError("");
    if (!loginEmail) {
      setShowErrors(true);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, purpose: "login" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to send OTP");
        return;
      }
      setMode("login-otp");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const verifyLoginOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError("");
    if (!otp) {
      setError("Please enter the OTP code.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/auth/user-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, otp }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Login failed");
        return;
      }
      router.push("/");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const getInputClass = (val: string) => `w-full px-5 py-3.5 bg-gray-50/50 border ${showErrors && !val ? 'border-red-400 focus:ring-red-500' : 'border-gray-200 focus:ring-emerald-500'} rounded-xl focus:bg-white focus:ring-2 outline-none transition-all font-medium text-gray-900`;

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-16 bg-gray-50/30 dark:bg-gray-950 transition-colors duration-300">
      <div className="w-full max-w-xl">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight">Faculty Portal</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2 font-medium text-lg">Access your academic dashboard</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700 p-8 sm:p-10 relative overflow-hidden transition-colors duration-300">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-emerald-400 to-teal-500"></div>

          {error && (
            <div className="bg-red-50 dark:bg-red-900/30 border-l-4 border-red-500 text-red-700 dark:text-red-400 px-4 py-4 rounded-r-xl text-sm font-bold flex items-center gap-3 mb-8">
              <span className="text-xl">⚠️</span> {error}
            </div>
          )}

          {mode === "choose" && (
            <div className="space-y-4">
              <button
                onClick={() => { setShowErrors(false); setMode("signup-form"); }}
                className="w-full bg-emerald-600 text-white font-extrabold text-lg py-4 rounded-2xl hover:bg-emerald-700 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
              >
                First time here? Create Account
              </button>
              <button
                onClick={() => { setShowErrors(false); setMode("login-email"); }}
                className="w-full bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-white border border-gray-200 dark:border-gray-600 font-extrabold text-lg py-4 rounded-2xl hover:bg-gray-100 dark:hover:bg-gray-600 transition-all"
              >
                Already have an account? Login
              </button>
            </div>
          )}

          {mode === "signup-form" && (
            <form onSubmit={requestSignupOtp} className="space-y-5 animate-fade-in">
              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Full Name</label>
                <input
                  type="text"
                  placeholder="e.g. Dr. Ramesh Kumar"
                  value={form.name}
                  onChange={(e) => updateForm("name", e.target.value)}
                  className={getInputClass(form.name)}
                />
                {showErrors && !form.name && <p className="text-red-500 text-xs font-bold mt-1.5">* Please fill in this field</p>}
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Email Address</label>
                <input
                  type="email"
                  placeholder="faculty@marwaricollege.edu"
                  value={form.email}
                  onChange={(e) => updateForm("email", e.target.value)}
                  className={getInputClass(form.email)}
                />
                {showErrors && !form.email && <p className="text-red-500 text-xs font-bold mt-1.5">* Please fill in this field</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Mobile Number</label>
                  <input
                    type="tel"
                    placeholder="10-digit number"
                    value={form.mobile}
                    onChange={(e) => updateForm("mobile", e.target.value)}
                    className={getInputClass(form.mobile)}
                  />
                  {showErrors && !form.mobile && <p className="text-red-500 text-xs font-bold mt-1.5">* Please fill in this field</p>}
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Date of Birth</label>
                  <input
                    type="date"
                    value={form.dob}
                    onChange={(e) => updateForm("dob", e.target.value)}
                    className={getInputClass(form.dob)}
                  />
                  {showErrors && !form.dob && <p className="text-red-500 text-xs font-bold mt-1.5">* Please fill in this field</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Residential Address</label>
                <input
                  type="text"
                  placeholder="Enter full address"
                  value={form.address}
                  onChange={(e) => updateForm("address", e.target.value)}
                  className={getInputClass(form.address)}
                />
                {showErrors && !form.address && <p className="text-red-500 text-xs font-bold mt-1.5">* Please fill in this field</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Department</label>
                  <select
                    value={form.courseOrDept}
                    onChange={(e) => updateForm("courseOrDept", e.target.value)}
                    className={getInputClass(form.courseOrDept)}
                  >
                    <option value="">Select Department</option>
                    {departments.map(dept => (
                      <option key={dept} value={dept}>{dept}</option>
                    ))}
                  </select>
                  {showErrors && !form.courseOrDept && <p className="text-red-500 text-xs font-bold mt-1.5">* Please fill in this field</p>}
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Designation</label>
                  <select
                    value={form.semesterOrDesignation}
                    onChange={(e) => updateForm("semesterOrDesignation", e.target.value)}
                    className={getInputClass(form.semesterOrDesignation)}
                  >
                    <option value="">Select Designation</option>
                    {designations.map(desig => (
                      <option key={desig} value={desig}>{desig}</option>
                    ))}
                  </select>
                  {showErrors && !form.semesterOrDesignation && <p className="text-red-500 text-xs font-bold mt-1.5">* Please fill in this field</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Gender</label>
                <div className="grid grid-cols-3 gap-3">
                   {["Male", "Female", "Other"].map(g => (
                     <button
                       key={g}
                       type="button"
                       onClick={() => updateForm("gender", g.toLowerCase())}
                       className={`py-3 rounded-xl border-2 text-sm font-bold transition-all ${form.gender === g.toLowerCase() ? 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 'border-gray-100 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:border-gray-200 dark:hover:border-gray-500'}`}
                     >
                       {g}
                     </button>
                   ))}
                </div>
                {showErrors && !form.gender && <p className="text-red-500 text-xs font-bold mt-1.5">* Please select your gender</p>}
              </div>

              <div className="pt-4 space-y-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-emerald-600 text-white font-extrabold text-lg py-4 rounded-2xl hover:bg-emerald-700 transition-all shadow-md hover:shadow-lg disabled:opacity-60 disabled:transform-none"
                >
                  {loading ? "Sending OTP..." : "Send OTP to Email"}
                </button>
                <button
                  type="button"
                  onClick={() => setMode("choose")}
                  className="w-full text-gray-500 dark:text-gray-400 font-bold hover:text-gray-900 dark:hover:text-white transition-colors py-2"
                >
                  ← Back to options
                </button>
              </div>
            </form>
          )}

          {mode === "login-email" && (
            <form onSubmit={requestLoginOtp} className="space-y-6 animate-fade-in">
              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Registered Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={loginEmail}
                  onChange={(e) => { setLoginEmail(e.target.value); if(showErrors) setShowErrors(false); }}
                  className={`w-full px-5 py-4 bg-gray-50 border ${showErrors && !loginEmail ? 'border-red-400' : 'border-gray-200'} rounded-2xl focus:bg-white focus:ring-2 focus:ring-emerald-500 outline-none text-lg font-medium text-gray-900`}
                />
                {showErrors && !loginEmail && <p className="text-red-500 text-xs font-bold mt-2">* Please fill in this field</p>}
              </div>
              <div className="pt-2 space-y-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-emerald-600 text-white font-extrabold text-lg py-4 rounded-2xl hover:bg-emerald-700 transition-all shadow-md disabled:opacity-60"
                >
                  {loading ? "Sending Magic Link..." : "Send OTP"}
                </button>
                <button
                  type="button"
                  onClick={() => setMode("choose")}
                  className="w-full text-gray-500 dark:text-gray-400 font-bold hover:text-gray-900 dark:hover:text-white transition-colors"
                >
                  ← Back to options
                </button>
              </div>
            </form>
          )}

          {(mode === "signup-otp" || mode === "login-otp") && (
            <form onSubmit={mode === "signup-otp" ? verifySignupOtp : verifyLoginOtp} className="space-y-6 animate-fade-in text-center">
              <div className="w-20 h-20 bg-emerald-50 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-3xl">✉️</span>
              </div>
              <p className="text-gray-600 dark:text-gray-300 font-medium">
                We sent a secure 6-digit code to <br/>
                <span className="font-black text-gray-900 dark:text-white">{mode === 'signup-otp' ? form.email : loginEmail}</span>
              </p>
              
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                placeholder="• • • • • •"
                maxLength={6}
                className="w-full max-w-xs mx-auto block px-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none text-center text-3xl font-black tracking-[0.5em] text-gray-900"
              />
              
              <div className="pt-4 space-y-4">
                <button
                  type="submit"
                  disabled={loading || otp.length !== 6}
                  className="w-full bg-emerald-600 text-white font-extrabold text-lg py-4 rounded-2xl hover:bg-emerald-700 transition-all shadow-md disabled:opacity-50"
                >
                  {loading ? "Verifying..." : "Verify & Continue"}
                </button>
                <button
                  type="button"
                  onClick={() => setMode(mode === "signup-otp" ? "signup-form" : "login-email")}
                  className="w-full text-gray-500 dark:text-gray-400 font-bold hover:text-gray-900 dark:hover:text-white transition-colors"
                >
                  ← Use a different email
                </button>
              </div>
            </form>
          )}
        </div>

        <p className="text-center text-sm font-bold text-gray-400 mt-8">
          <Link href="/login" className="hover:text-gray-900 dark:hover:text-white transition-colors flex items-center justify-center gap-2">
            <span>←</span> Back to Role Selection
          </Link>
        </p>
      </div>
    </div>
  );
}