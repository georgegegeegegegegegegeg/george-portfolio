import { motion } from "framer-motion";

const blobs = [
  "top-10 left-10",
  "top-40 right-20",
  "bottom-20 left-1/3",
  "bottom-10 right-10",
];

const Background = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {blobs.map((position, index) => (
        <motion.div
          key={index}
          className={`absolute ${position} w-72 h-72 rounded-full bg-cyan-500/10 blur-3xl`}
          animate={{
            y: [0, -25, 0],
            x: [0, 15, 0],
          }}
          transition={{
            duration: 8 + index,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

export default Background;