'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function FloatingHearts() {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) return null

  const hearts = Array.from({ length: 8 }, (_, i) => i)

  return (
    <div className="fixed inset-0 pointer-events-none">
      {hearts.map((i) => (
        <motion.div
          key={i}
          className="absolute text-3xl"
          initial={{
            x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 400),
            y: (typeof window !== 'undefined' ? window.innerHeight : 800) + 20,
            opacity: 0,
          }}
          animate={{
            y: -100,
            opacity: [0, 1, 1, 0],
            x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 400),
          }}
          transition={{
            duration: 8 + Math.random() * 4,
            repeat: Infinity,
            delay: i * 0.5,
            ease: 'easeInOut',
          }}
        >
          {['💖', '💕', '💗', '✨', '🌸'][i % 5]}
        </motion.div>
      ))}
    </div>
  )
}
