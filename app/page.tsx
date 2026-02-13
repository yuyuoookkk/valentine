"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import FloatingHearts from "@/components/FloatingHearts";
import { Button } from "@/components/Button";
import { useSound } from "@/hooks/useSound";

const noPhrases = [
  "No",
  "Are you sure?",
  "Really sure?",
  "Think again!",
  "Last chance!",
  "Surely not?",
  "You might regret this!",
  "Give it another thought!",
  "Are you absolutely certain?",
  "This could be a mistake!",
  "Have a heart!",
  "Don't be so cold!",
  "Change of heart?",
  "Wouldn't you reconsider?",
  "Is that your final answer?",
  "You're breaking my heart :(",
];

export default function Home() {
  const [noCount, setNoCount] = useState(0);
  const router = useRouter();
  const yesButtonSize = noCount * 20 + 16;
  const playYay = useSound("/sounds/yay.mp3");

  const handleNoClick = () => {
    setNoCount(noCount + 1);
  };

  const getNoButtonText = () => {
    return noPhrases[Math.min(noCount, noPhrases.length - 1)];
  };

  const handleYesClick = () => {
    playYay();
    confetti({
      particleCount: 150,
      spread: 60,
      origin: { y: 0.6 },
    });
    setTimeout(() => {
      router.push("/gallery");
    }, 1000);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-pink-100 to-red-100 overflow-hidden relative selection:bg-pink-200">
      <FloatingHearts />

      <div className="z-10 text-center p-8 max-w-4xl w-full">
        <motion.h1
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="text-4xl md:text-6xl font-bold text-pink-600 mb-12 drop-shadow-sm"
        >
          Will you be my Valentine? 🌹
        </motion.h1>

        <div className="flex flex-wrap flex-col md:flex-row gap-6 items-center justify-center w-full">
          <Button
            style={{ fontSize: yesButtonSize }}
            onClick={handleYesClick}
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-full shadow-xl transition-all duration-300 min-w-[120px]"
          >
            Yes 💖
          </Button>

          <AnimatePresence>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleNoClick}
              className="bg-gray-400 hover:bg-gray-500 text-white font-bold py-3 px-6 rounded-full shadow-lg transition-all duration-300 min-w-[120px]"
              initial={{ x: 0, y: 0 }}
              animate={{
                x: noCount === 0 ? 0 : (Math.random() - 0.5) * 500, // Move randomly
                y: noCount === 0 ? 0 : (Math.random() - 0.5) * 500,
                rotate: noCount === 0 ? 0 : (Math.random() - 0.5) * 45,
                opacity: Math.max(0.2, 1 - noCount * 0.1), // Fade out
                scale: Math.max(0.5, 1 - noCount * 0.05), // Shrink
              }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              {getNoButtonText()}
            </motion.button>
          </AnimatePresence>
        </div>
      </div>

      {/* Decorative cute image or gif can go here */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-12 z-10"
      >
        <span className="text-6xl animate-bounce inline-block">🐻</span>
      </motion.div>

    </div>
  );
}
