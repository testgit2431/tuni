'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

interface LetterContentProps {
  onLoveYou: () => void
  onNoButton: () => void
}

export default function LetterContent({ onLoveYou, onNoButton }: LetterContentProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center gap-6 px-4"
    >
      {/* Letter container */}
      <motion.div
        className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden"
        initial={{ scale: 0.95 }}
        animate={{ scale: 1 }}
      >
        {/* Scrollable letter content */}
        <div className="max-h-[70vh] overflow-y-auto scrollbar-hide space-y-6 p-6">
          {/* Letter Page 1 - bhondu (March 15) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bhondu-o0qf3mtsVkzLWTnlEcLXP65sYoVvUV.jpeg"
                alt="First love letter"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
          </motion.div>

          {/* Letter Page 2 - image.png (March 14) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="space-y-4"
          >
            <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-SFL2kjOWQHm7PgyTKpkSnIOW2WP7qP.png"
                alt="Second love letter"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
          </motion.div>

          {/* Love message card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-gradient-to-br from-rose-100 to-pink-100 rounded-2xl p-6 text-center mt-8"
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-5xl mb-4"
            >
              💖
            </motion.div>
            <p className="text-2xl font-bold text-rose-600">I love you</p>
          </motion.div>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col gap-4 mt-8 pb-4"
          >
            <motion.button
              onClick={onLoveYou}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-gradient-to-r from-rose-400 to-pink-400 hover:from-rose-500 hover:to-pink-500 text-white font-bold py-4 px-6 rounded-2xl shadow-lg transition-all duration-300"
            >
              I love you 💕
            </motion.button>

            <motion.button
              onClick={onNoButton}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-gradient-to-r from-gray-300 to-gray-400 hover:from-gray-400 hover:to-gray-500 text-gray-800 font-bold py-4 px-6 rounded-2xl shadow-lg transition-all duration-300"
            >
              No I hate you dumb ahh I like Dharampal and Bantul 
            </motion.button>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  )
}
