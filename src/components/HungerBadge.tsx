/**
 * Hunger Badge Component
 * 
 * A small, animated badge that displays the hunger status of an animal.
 * The badge shows different colors and text based on the animal's feeding status.
 * 
 * Features:
 * - Dynamic styling based on hunger status
 * - Animated pulse effect for visual appeal
 * - Positioned absolutely on top-right of animal images
 * - Responsive design with proper spacing
 * 
 * Status Types:
 * - "fed": Green badge with "Mätt!" text
 * - "soon": Yellow badge with "Snart hungrig" text  
 * - "hungry": Red badge with "Hungrig!" text
 */

type HungerBadgeProps = {
  status: "fed" | "soon" | "hungry";
};

export default function HungerBadge({ status }: HungerBadgeProps) {
  // Configuration object for different hunger statuses
  const config = {
    fed: { text: "Mätt!", bgColor: "bg-green-100", textColor: "text-green-700" },
    soon: { text: "Snart hungrig", bgColor: "bg-yellow-100", textColor: "text-yellow-700" },
    hungry: { text: "Hungrig!", bgColor: "bg-red-100", textColor: "text-red-700" }
  };

  const { text, bgColor, textColor } = config[status];

  return (
    <div className={`absolute -top-2 -right-2 px-2 py-1 rounded-full text-xs font-medium ${bgColor} ${textColor} border-2 border-white shadow-sm animate-pulse`}>
      {text}
    </div>
  );
} 