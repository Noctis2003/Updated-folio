import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface MyNameProps {
  finishedLoading: boolean;
}

const glyphs = "!@#$%^&*()_+-=[]{}|;':,.<>?/`~";

const MorphingText: React.FC = () => {
  // Array of texts to cycle through
  const targetTexts = ["Manjot Singh", "ᛗᚨᚾᛃᛟᛏ ᛋᛁᚾᚷᚺ"];
  // State to keep track of the current text index
  const [currentIndex, setCurrentIndex] = useState(0);
  // State for the currently displayed text (including glyphs)
  const [text, setText] = useState(targetTexts[currentIndex]);

  // This function handles the scrambling animation for a given target string
  const scramble = (target: string) => {
    let unrevealedIndices = Array.from(Array(target.length).keys());
    let currentText = Array(target.length).fill(0).map(() => glyphs[Math.floor(Math.random() * glyphs.length)]);
    setText(currentText.join(""));

    const interval = setInterval(() => {
      if (unrevealedIndices.length === 0) {
        clearInterval(interval);
        setText(target);
        return;
      }

      const randomIndexInUnrevealed = Math.floor(Math.random() * unrevealedIndices.length);
      const indexToReveal = unrevealedIndices[randomIndexInUnrevealed];
      unrevealedIndices.splice(randomIndexInUnrevealed, 1);
      currentText[indexToReveal] = target[indexToReveal];

      unrevealedIndices.forEach(index => {
        currentText[index] = glyphs[Math.floor(Math.random() * glyphs.length)];
      });

      setText(currentText.join(""));
    }, 50);
  };

  // This effect triggers the scramble animation whenever the currentIndex changes
  useEffect(() => {
    scramble(targetTexts[currentIndex]);
  }, [currentIndex]);

  // This effect cycles through the targetTexts array at a set interval
  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentIndex(prevIndex => (prevIndex + 1) % targetTexts.length);
    }, 5000); // Switch text every 5 seconds

    return () => clearInterval(intervalId);
  }, []);

  return (
    <h1 className="text-white font-bold text-3xl lg:text-5xl sm:text-5xl md:text-6xl mt-4 glowing-text">
      {text}
    </h1>
  );
};


const MyName: React.FC<MyNameProps> = props => {
  return (
    <div
      className=" flex flex-col justify-center
      px-8 2xl:px-72 xl:px-56 lg:px-32 md:px-28 sm:px-8 py-32 sm:py-52 relative min-h-screen"
    >
      {/* Style tag for the glowing text effect */}
      <style>
        {`
          .glowing-text {
            text-shadow: 0 0 8px rgba(255, 255, 255, 0.8),
                         0 0 12px rgba(255, 255, 255, 0.6),
                         0 0 16px rgba(255, 255, 255, 0.4);
          }
        `}
      </style>
      <motion.span
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          opacity: { delay: props.finishedLoading ? 0 : 10.4, duration: props.finishedLoading ? 0 : 0.2 },
          y: { delay: props.finishedLoading ? 0 : 10.4, duration: props.finishedLoading ? 0 : 0.2 },
        }}
        className="text-AAsecondary font-mono"
      >
        Hi, my name is
      </motion.span>
      
      <motion.div
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          opacity: { delay: props.finishedLoading ? 0 : 10.5, duration: props.finishedLoading ? 0 : 0.2 },
          y: { delay: props.finishedLoading ? 0 : 10.5, duration: props.finishedLoading ? 0 : 0.2 },
        }}
      >
        <MorphingText />
      </motion.div>

      <motion.h2
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          opacity: { delay: props.finishedLoading ? 0 : 10.6, duration: props.finishedLoading ? 0 : 0.2 },
          y: { delay: props.finishedLoading ? 0 : 10.6, duration: props.finishedLoading ? 0 : 0.2 },
        }}
        className="text-gray-400 font-bold text-3xl lg:text-7xl sm:text-5xl md:text-6xl mt-4"
      >
        I build weird stuff.
      </motion.h2>

      <motion.h3
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          opacity: { delay: props.finishedLoading ? 0 : 10.7, duration: props.finishedLoading ? 0 : 0.2 },
          y: { delay: props.finishedLoading ? 0 : 10.7, duration: props.finishedLoading ? 0 : 0.2 },
        }}
        className="text-gray-400 font-Header text-sm md:text-lg sm:text-md mt-10 tracking-wider"
      >
        I&apos;m a <span className="text-AAsecondary keyword-hover">Full-Stack Developer</span> and the{" "}
        <span className="text-AAsecondary keyword-hover">founder</span> of NoctisGroup, where we&apos;re pioneering next-generation decentralized applications. 
        My passion for immersive experiences extends to my work in{" "}
        <span className="text-AAsecondary keyword-hover">audio synthesis</span>, creating rich soundscapes for digital worlds. 
        I thrive on building robust, scalable solutions with technologies like{" "}
        <span className="text-AAsecondary keyword-hover">NestJS</span> and excel at optimizing for performance and{" "}
        <span className="text-AAsecondary keyword-hover">SEO</span> with{" "}
        <span className="text-AAsecondary keyword-hover">Next.js</span>.
        <br className="3xl:block hidden" /> I specialize in rapidly prototyping and scaling ideas from a mere concept to a tangible, market-ready product.
        <br className="3xl:block hidden" /> My current focus is on the groundbreaking field of{" "}
        <span className="text-AAsecondary keyword-hover">Posthumous AI</span>, exploring the intersection of artificial intelligence and digital legacy. I am driven by the challenge of turning ambitious ideas into reality and building the future of technology.
      </motion.h3>
      <motion.div
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          opacity: { delay: props.finishedLoading ? 0 : 10.8, duration: props.finishedLoading ? 0 : 0.2 },
          y: { delay: props.finishedLoading ? 0 : 10.8, duration: props.finishedLoading ? 0 : 0.2 },
        }}
        className="mt-12"
      >
        <a href={"/resume.pdf"} target={"_blank"} rel="noreferrer">
          <button className=" text-AAsecondary border rounded px-4 sm:px-8 py-3 sm:py-4 border-AAsecondary transition-transform duration-300 ease-out resume-button-hover">
            Check out my resume!
          </button>
        </a>
      </motion.div>
    </div>
  );
};

export default MyName;
