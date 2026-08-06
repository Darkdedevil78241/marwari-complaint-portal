"use client";

import { useState, useEffect, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import StatusBadge from "@/components/StatusBadge";
import PriorityBadge from "@/components/PriorityBadge";
import { SelectComplaint } from "@/db/schema";

export default function AdminPage() {
  const { isAdmin, isLoading: authLoading } = useAuth();
  const router = useRouter();
  const [complaints, setComplaints] = useState<SelectComplaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<{
    total: number;
    pending: number;
    inProgress: number;
    resolved: number;
  } | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editStatus, setEditStatus] = useState("");
  const [editAssignedTo, setEditAssignedTo] = useState("");
  const [editNotes, setEditNotes] = useState("");
  const [isPending, startTransition] = useTransition();
  const [filterStatus, setFilterStatus] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  // Redirect if not admin
  useEffect(() => {
    if (!authLoading && !isAdmin) {
      router.push("/login?redirect=/admin");
    }
  }, [isAdmin, authLoading, router]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [cRes, sRes] = await Promise.all([
        fetch(`/api/complaints?page=1&limit=50${filterStatus ? `&status=${filterStatus}` : ""}`),
        fetch("/api/stats"),
      ]);
      if (cRes.ok) {
        const cData = await cRes.json();
        setComplaints(cData.data);
      }
      if (sRes.ok) {
        const sData = await sRes.json();
        setStats(sData);
      }
    } catch {
      // handled silently
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAdmin) fetchData();
  }, [isAdmin, refreshKey, filterStatus]);

  const startEditing = (c: SelectComplaint) => {
    setEditingId(c.id);
    setEditStatus(c.status);
    setEditAssignedTo(c.assignedTo || "");
    setEditNotes(c.resolutionNotes || "");
  };

  const saveUpdate = () => {
    if (!editingId) return;
    startTransition(async () => {
      try {
        await fetch(`/api/complaints/${editingId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            status: editStatus,
            assignedTo: editAssignedTo || null,
            resolutionNotes: editNotes || null,
          }),
        });
        setEditingId(null);
        setRefreshKey((k) => k + 1);
      } catch {
        // handled silently
      }
    });
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this complaint?")) return;
    try {
      await fetch(`/api/complaints/${id}`, { method: "DELETE" });
      setRefreshKey((k) => k + 1);
    } catch {
      // handled silently
    }
  };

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
    clc: "📄",
    bonafide: "📜",
    "kanya-utthan": "👧",
    "student-credit-card": "💳",
    other: "📋",
  };

  // Show loading while checking auth
  if (authLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4" />
        <p className="text-gray-500">Verifying access...</p>
      </div>
    );
  }

  // Not admin - will redirect
  if (!isAdmin) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4" />
        <p className="text-gray-500">Redirecting to login...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-3xl font-extrabold text-gray-900">Admin Dashboard</h1>
            <span className="bg-blue-100 text-blue-700 px-2.5 py-0.5 rounded-full text-xs font-bold">ADMIN</span>
          </div>
          <p className="text-gray-500 mt-1">Manage and resolve campus complaints.</p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-white"
          >
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="resolved">Resolved</option>
            <option value="rejected">Rejected</option>
          </select>
          <button
            onClick={fetchData}
            className="p-2 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all"
            title="Refresh"
          >
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
          <Link
            href="/submit"
            className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-blue-700 transition-all"
          >
            + New Complaint
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <p className="text-sm text-gray-500 font-medium">Total</p>
          <p className="text-3xl font-bold text-gray-900">{stats?.total ?? 0}</p>
        </div>
        <div className="bg-amber-50 rounded-2xl border border-amber-100 p-5">
          <p className="text-sm text-amber-600 font-medium">Pending</p>
          <p className="text-3xl font-bold text-amber-700">{stats?.pending ?? 0}</p>
        </div>
        <div className="bg-blue-50 rounded-2xl border border-blue-100 p-5">
          <p className="text-sm text-blue-600 font-medium">In Progress</p>
          <p className="text-3xl font-bold text-blue-700">{stats?.inProgress ?? 0}</p>
        </div>
        <div className="bg-emerald-50 rounded-2xl border border-emerald-100 p-5">
          <p className="text-sm text-emerald-600 font-medium">Resolved</p>
          <p className="text-3xl font-bold text-emerald-700">{stats?.resolved ?? 0}</p>
        </div>
      </div>

      {/* Complaints Table */}
      {loading ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-8 animate-pulse">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-center gap-4 py-4 border-b border-gray-50 last:border-0">
              <div className="w-8 h-8 bg-gray-200 rounded-lg" />
              <div className="flex-1">
                <div className="h-4 bg-gray-200 rounded w-48 mb-2" />
                <div className="h-3 bg-gray-100 rounded w-32" />
              </div>
            </div>
          ))}
        </div>
      ) : complaints.length > 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          {/* Desktop Table Header */}
          <div className="hidden lg:grid lg:grid-cols-12 gap-4 px-6 py-3 bg-gray-50 border-b border-gray-100 text-xs font-bold text-gray-500 uppercase tracking-wider">
            <div className="col-span-1">ID</div>
            <div className="col-span-3">Issue</div>
            <div className="col-span-2">Location</div>
            <div className="col-span-1">Status</div>
            <div className="col-span-1">Priority</div>
            <div className="col-span-2">Assigned To</div>
            <div className="col-span-2 text-right">Actions</div>
          </div>

          {complaints.map((c) => {
            const icon = categoryIcons[c.category.toLowerCase()] || "📋";
            const isEditing = editingId === c.id;
            const date = new Date(c.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" });

            return (
              <div
                key={c.id}
                className={`lg:grid lg:grid-cols-12 gap-4 px-6 py-4 border-b border-gray-50 last:border-0 items-center ${
                  isEditing ? "bg-blue-50" : "hover:bg-gray-50/50"
                }`}
              >
                <div className="col-span-1 text-sm font-mono text-gray-400">#{c.id}</div>

                <div className="col-span-3">
                  <div className="flex items-center gap-2">
                    <span>{icon}</span>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm truncate max-w-[200px]">{c.title}</p>
                      <p className="text-xs text-gray-400">{date} • {c.reporterName}</p>
                    </div>
                  </div>
                </div>

                <div className="col-span-2 text-sm text-gray-600 truncate">{c.location}</div>
                <div className="col-span-1">
                  <StatusBadge status={c.status} size="sm" />
                </div>
                <div className="col-span-1">
                  <PriorityBadge priority={c.priority} />
                </div>

                <div className="col-span-2 text-sm text-gray-600 truncate">
                  {c.assignedTo ? (
                    <span className="font-medium">{c.assignedTo}</span>
                  ) : (
                    <span className="text-gray-400 italic">Unassigned</span>
                  )}
                </div>

                <div className="col-span-2 flex items-center justify-end gap-2">
                  {isEditing ? (
                    <>
                      <button
                        onClick={saveUpdate}
                        disabled={isPending}
                        className="px-3 py-1.5 bg-blue-600 text-white text-xs font-semibold rounded-lg hover:bg-blue-700 transition-all disabled:opacity-60"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setEditingId(null)}
                        className="px-3 py-1.5 bg-gray-100 text-gray-600 text-xs font-semibold rounded-lg hover:bg-gray-200 transition-all"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => startEditing(c)}
                        className="px-3 py-1.5 text-xs font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-all"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => router.push(`/complaints/${c.id}`)}
                        className="px-3 py-1.5 text-xs font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-all"
                      >
                        View
                      </button>
                      <button
                        onClick={() => handleDelete(c.id)}
                        className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-all"
                        title="Delete"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </>
                  )}
                </div>

                {/* Inline Edit Form */}
                {isEditing && (
                  <div className="lg:col-span-12 bg-blue-50 rounded-xl p-4 mt-2 space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">Status</label>
                        <select
                          value={editStatus}
                          onChange={(e) => setEditStatus(e.target.value)}
                          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="pending">Pending</option>
                          <option value="in-progress">In Progress</option>
                          <option value="resolved">Resolved</option>
                          <option value="rejected">Rejected</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">Assigned To</label>
                        <input
                          type="text"
                          value={editAssignedTo}
                          onChange={(e) => setEditAssignedTo(e.target.value)}
                          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Staff name"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">Resolution Notes</label>
                        <input
                          type="text"
                          value={editNotes}
                          onChange={(e) => setEditNotes(e.target.value)}
                          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Resolution details..."
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 p-16 text-center">
          <span className="text-5xl block mb-4">📭</span>
          <h3 className="text-xl font-bold text-gray-900 mb-2">No Complaints</h3>
          <p className="text-gray-500">
            {filterStatus ? "No complaints with this status." : "No complaints have been submitted yet."}
          </p>
        </div>
      )}
    </div>
  );
}
