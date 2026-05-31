'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Envelope from '@/components/Envelope'
import LetterContent from '@/components/LetterContent'
import ResponseScreen from '@/components/ResponseScreen'
import FloatingHearts from '@/components/FloatingHearts'

export default function Page() {
  const [stage, setStage] = useState<'envelope' | 'letter' | 'response' | 'final'>('envelope')
  const [response, setResponse] = useState<'love' | 'hate' | null>(null)

  const handleEnvelopeClick = () => {
    setStage('letter')
  }

  const handleLoveYou = () => {
    setResponse('love')
    setStage('response')
  }

  const handleNoButton = () => {
    setResponse('hate')
    setStage('response')
  }

  const handleReadAgain = () => {
    setStage('envelope')
    setResponse(null)
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-pink-50 via-rose-50 to-pink-100 flex items-center justify-center p-4 overflow-hidden">
      <FloatingHearts />

      <AnimatePresence mode="wait">
        {stage === 'envelope' && (
          <motion.div
            key="envelope"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center gap-8 w-full max-w-md"
          >
            <motion.div
              initial={{ y: 0 }}
              animate={{ y: 0 }}
              className="text-center"
            >
              <h1 className="text-4xl md:text-5xl font-bold text-rose-600 mb-4 text-balance">
                Hello Tani baby
              </h1>
              <p className="text-xl text-rose-500 font-semibold">
                I have a letter for you
              </p>
            </motion.div>

            <Envelope onClick={handleEnvelopeClick} />

            <motion.p
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-rose-400 text-lg font-medium"
            >
              Tap the envelope 💌
            </motion.p>
          </motion.div>
        )}

        {stage === 'letter' && (
          <motion.div
            key="letter"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-2xl"
          >
            <LetterContent onLoveYou={handleLoveYou} onNoButton={handleNoButton} />
          </motion.div>
        )}

        {stage === 'response' && response && (
          <motion.div
            key="response"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-md"
          >
            <ResponseScreen response={response} onReadAgain={handleReadAgain} />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
