import { motion } from "framer-motion";

const LoadingScreen = () => {
  return (
    <motion.div
      className="fixed inset-0 bg-slate-950 flex flex-col items-center justify-center z-[9999]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Logo */}
      <motion.h1
        className="text-7xl font-black text-cyan-400"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{
          type: "spring",
          stiffness: 120,
          damping: 10,
        }}
      >
        {"<G/>"}
      </motion.h1>

      <motion.h2
        className="mt-6 text-4xl font-bold text-white"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: .5 }}
      >
        George Aluku
      </motion.h2>

      <motion.p
        className="text-slate-400 mt-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: .8 }}
      >
        Software Developer
      </motion.p>

      {/* Loading Bar */}
      <div className="w-72 h-2 rounded-full bg-slate-800 overflow-hidden mt-10">
        <motion.div
          className="h-full bg-cyan-400"
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{
            duration: 2.3,
            ease: "easeInOut",
          }}
        />
      </div>

      <motion.p
        className="text-cyan-400 mt-5"
        animate={{
          opacity: [0.4, 1, 0.4],
        }}
        transition={{
          repeat: Infinity,
          duration: 1.2,
        }}
      >
        Loading Portfolio...
      </motion.p>
    </motion.div>
  );
};

export default LoadingScreen;