interface PriorityBadgeProps {
  priority: string;
}

export default function PriorityBadge({ priority }: PriorityBadgeProps) {
  const config: Record<string, { bg: string; text: string; icon: string }> = {
    low: {
      bg: "bg-gray-100",
      text: "text-gray-600",
      icon: "↓",
    },
    medium: {
      bg: "bg-orange-100",
      text: "text-orange-700",
      icon: "→",
    },
    high: {
      bg: "bg-red-100",
      text: "text-red-700",
      icon: "↑",
    },
    urgent: {
      bg: "bg-red-200",
      text: "text-red-900",
      icon: "↑↑",
    },
  };

  const c = config[priority] || config.medium;

  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-bold rounded-full ${c.bg} ${c.text}`}>
      <span className="text-xs">{c.icon}</span>
      {priority.charAt(0).toUpperCase() + priority.slice(1)}
    </span>
  );
}
