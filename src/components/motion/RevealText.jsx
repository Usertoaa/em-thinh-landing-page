import { motion, useReducedMotion } from "framer-motion";

function RevealText({
  children,
  className = "",
  delay = 0,
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={
        shouldReduceMotion
          ? { opacity: 0 }
          : {
              opacity: 0,
              y: 60,
              filter: "blur(8px)",
            }
      }
      whileInView={
        shouldReduceMotion
          ? { opacity: 1 }
          : {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
            }
      }
      transition={{
        duration: shouldReduceMotion ? 0.4 : 1.2,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      viewport={{
        once: true,
        amount: 0.25,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default RevealText;