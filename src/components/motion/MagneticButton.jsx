import { motion } from "framer-motion";
import { useRef } from "react";

function MagneticButton({ children, className = "" }) {

  const ref = useRef(null);

  const handleMouseMove = (e) => {

    const element = ref.current;

    if (!element) return;

    const rect = element.getBoundingClientRect();

    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    element.style.transform = `
      translate(${x * 0.15}px, ${y * 0.15}px)
    `;
  };

  const handleMouseLeave = () => {

    const element = ref.current;

    if (!element) return;

    element.style.transform = `
      translate(0px, 0px)
    `;
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.96 }}
      transition={{
        type: "spring",
        stiffness: 150,
        damping: 12,
      }}
      className={className}
    >
      {children}
    </motion.button>
  );
}

export default MagneticButton;