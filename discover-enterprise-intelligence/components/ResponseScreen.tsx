'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

interface ResponseScreenProps {
  response: 'love' | 'hate'
  onReadAgain: () => void
}

export default function ResponseScreen({ response, onReadAgain }: ResponseScreenProps) {
  const isLove = response === 'love'

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center gap-6 px-4"
    >
      {/* Response card */}
      <motion.div
        className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden"
        initial={{ y: 20 }}
        animate={{ y: 0 }}
      >
        <div className="p-6 space-y-6">
          {/* Response image */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-lg"
          >
            <Image
              src={
                isLove
                  ? 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/podu-B49tiCp1FtVlndGhGuuOnJpYfE3RBP.jpeg'
                  : 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/modu-r8j2Dm1g9lMnVevTUTOTiev9SteHPO.jpeg'
              }
              alt={isLove ? 'Happy response' : 'Sad response'}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </motion.div>

          {/* Response text */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-center"
          >
            {isLove ? (
              <>
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="text-6xl mb-4"
                >
                  😭💗
                </motion.div>
                <p className="text-2xl font-bold text-rose-600">
                  Awww mwah mwah 😭💗
                </p>
              </>
            ) : (
              <>
                <motion.div
                  animate={{ rotate: [0, -5, 5, -5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="text-6xl mb-4"
                >
                  💔😭
                </motion.div>
                <p className="text-2xl font-bold text-rose-600">
                  Cryin teddy sticker insert in your mind💔😭
                </p>
              </>
            )}
          </motion.div>

          {/* Read again button */}
          <motion.button
            onClick={onReadAgain}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full bg-gradient-to-r from-purple-400 to-pink-400 hover:from-purple-500 hover:to-pink-500 text-white font-bold py-3 px-6 rounded-2xl shadow-lg transition-all duration-300"
          >
            Read again 📖
          </motion.button>
        </div>
      </motion.div>

      {/* Floating hearts animation */}
      <motion.div className="mt-8 text-5xl">
        <motion.span
          animate={{ y: [-20, -40, -20], opacity: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0 }}
          className="inline-block mr-4"
        >
          💖
        </motion.span>
        <motion.span
          animate={{ y: [-20, -40, -20], opacity: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.2 }}
          className="inline-block mr-4"
        >
          💕
        </motion.span>
        <motion.span
          animate={{ y: [-20, -40, -20], opacity: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}
          className="inline-block"
        >
          💗
        </motion.span>
      </motion.div>
    </motion.div>
  )
}
