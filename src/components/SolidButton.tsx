/**
 * Solid Button Component
 * 
 * A reusable button component for navigation throughout the application.
 * Provides consistent styling and behavior with support for different variants.
 * 
 * Features:
 * - Two color variants: primary (turquoise) and secondary (orange)
 * - Hover effects with scale and shadow animations
 * - Responsive design with proper spacing
 * - Consistent typography and rounded corners
 * - Uses React Router Link for navigation
 * 
 * Variants:
 * - primary: Turquoise background with white text
 * - secondary: Orange background with white text
 */

import { Link } from "react-router-dom";

type SolidButtonProps = {
  to: string;
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary";
};

export default function SolidButton({ to, children, className = "", variant = "primary" }: SolidButtonProps) {
  // Base classes applied to all buttons
  const baseClasses = "px-6 py-3 rounded-4xl font-semibold shadow-lg hover:shadow-xl transition-all transform hover:scale-105 text-sm";
  
  // Variant-specific styling
  const variantClasses = {
    primary: "bg-zoo-turquoise text-white hover:bg-zoo-turquoise/90",
    secondary: "bg-zoo-orange text-white hover:bg-zoo-orange/90"
  };

  return (
    <Link
      to={to}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </Link>
  );
} 