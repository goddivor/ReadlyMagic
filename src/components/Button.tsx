import type { ButtonHTMLAttributes, ReactNode } from "react"

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost"
  size?: "lg" | "md"
  children: ReactNode
  icon?: ReactNode
}

const variants = {
  primary:
    "bg-primary text-white hover:bg-primary-light shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40",
  secondary:
    "bg-white text-primary border-2 border-primary/20 hover:border-primary/40 shadow-md hover:shadow-lg",
  ghost:
    "bg-white/50 text-gray-600 hover:bg-white/80",
}

const sizes = {
  lg: "px-8 py-4 text-xl rounded-2xl",
  md: "px-6 py-3 text-lg rounded-xl",
}

export default function Button({
  variant = "primary",
  size = "lg",
  children,
  icon,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      className={`
        font-bold cursor-pointer transition-all duration-200
        active:scale-95 hover:scale-[1.02]
        disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
        flex items-center justify-center gap-3
        ${variants[variant]} ${sizes[size]} ${className}
      `}
      {...props}
    >
      {icon}
      {children}
    </button>
  )
}
