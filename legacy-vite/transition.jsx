import { motion } from "framer-motion";

const transition = (OgComponent) => {
  return () => (
    <>
      <OgComponent />

      {/* Transition layers for animating in */}
      <motion.div
        className="page-transition-in"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 0 }}
        transition={{
          duration: 0.7,
          ease: [0.76, 0, 0.24, 1]
        }}
      ></motion.div>

      {/* Transition layers for animating out */}
      <motion.div
        className="page-transition-out"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1 }}
        transition={{
          duration: 0.7,
          ease: [0.76, 0, 0.24, 1],
          delay: 0.1
        }}
      ></motion.div>
    </>
  );
};

export default transition;
