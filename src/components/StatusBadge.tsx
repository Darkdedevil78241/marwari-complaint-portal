interface StatusBadgeProps {
  status: string;
  size?: "sm" | "md";
}

export default function StatusBadge({ status, size = "md" }: StatusBadgeProps) {
  const config: Record<string, { bg: string; text: string; dot: string; label: string }> = {
    pending: {
      bg: "bg-amber-100",
      text: "text-amber-800",
      dot: "bg-amber-500",
      label: "Pending",
    },
    "in-progress": {
      bg: "bg-blue-100",
      text: "text-blue-800",
      dot: "bg-blue-500",
      label: "In Progress",
    },
    resolved: {
      bg: "bg-emerald-100",
      text: "text-emerald-800",
      dot: "bg-emerald-500",
      label: "Resolved",
    },
    rejected: {
      bg: "bg-red-100",
      text: "text-red-800",
      dot: "bg-red-500",
      label: "Rejected",
    },
  };

  const c = config[status] || config.pending;
  const sizeClass = size === "sm" ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-sm";

  return (
    <span className={`inline-flex items-center gap-1.5 font-semibold rounded-full ${c.bg} ${c.text} ${sizeClass}`}>
      <span className={`w-2 h-2 rounded-full ${c.dot} ${status === "in-progress" ? "animate-pulse" : ""}`} />
      {c.label}
    </span>
  );
}
