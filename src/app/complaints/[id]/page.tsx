"use client";

import { useState, useEffect, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import StatusBadge from "@/components/StatusBadge";
import PriorityBadge from "@/components/PriorityBadge";
import { useAuth } from "@/context/AuthContext";
import { SelectComplaint } from "@/db/schema";

const categoryIcons: Record<string, string> = {
  infrastructure: "🏗️",
  cleanliness: "🧹",
  safety: "🛡️",
  electricity: "⚡",
  water: "💧",
  internet: "🌐",
  furniture: "🪑",
  pest: "🐛",
  noise: "🔊",
  parking: "🅿️",
  other: "📋",
};

const statusTimeline: Record<string, { label: string; icon: string }> = {
  pending: { label: "Reported", icon: "📝" },
  "in-progress": { label: "In Progress", icon: "🔧" },
  resolved: { label: "Resolved", icon: "✅" },
  rejected: { label: "Rejected", icon: "❌" },
};

export default function ComplaintDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { isAdmin } = useAuth();
  const [id, setId] = useState<string | null>(null);
  const [complaint, setComplaint] = useState<SelectComplaint | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [isUpdating, startTransition] = useTransition();
  const [updateSuccess, setUpdateSuccess] = useState(false);
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [updateStatus, setUpdateStatus] = useState("");
  const [updateAssignedTo, setUpdateAssignedTo] = useState("");
  const [updateResolutionNotes, setUpdateResolutionNotes] = useState("");

  useEffect(() => {
    params.then((p) => setId(p.id));
  }, [params]);

  useEffect(() => {
    if (!id) return;

    const fetchComplaint = async () => {
      try {
        const res = await fetch(`/api/complaints/${id}`);
        if (!res.ok) {
          setNotFound(true);
          return;
        }
        const data = await res.json();
        setComplaint(data.data);
        setUpdateStatus(data.data.status);
        setUpdateAssignedTo(data.data.assignedTo || "");
        setUpdateResolutionNotes(data.data.resolutionNotes || "");
      } catch {
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    };

    fetchComplaint();
  }, [id]);

  const handleUpdate = () => {
    if (!id) return;
    startTransition(async () => {
      try {
        const res = await fetch(`/api/complaints/${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            status: updateStatus,
            assignedTo: updateAssignedTo || null,
            resolutionNotes: updateResolutionNotes || null,
          }),
        });
        if (res.ok) {
          const data = await res.json();
          setComplaint(data.data);
          setUpdateSuccess(true);
          setTimeout(() => setUpdateSuccess(false), 3000);
        }
      } catch {
        // error handled silently
      }
    });
  };

  const handleDelete = async () => {
    if (!id || !confirm("Are you sure you want to delete this complaint?")) return;
    try {
      const res = await fetch(`/api/complaints/${id}`, { method: "DELETE" });
      if (res.ok) {
        router.push("/complaints");
      }
    } catch {
      // error handled silently
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-gray-200 rounded w-3/4" />
          <div className="h-4 bg-gray-100 rounded w-1/2" />
          <div className="bg-white rounded-2xl h-64 border border-gray-100" />
        </div>
      </div>
    );
  }

  if (notFound || !complaint) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <span className="text-5xl block mb-4">😕</span>
        <h2 className="text-2xl font-bold text-gray-900 mb-3">Complaint Not Found</h2>
        <p className="text-gray-500 mb-6">The complaint you're looking for doesn't exist.</p>
        <Link
          href="/complaints"
          className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-all"
        >
          Back to All Complaints
        </Link>
      </div>
    );
  }

  const icon = categoryIcons[complaint.category.toLowerCase()] || "📋";
  const createdDate = new Date(complaint.createdAt).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const updatedDate = new Date(complaint.updatedAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  const statusOrder = ["pending", "in-progress", "resolved"];
  const currentStatusIdx = statusOrder.indexOf(complaint.status);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
        <span>/</span>
        <Link href="/complaints" className="hover:text-blue-600 transition-colors">Complaints</Link>
        <span>/</span>
        <span className="text-gray-900 font-medium">#{complaint.id}</span>
      </div>

      {/* Header */}
      <div className="mb-6">
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <StatusBadge status={complaint.status} />
          <PriorityBadge priority={complaint.priority} />
          <span className="text-sm text-gray-400">#{complaint.id}</span>
        </div>
        <h1 className="text-3xl font-extrabold text-gray-900">{complaint.title}</h1>
        <p className="text-gray-500 mt-1">
          Reported on {createdDate} by {complaint.reporterName}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Description */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-3">Description</h2>
            <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">{complaint.description}</p>
          </div>

          {/* Details */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-xl p-4">
                <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Category</span>
                <p className="text-lg font-bold text-gray-900 mt-1">{icon} {complaint.category.charAt(0).toUpperCase() + complaint.category.slice(1)}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Location</span>
                <p className="text-lg font-bold text-gray-900 mt-1">📍 {complaint.location}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Reported By</span>
                <p className="text-lg font-bold text-gray-900 mt-1">👤 {complaint.reporterName}</p>
                <p className="text-sm text-gray-500">{complaint.reporterEmail}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Last Updated</span>
                <p className="text-sm text-gray-900 mt-1">{updatedDate}</p>
              </div>
            </div>
          </div>

          {/* Status Timeline */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Progress Timeline</h2>
            <div className="flex items-center justify-between">
              {statusOrder.map((status, idx) => (
                <div key={status} className="flex-1 flex items-center">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${
                        idx <= currentStatusIdx
                          ? "bg-blue-600 text-white"
                          : "bg-gray-100 text-gray-400"
                      }`}
                    >
                      {statusTimeline[status]?.icon || "📝"}
                    </div>
                    <span className={`text-xs font-semibold mt-2 ${
                      idx <= currentStatusIdx ? "text-blue-600" : "text-gray-400"
                    }`}>
                      {statusTimeline[status]?.label || status}
                    </span>
                  </div>
                  {idx < statusOrder.length - 1 && (
                    <div className={`flex-1 h-0.5 mx-2 mt-[-20px] ${
                      idx < currentStatusIdx ? "bg-blue-600" : "bg-gray-200"
                    }`} />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Resolution Notes (visible to all) */}
          {complaint.resolutionNotes && (
            <div className="bg-emerald-50 rounded-2xl border border-emerald-100 p-6">
              <h2 className="text-lg font-bold text-emerald-900 mb-3">✅ Resolution Notes</h2>
              <p className="text-emerald-800 whitespace-pre-wrap">{complaint.resolutionNotes}</p>
              {complaint.assignedTo && (
                <p className="text-sm text-emerald-600 mt-2">
                  Handled by: <strong>{complaint.assignedTo}</strong>
                </p>
              )}
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Admin Panel - ONLY visible when logged in as admin */}
          {isAdmin && (
            <div className="bg-white rounded-2xl shadow-sm border-2 border-blue-200 overflow-hidden">
              {/* Admin Header */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-5 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  <h2 className="text-base font-bold text-blue-800">Admin Controls</h2>
                </div>
                <button
                  onClick={() => setShowAdminPanel(!showAdminPanel)}
                  className="text-xs text-blue-600 hover:text-blue-800 font-medium transition-colors"
                >
                  {showAdminPanel ? "Close" : "Expand"}
                </button>
              </div>

              {showAdminPanel && (
                <div className="p-5 space-y-4">
                  {updateSuccess && (
                    <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 px-3 py-2 rounded-lg text-sm flex items-center gap-2">
                      <span>✅</span> Updated successfully!
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                    <select
                      value={updateStatus}
                      onChange={(e) => setUpdateStatus(e.target.value)}
                      className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                    >
                      <option value="pending">⏳ Pending</option>
                      <option value="in-progress">🔧 In Progress</option>
                      <option value="resolved">✅ Resolved</option>
                      <option value="rejected">❌ Rejected</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Assigned To</label>
                    <input
                      type="text"
                      value={updateAssignedTo}
                      onChange={(e) => setUpdateAssignedTo(e.target.value)}
                      placeholder="Staff member name"
                      className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Resolution Notes</label>
                    <textarea
                      value={updateResolutionNotes}
                      onChange={(e) => setUpdateResolutionNotes(e.target.value)}
                      rows={3}
                      placeholder="Describe resolution..."
                      className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                    />
                  </div>

                  <button
                    onClick={handleUpdate}
                    disabled={isUpdating}
                    className="w-full bg-blue-600 text-white font-semibold py-3 rounded-xl hover:bg-blue-700 transition-all disabled:opacity-60 flex items-center justify-center gap-2"
                  >
                    {isUpdating ? (
                      <>
                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Saving...
                      </>
                    ) : (
                      "💾 Save Changes"
                    )}
                  </button>

                  {complaint.status !== "resolved" && (
                    <button
                      onClick={() => {
                        setUpdateStatus("resolved");
                      }}
                      className="w-full bg-emerald-600 text-white font-semibold py-2.5 rounded-xl hover:bg-emerald-700 transition-all text-sm"
                    >
                      ✅ Mark as Resolved
                    </button>
                  )}

                  <div className="pt-2 border-t border-gray-100">
                    <button
                      onClick={handleDelete}
                      className="w-full bg-red-50 text-red-600 font-semibold py-2.5 rounded-xl hover:bg-red-100 transition-all border border-red-200 text-sm"
                    >
                      🗑️ Delete Complaint
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Not Admin - see a message that admin controls exist */}
          {!isAdmin && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
              <div className="text-center">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <p className="text-sm font-semibold text-gray-700 mb-1">Admin Controls</p>
                <p className="text-xs text-gray-400 mb-3">Management features are restricted</p>
                <Link
                  href="/login"
                  className="inline-flex items-center gap-1 text-xs text-blue-600 hover:text-blue-800 font-medium"
                >
                  Admin login →
                </Link>
              </div>
            </div>
          )}

          {/* Quick Actions (for everyone) */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
            <h2 className="text-base font-bold text-gray-900 mb-3">Quick Actions</h2>
            <div className="space-y-2">
              <Link
                href="/submit"
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-blue-50 text-blue-700 font-medium hover:bg-blue-100 transition-all text-sm"
              >
                <span>📝</span> Submit New Complaint
              </Link>
              <button
                onClick={() => window.print()}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-gray-50 text-gray-700 font-medium hover:bg-gray-100 transition-all text-sm"
              >
                <span>🖨️</span> Print Report
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
