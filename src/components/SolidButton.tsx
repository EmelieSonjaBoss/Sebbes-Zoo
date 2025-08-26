import { Link } from "react-router-dom";

type SolidButtonProps = {
  to: string;
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary";
};

export default function SolidButton({ to, children, className = "", variant = "primary" }: SolidButtonProps) {
  const baseClasses = "px-6 py-3 rounded-4xl font-semibold shadow-lg hover:shadow-xl transition-all transform hover:scale-105 text-sm";
  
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