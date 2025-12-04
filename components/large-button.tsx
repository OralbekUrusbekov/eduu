"use client"

import type React from "react"

import Link from "next/link"

interface LargeButtonProps {
  href?: string
  onClick?: () => void
  children: React.ReactNode
  variant?: "primary" | "secondary" | "accent"
  className?: string
  disabled?: boolean
}

export default function LargeButton({
  href,
  onClick,
  children,
  variant = "primary",
  className = "",
  disabled = false,
}: LargeButtonProps) {
  const baseStyles =
    "px-8 py-6 text-xl font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"

  const variantStyles = {
    primary: "bg-primary text-primary-foreground hover:opacity-90",
    secondary: "bg-secondary text-secondary-foreground hover:opacity-90",
    accent: "bg-accent text-accent-foreground hover:opacity-90",
  }

  const buttonClass = `${baseStyles} ${variantStyles[variant]} ${className}`

  if (href) {
    return (
      <Link href={href} className={buttonClass}>
        {children}
      </Link>
    )
  }

  return (
    <button
      onClick={onClick}
      className={buttonClass}
      disabled={disabled}
      aria-label={typeof children === "string" ? children : ""}
    >
      {children}
    </button>
  )
}
