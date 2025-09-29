import { motion } from 'framer-motion';

const ChromaticElements = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Large Sphere */}
      <motion.div
        className="absolute w-[600px] h-[600px] top-1/4 -right-64"
        animate={{
          y: [0, -30, 0],
          rotateZ: [0, 360],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <div className="relative w-full h-full">
          {/* Red Layer */}
          <div className="absolute inset-0 bg-red-500/20 rounded-full blur-3xl transform translate-x-2" />
          {/* Blue Layer */}
          <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-3xl transform -translate-x-2" />
          {/* Base Layer */}
          <div className="absolute inset-0 bg-white/10 rounded-full blur-3xl" />
        </div>
      </motion.div>

      {/* Medium Ring */}
      <motion.div
        className="absolute w-[400px] h-[400px] -left-32 top-1/3"
        animate={{
          y: [0, 40, 0],
          rotateY: [0, 360],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <div className="relative w-full h-full">
          {/* Red Layer */}
          <div className="absolute inset-0 border-[40px] border-red-500/20 rounded-full blur-2xl transform translate-x-1" />
          {/* Blue Layer */}
          <div className="absolute inset-0 border-[40px] border-blue-500/20 rounded-full blur-2xl transform -translate-x-1" />
          {/* Base Layer */}
          <div className="absolute inset-0 border-[40px] border-white/10 rounded-full blur-2xl" />
        </div>
      </motion.div>

      {/* Small Floating Cube */}
      <motion.div
        className="absolute w-[200px] h-[200px] right-1/4 bottom-1/4"
        animate={{
          y: [0, -20, 0],
          rotateY: [0, 360],
          rotateX: [45, 405],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <div className="relative w-full h-full preserve-3d">
          {/* Red Layer */}
          <div className="absolute inset-0 bg-red-500/30 rounded-lg blur-xl transform translate-x-0.5" />
          {/* Blue Layer */}
          <div className="absolute inset-0 bg-blue-500/30 rounded-lg blur-xl transform -translate-x-0.5" />
          {/* Base Layer */}
          <div className="absolute inset-0 bg-white/20 rounded-lg blur-xl" />
        </div>
      </motion.div>

      {/* Prismatic Light Rays */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-0 left-1/4 w-px h-[500px] bg-gradient-to-b from-transparent via-white/20 to-transparent transform -rotate-45"
          animate={{
            opacity: [0, 1, 0],
            height: ['0px', '500px', '0px'],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            repeatDelay: 1,
          }}
        />
        <motion.div
          className="absolute top-1/4 right-1/3 w-px h-[300px] bg-gradient-to-b from-transparent via-white/20 to-transparent transform rotate-45"
          animate={{
            opacity: [0, 1, 0],
            height: ['0px', '300px', '0px'],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatDelay: 2,
          }}
        />
      </div>
    </div>
  );
};

export default ChromaticElements;