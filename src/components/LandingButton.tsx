import * as React from "react";
import { cn } from "@/src/lib/utils";
import { ArrowRight } from "lucide-react";

interface LandingButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  showArrow?: boolean;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement> | (() => void);
}

export default function LandingButton({ 
  children, 
  className, 
  showArrow = false, 
  ...props 
}: LandingButtonProps) {
  return (
    <button 
      className={cn(
        "group relative inline-flex items-center justify-center gap-3",
        "liquid-glass rounded-full px-8 py-4 text-sm font-medium text-white",
        "transition-all duration-300 ease-out",
        "hover:scale-[1.03] hover:shadow-[0_0_40px_rgba(255,255,255,0.15)]",
        "active:scale-[0.98]",
        className
      )}
      {...props}
    >
      <span>{children}</span>
      {showArrow && (
        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </button>
  );
}
