import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useAnimation } from "framer-motion";

// --- Helper Components ---

// A single character that morphs before settling on its final letter
const MorphingCharacter = ({ char, onComplete }: { char: string, onComplete?: () => void }) => {
const GLYPHS ="⬡⬢⬣◇◯◉◌◍△▽◁▷◈⯀⯁⯂⯃⯄⧫⟁⧫⧭⧮";

  const [currentChar, setCurrentChar] = useState(GLYPHS[0]);

  useEffect(() => {
    let morphCount = 0;
    const interval = setInterval(() => {
      setCurrentChar(GLYPHS[Math.floor(Math.random() * GLYPHS.length)]);
      morphCount++;
      if (morphCount > 12) { // Morph 12 times
        clearInterval(interval);
        setCurrentChar(char);
        if (onComplete) onComplete();
      }
    }, 80); // Speed of the morph

    return () => clearInterval(interval);
  }, [char, onComplete]);

  return (
    <motion.span
      key={currentChar}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 2 }}
      transition={{ duration: 0.05 }}
      className="inline-block"
    >
      {currentChar}
    </motion.span>
  );
};

// --- Main Component ---

const Startup = (props: any) => {
  const [animationState, setAnimationState] = useState("morphing"); // states: morphing -> stable -> cracked -> shattered -> end
  const crackControls = useAnimation();
  const shatterControls = useAnimation();
  
  const text = "MANJOT";
  const [displayText, setDisplayText] = useState([" "]); // Start with a single character to expand from

  useEffect(() => {
    const sequence = async () => {
      // 1. Expand the single glyph into the full word length
      await new Promise(resolve => setTimeout(resolve, 1000));
      setDisplayText(text.split(""));

      // 2. Wait for the morphing text animation to complete
      await new Promise(resolve => setTimeout(resolve, 800));
      setAnimationState("stable");

      // 3. Hold the stable text for a moment
      await new Promise(resolve => setTimeout(resolve, 1000));

      // 4. Trigger the crack animation
      setAnimationState("cracked");
      await crackControls.start("draw");

      // 5. Trigger the shatter animation shortly after
      await new Promise(resolve => setTimeout(resolve, 200));
      setAnimationState("shattered");
      await shatterControls.start("shatter");

      // 6. Wait for the shatter animation to finish, then end
      await new Promise(resolve => setTimeout(resolve, 1500));
      setAnimationState("end");
    };

    sequence();
  }, [crackControls, shatterControls]);
  
  // Memoize the fragments for the shatter effect so they don't recalculate on re-render
  const fragments = React.useMemo(() => {
    const frags = [];
    for (let i = 0; i < 80; i++) {
        frags.push({
            x: (Math.random() - 0.5) * 800, // random horizontal destination
            y: (Math.random() - 0.5) * 500, // random vertical destination
            rotate: Math.random() * 720 // random rotation
        });
    }
    return frags;
  }, []);


  return (
    // @ts-ignore
    <AnimatePresence>
      {animationState !== "end" && (
        <motion.div
          key="animation-container"
          exit={{ opacity: 0 }}
          className="absolute top-0 left-0 h-screen w-full flex justify-center items-center bg-black overflow-hidden"
        >
          {/* Static noise overlay for texture */}
          <div className="absolute w-full h-full opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/black-felt.png')]"></div>

          {/* Text Container */}
          {/* @ts-ignore */}
          <AnimatePresence>
            {animationState !== "shattered" && (
              <motion.h1
                key="text-container"
                exit={{ opacity: 0 }}
                transition={{ duration: 0.1 }}
                className="text-6xl md:text-8xl font-sans font-bold text-white tracking-widest z-10"
              >
                {displayText.map((char, index) => (
                  <MorphingCharacter key={index} char={char} />
                ))}
              </motion.h1>
            )}
          </AnimatePresence>
          
          {/* Crack SVG Animation */}
          {animationState === 'cracked' && (
             <motion.svg key="crack-svg" className="absolute w-[40rem] h-[40rem] z-20" viewBox="0 0 500 500">
                <motion.path
                  d="M250 0 V 500 M 0 250 H 500 M 250 250 L 100 100 L 150 400 L 400 150 L 50 350 L 450 450 L 300 50 Z"
                  stroke="white"
                  strokeWidth="2"
                  fill="transparent"
                  variants={{
                      hidden: { pathLength: 0, opacity: 0 },
                      draw: { pathLength: 1, opacity: 1, transition: { duration: 0.3, ease: 'easeInOut' }}
                  }}
                  initial="hidden"
                  animate={crackControls}
                />
             </motion.svg>
          )}

          {/* Shatter Fragments Animation */}
          {animationState === 'shattered' && fragments.map((frag, i) => (
              <motion.div
                  key={i}
                  className="absolute bg-white"
                  style={{ width: `${2 + Math.random() * 8}px`, height: `${2 + Math.random() * 8}px` }}
                  variants={{
                      hidden: { opacity: 0, scale: 0 },
                      shatter: {
                          opacity: [1, 0],
                          scale: [1, 0],
                          x: frag.x,
                          y: frag.y,
                          rotate: frag.rotate,
                          transition: { duration: 1 + Math.random() * 0.5, ease: 'easeOut' }
                      }
                  }}
                  initial="hidden"
                  animate={shatterControls}
              />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Startup;
