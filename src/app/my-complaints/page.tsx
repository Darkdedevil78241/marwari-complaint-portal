"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import ComplaintCard from "@/components/ComplaintCard";
import { useUser } from "@/context/UserContext";
import { SelectComplaint } from "@/db/schema";

export default function MyComplaintsPage() {
  const { user, isLoading: userLoading } = useUser();
  const router = useRouter();
  const [complaints, setComplaints] = useState<SelectComplaint[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userLoading && !user) {
      router.push("/login");
    }
  }, [user, userLoading, router]);

  useEffect(() => {
    if (!user) return;
    const fetchMine = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/complaints?email=${encodeURIComponent(user.email)}&limit=50`);
        const data = await res.json();
        setComplaints(data.data || []);
      } catch {
        setComplaints([]);
      } finally {
        setLoading(false);
      }
    };
    fetchMine();
  }, [user]);

  if (userLoading || !user) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4" />
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900">My Complaints</h1>
        <p className="text-gray-500 mt-1">Track the status of complaints you've submitted, {user.name}.</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="bg-white rounded-2xl border-2 border-blue-200 p-5 animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-3" />
              <div className="h-3 bg-gray-100 rounded w-full mb-2" />
              <div className="h-3 bg-gray-100 rounded w-2/3" />
            </div>
          ))}
        </div>
      ) : complaints.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {complaints.map((complaint) => (
            <ComplaintCard key={complaint.id} complaint={complaint} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border-2 border-blue-200 p-16 text-center">
          <span className="text-5xl block mb-4">📭</span>
          <h3 className="text-xl font-bold text-gray-900 mb-2">No Complaints Yet</h3>
          <p className="text-gray-500 mb-6">You haven't submitted any complaints yet.</p>
          <Link
            href="/submit"
            className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-all"
          >
            Submit a Complaint
          </Link>
        </div>
      )}
    </div>
  );
}