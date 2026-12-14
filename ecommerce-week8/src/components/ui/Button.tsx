import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> { 
  variant?: "default" | "outline" | "ghost"; 
  className?: string;
  children?: React.ReactNode;
}

export function Button({ variant = "default", className = "", ...props }: ButtonProps) {
  return <button className={`button button-${variant} ${className}`} {...props} />;
}
