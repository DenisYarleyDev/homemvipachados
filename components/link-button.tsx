"use client"

import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

interface LinkButtonProps {
  href: string
  icon: ReactNode
  label: string
  description?: string
  className?: string
  delay?: number
}

export function LinkButton({ href, icon, label, description, className, delay = 0 }: LinkButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group relative flex w-full items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 transition-all duration-300 hover:scale-[1.02] hover:border-primary/50 hover:bg-secondary hover:shadow-lg hover:shadow-primary/10",
        "animate-fade-in-up",
        className
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
        {icon}
      </div>
      <div className="flex flex-col">
        <span className="text-sm font-semibold text-foreground transition-colors group-hover:text-primary">
          {label}
        </span>
        {description && (
          <span className="text-xs text-muted-foreground">{description}</span>
        )}
      </div>
      <div className="ml-auto opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-primary"
        >
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      </div>
    </a>
  )
}
