"use client"

import { useTheme } from "next-themes"

interface ToasterProps {
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right"
}

export function Toaster({ position = "bottom-right" }: ToasterProps) {
  const { theme } = useTheme()

  return (
    <div 
      className={`fixed z-50 ${
        position === "top-left" ? "top-4 left-4" :
        position === "top-right" ? "top-4 right-4" :
        position === "bottom-left" ? "bottom-4 left-4" :
        "bottom-4 right-4"
      }`}
    >
      {/* Simple toast container */}
    </div>
  )
}

export const toast = {
  success: (message: string) => console.log("Success:", message),
  error: (message: string) => console.log("Error:", message),
  info: (message: string) => console.log("Info:", message),
}