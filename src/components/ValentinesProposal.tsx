import { useState, useEffect } from "react";
import { Playfair_Display } from "next/font/google";
import { motion, AnimatePresence } from "framer-motion";
import Fireworks from "@fireworks-js/react";
import Image from "next/image";
import MemoryLane from "./MemoryLane";

const playfairDisplay = Playfair_Display({
  display: "swap",
  subsets: ["latin"],
});

// 36 images
const images = [
  "/game-photos/1.avif",
  "/game-photos/2.avif",
  "/game-photos/3.avif",
  "/game-photos/4.avif",
  "/game-photos/5.avif",
  "/game-photos/6.avif",
  "/game-photos/7.avif",
  "/game-photos/8.avif",
  "/game-photos/9.avif",
  "/game-photos/10.avif",
  "/game-photos/11.avif",
  "/game-photos/12.avif",
  "/game-photos/13.avif",
  "/game-photos/14.avif",
  "/game-photos/15.avif",
  "/game-photos/16.avif",
  "/game-photos/17.avif",
  "/game-photos/18.avif"
];

export default function ValentinesProposal() {
  const [step, setStep] = useState(0);
  const [position, setPosition] = useState<{
    top: string;
    left: string;
  } | null>(null);
  const [showFireworks, setShowFireworks] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState({ days: 0, hours: 0, minutes: 0 });

  const getRandomPosition = () => {
    const randomTop = Math.random() * 80;
    const randomLeft = Math.random() * 80;
    return { top: `${randomTop}%`, left: `${randomLeft}%` };
  };

  useEffect(() => {
    if (step < 2) {
      // Change step after 5 seconds
      const timer = setTimeout(() => {
        setStep((prevStep) => prevStep + 1);
      }, 5000);

      return () => clearTimeout(timer);
    } else if (step === 3) {
      // After acceptance, wait 5 seconds then show memory page
      const timer = setTimeout(() => {
        setStep(4);
      }, 5000);

      return () => clearTimeout(timer);
    } else if (step === 4) {
      // After countdown/Spotify, wait 10 seconds then show memory lane
      const timer = setTimeout(() => {
        setStep(5);
      }, 10000);

      return () => clearTimeout(timer);
    }
  }, [step]);

  // Countdown timer - calculates time since Nov 15, 2023
  useEffect(() => {
    const calculateTimeElapsed = () => {
      const startDate = new Date('2023-11-15T00:00:00');
      const now = new Date();
      const diff = now.getTime() - startDate.getTime();

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

      setTimeElapsed({ days, hours, minutes });
    };

    calculateTimeElapsed();
    const interval = setInterval(calculateTimeElapsed, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  const handleYesClick = () => {
    setShowFireworks(true);
    setStep(3);
  };

  return (
    <div className="flex flex-col items-center justify-center h-full">
      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.h2
            key="step-0"
            className={`text-4xl font-semibold mb-4 text-white ${playfairDisplay.className}`}
            transition={{ duration: 1 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            Congratulations! You have completed the game.
          </motion.h2>
        )}
        {step === 1 && (
          <motion.h2
            key="step-1"
            className={`text-4xl font-semibold mb-4 text-white ${playfairDisplay.className}`}
            transition={{ duration: 3 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            I have a surprise for you!
          </motion.h2>
        )}
        {step === 2 && (
          <motion.div
            key="step-2"
            transition={{ duration: 3 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center"
          >
            {/* Image Grid Background */}
            

            <h2
              className={`text-5xl font-semibold mb-8 text-white ${playfairDisplay.className}`}
            >
              Will you be my Valentine forever?
            </h2>
            <Image
              src="/sad_hamster.png"
              alt="Sad Hamster"
              width={200}
              height={200}
            />
            <div className="flex space-x-4 mt-10">
              <button
                className="px-6 py-2 text-lg font-semibold text-white bg-gradient-to-r from-pink-500 to-rose-500 rounded-xl hover:from-pink-600 hover:to-rose-600 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                onClick={handleYesClick}
              >
                Yes, I will! 🥰
              </button>
              <button
                className="px-6 py-2 text-lg font-semibold text-white bg-gradient-to-r from-gray-500 to-gray-600 rounded-xl hover:from-gray-600 hover:to-gray-700 transform hover:scale-95 transition-all duration-300 shadow-lg"
                style={
                  position
                    ? {
                        position: "absolute",
                        top: position.top,
                        left: position.left,
                      }
                    : {}
                }
                onMouseEnter={() => setPosition(getRandomPosition())}
                onClick={() => setPosition(getRandomPosition())}
              >
                No, I won&apos;t 😢
              </button>
            </div>
            
            {/* Playful PS */}
            <p className="text-pink-300/70 text-sm lg:text-base italic mt-6">
              P.S. Try saying no... I dare you 😏
            </p>
          </motion.div>
        )}
        {step === 3 && (
          <motion.div
            key="step-3"
            className={`text-4xl font-semibold mb-4 flex flex-col justify-center items-center text-white ${playfairDisplay.className}`}
            transition={{ duration: 1 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            Thank you for accepting, I love you! 💕
            <p className="text-sm mt-4 text-white">show me love, okayyy!!! 💌</p>
            <Image
              src="/hamster_jumping.gif"
              alt="Hamster Feliz"
              width={200}
              height={200}
              unoptimized
            />
          </motion.div>
        )}
        {step === 4 && (
          <motion.div
            key="step-4"
            className="flex flex-col items-center justify-center w-full max-w-4xl px-4"
            transition={{ duration: 0.25 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            {/* Image Grid Background */}
            <div className="absolute inset-0 grid grid-cols-6 opacity-10 pointer-events-none">
              {images.slice(0, 36).map((src, index) => (
                <div key={index} className="relative h-full">
                  <Image
                    src={src}
                    alt={`Memory ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>

            {/* Main Content */}
            <div className="relative z-10 flex flex-col items-center">
              <h2
                className={`text-5xl lg:text-6xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-rose-400 to-red-400 ${playfairDisplay.className}`}
              >
              Qt💕
              </h2>

              {/* Countdown Timer */}
              <div className="bg-gradient-to-br from-pink-500/20 to-rose-500/20 backdrop-blur-md rounded-3xl p-8 mb-8 shadow-2xl border border-pink-300/30">
                <div className="flex flex-col items-center space-y-4">
                  <h3
                    className={`text-2xl lg:text-3xl font-semibold text-white ${playfairDisplay.className}`}
                  >
                    Time Since We Clicked ❤️
                  </h3>
                  <div className="flex gap-6 text-center">
                    <div className="flex flex-col">
                      <span className="text-5xl lg:text-6xl font-bold text-pink-300">
                        {timeElapsed.days}
                      </span>
                      <span className="text-sm lg:text-base text-gray-300 mt-1">
                        Days
                      </span>
                    </div>
                    <div className="flex items-center text-4xl text-pink-300">:</div>
                    <div className="flex flex-col">
                      <span className="text-5xl lg:text-6xl font-bold text-pink-300">
                        {timeElapsed.hours}
                      </span>
                      <span className="text-sm lg:text-base text-gray-300 mt-1">
                        Hours
                      </span>
                    </div>
                    <div className="flex items-center text-4xl text-pink-300">:</div>
                    <div className="flex flex-col">
                      <span className="text-5xl lg:text-6xl font-bold text-pink-300">
                        {timeElapsed.minutes}
                      </span>
                      <span className="text-sm lg:text-base text-gray-300 mt-1">
                        Minutes
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-300 mt-2">
                    Since November 15, 2023
                  </p>
                </div>
              </div>

              {/* Spotify Playlist of me and chanchu*/}
              <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur-md rounded-3xl p-8 shadow-2xl border border-green-300/30 w-full max-w-xl">
                <h3
                  className={`text-2xl lg:text-3xl font-semibold text-white text-center mb-4 ${playfairDisplay.className}`}
                >
                  🎵 ✨
                </h3>
                <div className="rounded-2xl overflow-hidden">
                  <iframe
                    src="https://open.spotify.com/embed/playlist/27drtI1sWanOwz9jzgfRBw?utm_source=generator"
                    width="100%"
                    height="380"
                    frameBorder="0"
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                    loading="lazy"
                    className="rounded-2xl"
                  ></iframe>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Step 5: Memory Lane Timeline */}
        {step === 5 && (
          <motion.div
            key="step-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="w-full h-screen"
          >
            <MemoryLane />
          </motion.div>
        )}
      </AnimatePresence>

      {showFireworks && step !== 5 && (
        <div className="absolute w-full h-full">
          <Fireworks
            options={{
              autoresize: true,
            }}
            style={{
              width: "100%",
              height: "100%",
              position: "absolute",
              top: 0,
              left: 0,
            }}
          />
        </div>
      )}
    </div>
  );
}
