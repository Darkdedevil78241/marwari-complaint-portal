"use client";

import { useState, useTransition, useEffect, Suspense, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useUser } from "@/context/UserContext";

const categories = [
  { value: "infrastructure", label: "Infrastructure", icon: "🏗️" },
  { value: "cleanliness", label: "Cleanliness", icon: "🧹" },
  { value: "safety", label: "Safety & Security", icon: "🛡️" },
  { value: "electricity", label: "Electrical Issue", icon: "⚡" },
  { value: "water", label: "Water / Plumbing", icon: "💧" },
  { value: "internet", label: "Internet / WiFi", icon: "🌐" },
  { value: "furniture", label: "Furniture", icon: "🪑" },
  { value: "pest", label: "Pest Control", icon: "🐛" },
  { value: "noise", label: "Noise Disturbance", icon: "🔊" },
  { value: "parking", label: "Parking", icon: "🅿️" },
  { value: "student-dispute", label: "Student Dispute", icon: "🧑‍🎓" },
  { value: "faculty", label: "Faculty / Teaching Issue", icon: "👨‍🏫" },
  { value: "ragging", label: "Ragging / Harassment", icon: "🚫" },
  { value: "outsider", label: "Outsider / Security Threat", icon: "🚷" },
  { value: "discipline", label: "Discipline Issue", icon: "⚖️" },
  { value: "clc", label: "CLC (College Leaving Certificate)", icon: "📄" },
  { value: "bonafide", label: "Bonafide Certificate", icon: "📜" },
  { value: "kanya-utthan", label: "Kanya Utthan Yojana", icon: "👧" },
  { value: "student-credit-card", label: "Student Credit Card", icon: "💳" },
  { value: "other", label: "Other", icon: "📋" },
];

const priorities = [
  { value: "low", label: "Low", color: "text-gray-600", border: "border-gray-200 bg-gray-50", desc: "Minor inconvenience" },
  { value: "medium", label: "Medium", color: "text-orange-600", border: "border-orange-200 bg-orange-50", desc: "Needs attention soon" },
  { value: "high", label: "High", color: "text-red-500", border: "border-red-200 bg-red-50", desc: "Action within 24-48 hr" },
  { value: "urgent", label: "Urgent", color: "text-red-700", border: "border-red-300 bg-red-100", desc: "Immediate (within 24 hr)" },
];

function SubmitForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user } = useUser();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState("");
  const [success, setSuccess] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    location: "",
    reporterName: "",
    reporterEmail: "",
    priority: "medium",
    image: null as File | null,
  });

  // Handle URL category param and User context
  useEffect(() => {
    const categoryFromUrl = searchParams.get("category");
    if (categoryFromUrl) {
      handleCategorySelect(categoryFromUrl);
    }
    
    setFormData((prev) => ({
      ...prev,
      reporterName: user?.name || prev.reporterName,
      reporterEmail: user?.email || prev.reporterEmail,
    }));
  }, [searchParams, user]);

  // Logic to auto-set priority based on category
  const handleCategorySelect = (categoryValue: string) => {
    let newPriority = "medium"; // Default

    const highPriorityCategories = [
      "infrastructure", "cleanliness", "internet", "water", 
      "furniture", "parking", "pest"
    ];
    
    const urgentPriorityCategories = [
      "electricity", "safety", "ragging", "outsider"
    ];

    if (urgentPriorityCategories.includes(categoryValue)) {
      newPriority = "urgent";
    } else if (highPriorityCategories.includes(categoryValue)) {
      newPriority = "high";
    }

    setFormData((prev) => ({ 
      ...prev, 
      category: categoryValue,
      priority: newPriority 
    }));
  };

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData(prev => ({ ...prev, image: e.target.files![0] }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess(null);

    // Strict validation
    if (!formData.title.trim() || !formData.description.trim() || !formData.category || !formData.location || !formData.reporterName || !formData.reporterEmail) {
      setError("Please fill in all required fields.");
      return;
    }

    startTransition(async () => {
      try {
        // Prepare data (excluding image for now since standard API expects JSON)
        // If your backend supports multipart/form-data for image uploads, you would use FormData here instead.
        const payload = {
          title: formData.title,
          description: formData.description,
          category: formData.category,
          location: formData.location,
          reporterName: formData.reporterName,
          reporterEmail: formData.reporterEmail,
          priority: formData.priority
        };

        const res = await fetch("/api/complaints", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const data = await res.json();

        if (!res.ok) {
          setError(data.error || "Failed to submit complaint");
          return;
        }

        setSuccess(data.data.id);
        
        // FUTURE IMPLEMENTATION NOTE: Trigger Email logic here to send confirmation to user and admin.
        
      } catch {
        setError("Network error. Please try again.");
      }
    });
  };

  // Success Screen
  if (success) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20">
        <div className="bg-white rounded-3xl shadow-xl border border-emerald-100 p-10 text-center animate-fade-in relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-emerald-400 to-teal-500"></div>
          <div className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
            <span className="text-5xl">✅</span>
          </div>
          <h2 className="text-3xl font-black text-gray-900 mb-3 tracking-tight">Complaint Submitted!</h2>
          <p className="text-gray-600 font-medium text-lg mb-2">Your issue has been logged and admins have been notified.</p>
          <div className="inline-block bg-blue-50 border border-blue-100 rounded-lg px-4 py-2 mb-8 mt-2">
             <p className="text-sm font-bold text-gray-600">
               Tracking ID: <span className="text-blue-700 text-lg ml-1">#{success}</span>
             </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => router.push(`/complaints/${success}`)}
              className="bg-blue-700 text-white font-bold px-8 py-3.5 rounded-full hover:bg-blue-800 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
            >
              Track Status
            </button>
            <button
              onClick={() => {
                setSuccess(null);
                setFormData({
                  title: "", description: "", category: "", location: "",
                  reporterName: user?.name || "", reporterEmail: user?.email || "",
                  priority: "medium", image: null
                });
              }}
              className="bg-gray-100 text-gray-700 font-bold px-8 py-3.5 rounded-full hover:bg-gray-200 transition-all"
            >
              Submit Another
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 sm:py-16">
      <div className="mb-10 text-center">
        <h1 className="text-4xl sm:text-5xl font-black text-gray-900 tracking-tight">Report an Issue</h1>
        <p className="text-gray-500 mt-3 font-medium text-lg">Help us maintain a perfect campus. Fill out the details below.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 sm:p-10 space-y-8 relative overflow-hidden">
        {/* Subtle decorative top bar */}
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"></div>

        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 text-red-700 px-4 py-4 rounded-r-xl text-sm font-bold flex items-center gap-3">
            <span className="text-xl">⚠️</span> {error}
          </div>
        )}

        {/* SECTION 1: What & Where */}
        <div className="space-y-6 bg-gray-50/50 p-6 rounded-2xl border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 border-b border-gray-200 pb-2 mb-4">1. Issue Details</h3>
            
            <div>
              <label htmlFor="title" className="block text-sm font-bold text-gray-700 mb-2">
                Issue Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="title"
                value={formData.title}
                onChange={(e) => updateField("title", e.target.value)}
                placeholder="e.g., Broken projector in Room 302"
                className="w-full px-5 py-3.5 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-gray-900 font-medium"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Category (Select to auto-set priority) <span className="text-red-500">*</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-h-64 overflow-y-auto p-2 border border-gray-200 rounded-xl bg-white shadow-inner">
                {categories.map((cat) => (
                  <button
                    key={cat.value}
                    type="button"
                    onClick={() => handleCategorySelect(cat.value)}
                    className={`flex flex-col items-center justify-center gap-2 p-3 rounded-lg border-2 text-sm font-bold transition-all ${
                      formData.category === cat.value
                        ? "border-blue-600 bg-blue-50 text-blue-700 shadow-sm"
                        : "border-transparent hover:bg-gray-50 text-gray-600"
                    }`}
                  >
                    <span className="text-2xl">{cat.icon}</span>
                    <span className="text-xs text-center">{cat.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="location" className="block text-sm font-bold text-gray-700 mb-2">
                Specific Location <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="location"
                value={formData.location}
                onChange={(e) => updateField("location", e.target.value)}
                placeholder="e.g., Block A, Main Library 2nd Floor"
                className="w-full px-5 py-3.5 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-gray-900 font-medium"
                required
              />
            </div>
        </div>

        {/* SECTION 2: Details & Evidence */}
        <div className="space-y-6 bg-gray-50/50 p-6 rounded-2xl border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 border-b border-gray-200 pb-2 mb-4">2. Description & Evidence</h3>
            
            <div>
              <label htmlFor="description" className="block text-sm font-bold text-gray-700 mb-2">
                Detailed Description <span className="text-red-500">*</span>
              </label>
              <textarea
                id="description"
                value={formData.description}
                onChange={(e) => updateField("description", e.target.value)}
                rows={4}
                placeholder="Please describe exactly what is happening..."
                className="w-full px-5 py-3.5 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none text-gray-900 font-medium"
                required
              />
            </div>

            {/* Optional Image Upload */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Upload Photo (Optional)
              </label>
              <div 
                className="w-full border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:bg-gray-50 transition-colors cursor-pointer bg-white"
                onClick={() => fileInputRef.current?.click()}
              >
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleImageChange} 
                  accept="image/*" 
                  className="hidden" 
                />
                <div className="flex flex-col items-center gap-2">
                  <span className="text-3xl">📸</span>
                  <p className="text-sm font-bold text-blue-600">
                    {formData.image ? formData.image.name : "Click to upload a picture of the issue"}
                  </p>
                  {!formData.image && <p className="text-xs text-gray-400 font-medium">PNG, JPG up to 5MB</p>}
                </div>
              </div>
            </div>
        </div>

        {/* SECTION 3: Priority & Contact */}
        <div className="space-y-6 bg-gray-50/50 p-6 rounded-2xl border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 border-b border-gray-200 pb-2 mb-4">3. Urgency & Contact Info</h3>
            
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Assigned Priority Level (Auto-calculated)</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {priorities.map((p) => (
                  <div
                    key={p.value}
                    className={`p-3 rounded-xl border-2 text-center transition-all ${
                      formData.priority === p.value
                        ? `${p.border} shadow-sm ring-2 ring-blue-500/20`
                        : "border-gray-200 bg-white opacity-50 grayscale"
                    }`}
                  >
                    <div className={`font-black text-sm ${formData.priority === p.value ? p.color : 'text-gray-500'}`}>{p.label}</div>
                    <div className="text-xs text-gray-500 mt-1 font-medium">{p.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div>
                <label htmlFor="reporterName" className="block text-sm font-bold text-gray-700 mb-2">
                  Your Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="reporterName"
                  value={formData.reporterName}
                  onChange={(e) => updateField("reporterName", e.target.value)}
                  placeholder="John Doe"
                  className="w-full px-5 py-3.5 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-gray-900 font-medium"
                  required
                />
              </div>

              <div>
                <label htmlFor="reporterEmail" className="block text-sm font-bold text-gray-700 mb-2">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  id="reporterEmail"
                  value={formData.reporterEmail}
                  onChange={(e) => updateField("reporterEmail", e.target.value)}
                  placeholder="john@campus.edu"
                  className="w-full px-5 py-3.5 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-gray-900 font-medium"
                  required
                />
              </div>
            </div>
        </div>

        <div className="pt-6">
          <button
            type="submit"
            disabled={isPending}
            className="w-full bg-blue-700 text-white font-black text-lg py-5 rounded-full hover:bg-blue-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-3"
          >
            {isPending ? (
              <>
                <svg className="animate-spin h-6 w-6" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Submitting Request...
              </>
            ) : (
              <>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
                Submit Official Complaint
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

export default function SubmitPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-3xl mx-auto px-4 py-20 text-center">
          <div className="animate-pulse space-y-6">
            <div className="h-10 bg-gray-200 rounded-full w-64 mx-auto" />
            <div className="h-96 bg-gray-100 rounded-3xl w-full" />
          </div>
        </div>
      }
    >
      <SubmitForm />
    </Suspense>
  );
}