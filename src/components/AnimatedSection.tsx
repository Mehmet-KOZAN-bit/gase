"use client"

import { motion } from "framer-motion"
import { ReactNode } from "react"

interface AnimatedSectionProps {
  children: ReactNode
  className?: string
  delay?: number
  direction?: "up" | "down" | "left" | "right" | "none"
  once?: boolean
}

export function AnimatedSection({ 
  children, 
  className = "", 
  delay = 0, 
  direction = "up",
  once = true,
}: AnimatedSectionProps) {
  
  const getVariants = () => {
    switch (direction) {
      case "up": return { hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } }
      case "down": return { hidden: { opacity: 0, y: -50 }, visible: { opacity: 1, y: 0 } }
      case "left": return { hidden: { opacity: 0, x: 50 }, visible: { opacity: 1, x: 0 } }
      case "right": return { hidden: { opacity: 0, x: -50 }, visible: { opacity: 1, x: 0 } }
      case "none": return { hidden: { opacity: 0 }, visible: { opacity: 1 } }
      default: return { hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } }
    }
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-100px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      variants={getVariants()}
      className={className}
    >
      {children}
    </motion.div>
  )
}
