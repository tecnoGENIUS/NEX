"use client"

import * as React from "react"
import { motion, HTMLMotionProps } from "framer-motion"
import { cn } from "@/lib/utils"

export interface GlassCardProps extends HTMLMotionProps<"div"> {
  hoverable?: boolean
}

export function GlassCard({ className, hoverable, children, ...props }: GlassCardProps) {
  return (
    <motion.div
      whileHover={hoverable ? { scale: 1.02, backgroundColor: "rgba(255, 255, 255, 0.08)" } : undefined}
      whileTap={hoverable ? { scale: 0.98 } : undefined}
      className={cn("glass-card", className)}
      {...props}
    >
      {children}
    </motion.div>
  )
}
