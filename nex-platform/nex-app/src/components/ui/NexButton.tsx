"use client"

import * as React from "react"
import { motion, HTMLMotionProps } from "framer-motion"
import { cn } from "@/lib/utils"

export interface NexButtonProps extends HTMLMotionProps<"button"> {
  variant?: 'primary' | 'secondary' | 'glass' | 'ghost'
  size?: 'sm' | 'md' | 'lg' | 'icon'
}

export function NexButton({ 
  className, 
  variant = 'primary', 
  size = 'md', 
  ...props 
}: NexButtonProps) {
  const variants = {
    primary: "nex-gradient text-white shadow-lg shadow-primary/20",
    secondary: "bg-white text-black",
    glass: "glass text-white hover:bg-white/10",
    ghost: "bg-transparent text-white hover:bg-white/5"
  }
  
  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-6 py-3",
    lg: "px-8 py-4 text-lg",
    icon: "p-3"
  }

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "rounded-2xl font-semibold transition-colors disabled:opacity-50 flex items-center justify-center gap-2",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  )
}
