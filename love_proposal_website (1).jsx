import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const questions = [
  "Will you be mine? ❤️",
  "Do you trust me? 🥺",
  "Will you let me know of anything that bothers you? 💬"
];

export default function LovePage() {
  const [step, setStep] = useState(0);
  const [accepted, setAccepted] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [index, setIndex] = useState(0);

  const name = "Lisa";

  const finalMessage = `with all honesty, I don't know what I have done to get a girl like you into my life ${name}
You make my days feel brighter and so much more meaningful just by being in it
I am forever grateful for the love and kindness that you show me and how appreciated you make me feel
Once again; Thank you for existing and being part of my life ❤️`;

  const handleYes = () => {
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      setAccepted(true);
    }
  };

  // Typewriter effect
  useEffect(() => {
    if (accepted && index < finalMessage.length) {
      const timeout = setTimeout(() => {
        setTypedText((prev) => prev + finalMessage[index]);
        setIndex(index + 1);
      }, 30);
      return () => clearTimeout(timeout);
    }
  }, [accepted, index]);

  // Play music when accepted
  useEffect(() => {
    if (accepted) {
      const audio = document.getElementById("bg-music");
      if (audio) audio.play().catch(() => {});
    }
  }, [accepted]);

  return (
    <div className="h-screen w-full flex items-center justify-center bg-gradient-to-br from-pink-200 to-red-300 overflow-hidden font-[Jojoba]">
      {/* Font import */}
      <style>
        {`@import url('https://fonts.cdnfonts.com/css/jojoba');`}
      </style>

      <audio id="bg-music" src="/music.mp3" loop />

      {!accepted ? (
        <motion.div
          key={step}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="bg-white p-10 rounded-2xl shadow-xl text-center max-w-md"
        >
          <h1 className="text-3xl font-bold mb-4">I have something to ask you... ❤️</h1>
          <p className="mb-6">{questions[step]}</p>

          <div className="flex gap-4 justify-center">
            <Button
              className="bg-green-500 hover:bg-green-600"
              onClick={handleYes}
            >
              Yes 💖
            </Button>

            <motion.button
              whileHover={{
                x: Math.random() * 300 - 150,
                y: Math.random() * 300 - 150
              }}
              className="bg-red-500 text-white px-4 py-2 rounded-lg"
            >
              No 😢
            </motion.button>
          </div>
        </motion.div>
      ) : (
        <div className="text-center px-6 relative">
          {/* Confetti hearts */}
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: "100vh", opacity: 1 }}
              transition={{ duration: 3 + Math.random() * 2, delay: Math.random() }}
              className="absolute text-2xl"
              style={{ left: `${Math.random() * 100}%` }}
            >
              ❤️
            </motion.div>
          ))}

          {/* Image */}
          <motion.img
            src="/thea.jpg"
            alt="cute"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mx-auto mb-6 w-40 h-40 object-contain"
          />

          {/* Typewriter text */}
          <h1 className="text-white text-xl whitespace-pre-line">
            {typedText}
          </h1>
        </div>
      )}
    </div>
  );
}
