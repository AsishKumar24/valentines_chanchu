"use client"

import { motion } from "framer-motion"
import { ThreeDPhotoCarousel } from "@/components/ui/3d-carousel"
import { Playfair_Display } from "next/font/google"

const playfairDisplay = Playfair_Display({ subsets: ["latin"] })

export default function MemoryLane() {
  return (
    <div className="min-h-screen w-full bg-black flex flex-col items-center p-8 pt-20 pb-24 relative">
      {/* Memory Lane Heading */}
      <motion.h1
        className={`text-4xl lg:text-7xl font-bold mb-4 text-white ${playfairDisplay.className}`}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Our Memory Lane 💕
      </motion.h1>

      {/* PS Hint Box */}
      <motion.div
        className="mb-8 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        <p className="text-pink-300/80 text-sm lg:text-base italic">
          P.S. Click on the photos to reveal our memories 📸✨
        </p>
      </motion.div>

      {/* 3D Carousel Container */}
      <div className="w-full max-w-6xl mt-4 flex-grow flex items-start justify-center">
        <ThreeDPhotoCarousel />
      </div>

      {/* Footer Message - Fixed to Bottom */}
      <motion.div
        className="absolute bottom-8 left-0 right-0 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <p className={`text-white/60 text-lg lg:text-xl ${playfairDisplay.className}`}>
          Every moment with you is a treasure 💫
        </p>
        <p className="text-white/40 text-sm mt-2">
          Relive our beautiful memories, baby ✨
        </p>
      </motion.div>
    </div>
  )
}
