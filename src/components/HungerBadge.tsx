type HungerBadgeProps = {
  status: "fed" | "soon" | "hungry";
};

export default function HungerBadge({ status }: HungerBadgeProps) {
  const config = {
    fed: { emoji: "🟢", text: "Mätt", bgColor: "bg-green-100", textColor: "text-green-700" },
    soon: { emoji: "🟡", text: "Snart hungrig", bgColor: "bg-yellow-100", textColor: "text-yellow-700" },
    hungry: { emoji: "🔴", text: "Hungrig!", bgColor: "bg-red-100", textColor: "text-red-700" }
  };

  const { emoji, text, bgColor, textColor } = config[status];

  return (
    <div className={`absolute -top-2 -right-2 px-2 py-1 rounded-full text-xs font-medium ${bgColor} ${textColor} border-2 border-white shadow-sm animate-pulse`}>
      <span className="mr-1">{emoji}</span>
      {text}
    </div>
  );
} 