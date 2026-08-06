interface StatsCardProps {
  title: string;
  value: number | string;
  icon: string;
  color: string;
  bgColor: string;
}

export default function StatsCard({ title, value, icon, color, bgColor }: StatsCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex items-center gap-4">
      <div className={`w-14 h-14 rounded-2xl ${bgColor} flex items-center justify-center text-2xl`}>
        {icon}
      </div>
      <div>
        <p className="text-sm text-gray-500 font-medium">{title}</p>
        <p className={`text-3xl font-bold ${color}`}>{value}</p>
      </div>
    </div>
  );
}
