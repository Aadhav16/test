import { ReactNode } from "react";

interface NeonButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "accent";
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit";
}

export function NeonButton({
  children,
  variant = "primary",
  onClick,
  className = "",
  type = "button",
}: NeonButtonProps) {
  const variants = {
    primary:
      "bg-gradient-to-r from-[#6d29d9] to-[#4c1aa8] text-white shadow-[0_0_20px_rgba(109,41,217,0.4)] hover:shadow-[0_0_35px_rgba(109,41,217,0.7)] border border-[#8b5cf6]/30",
    secondary:
      "bg-transparent text-[#8b5cf6] border border-[#6d29d9]/50 hover:bg-[#6d29d9]/10 hover:shadow-[0_0_20px_rgba(109,41,217,0.3)]",
    accent:
      "bg-gradient-to-r from-[#f59e0c] to-[#d97706] text-[#0f0a1f] shadow-[0_0_20px_rgba(245,158,12,0.4)] hover:shadow-[0_0_35px_rgba(245,158,12,0.7)] border border-[#fbbf24]/30",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`px-6 py-3 rounded-xl tracking-wider transition-all duration-300 cursor-pointer ${variants[variant]} ${className}`}
      style={{ fontSize: "14px", fontWeight: 500 }}
    >
      {children}
    </button>
  );
}
