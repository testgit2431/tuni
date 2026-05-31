'use client'

import { motion } from 'framer-motion'

interface EnvelopeProps {
  onClick: () => void
}

export default function Envelope({ onClick }: EnvelopeProps) {
  return (
    <motion.div
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="cursor-pointer"
      animate={{
        y: [0, -8, 0],
      }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      <motion.div
        className="relative w-64 h-40 bg-pink-300 rounded-2xl shadow-2xl overflow-hidden"
        initial={{ rotateZ: 0 }}
      >
        {/* Envelope body */}
        <div className="absolute inset-0 bg-gradient-to-b from-pink-200 to-pink-300 rounded-2xl" />

        {/* Envelope flap */}
        <motion.div
          className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-rose-200 to-pink-200 origin-top"
          style={{
            clipPath: 'polygon(0 0, 50% 50%, 100% 0)',
          }}
          animate={{
            rotateX: 180,
          }}
          transition={{
            duration: 0.8,
            ease: 'easeOut',
          }}
        />

        {/* Heart seal */}
        <div className="absolute top-12 left-1/2 transform -translate-x-1/2 z-20">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
            className="text-4xl"
          >
            💗
          </motion.div>
        </div>

        {/* Letter peek */}
        <div className="absolute top-24 left-1/2 transform -translate-x-1/2 w-40 h-12 bg-white rounded-lg shadow-lg opacity-80 flex items-center justify-center">
          <p className="text-rose-400 font-script text-sm">Love Letter</p>
        </div>

        {/* Shine effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0"
          animate={{ opacity: [0, 0.4, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      </motion.div>
    </motion.div>
  )
}
