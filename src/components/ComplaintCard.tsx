import Link from "next/link";
import StatusBadge from "./StatusBadge";
import PriorityBadge from "./PriorityBadge";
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
  "student-dispute": "🧑‍🎓",
  faculty: "👨‍🏫",
  ragging: "🚫",
  outsider: "🚷",
  discipline: "⚖️",
  clc: "📄",
  bonafide: "📜",
  "kanya-utthan": "👧",
  "student-credit-card": "💳",
  other: "📋",
};

export default function ComplaintCard({ complaint }: { complaint: SelectComplaint }) {
  const icon = categoryIcons[complaint.category.toLowerCase()] || "📋";
  const date = new Date(complaint.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <Link href={`/complaints/${complaint.id}`} className="block group h-full">
      <div className="h-full bg-white rounded-3xl shadow-sm border border-gray-100 p-6 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:border-blue-200 transition-all duration-300 hover:-translate-y-1 flex flex-col relative overflow-hidden">
        
        {/* Subtle top gradient accent that reveals on hover */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-3 min-w-0">
            {/* Animated Icon Container */}
            <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-2xl flex-shrink-0 group-hover:bg-blue-50 group-hover:scale-110 transition-all duration-300">
              {icon}
            </div>
            <div className="min-w-0">
              <h3 className="text-lg font-black text-gray-900 group-hover:text-blue-700 transition-colors truncate">
                {complaint.title}
              </h3>
              <div className="flex items-center gap-1.5 mt-1">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider truncate">
                  📍 {complaint.location}
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex-shrink-0 flex flex-col items-end gap-1.5">
            <StatusBadge status={complaint.status} size="sm" />
            <PriorityBadge priority={complaint.priority} />
          </div>
        </div>

        <p className="text-sm text-gray-500 font-medium line-clamp-2 mb-6 flex-grow">
          {complaint.description}
        </p>

        {/* Styled Footer */}
        <div className="flex items-center justify-between text-xs pt-4 border-t border-gray-100/80 mt-auto">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-blue-700 bg-blue-50 px-2 py-1 rounded-md">
              #{complaint.id}
            </span>
            <span className="text-gray-400 font-medium">
              by <span className="text-gray-600 font-bold">{complaint.reporterName}</span>
            </span>
          </div>
          <span className="text-gray-500 font-bold bg-gray-50 px-2 py-1 rounded-md">
            {date}
          </span>
        </div>
      </div>
    </Link>
  );
}