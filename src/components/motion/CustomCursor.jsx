import { useEffect, useState } from "react";
import { motion } from "framer-motion";

function CustomCursor() {

  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {

    const updateMouse = (e) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", updateMouse);

    return () => {
      window.removeEventListener("mousemove", updateMouse);
    };

  }, []);

  return (
    <motion.div
      animate={{
        x: position.x - 12,
        y: position.y - 12,
      }}
      transition={{
        type: "spring",
        stiffness: 500,
        damping: 28,
        mass: 0.5,
      }}
      className="fixed top-0 left-0 w-6 h-6 rounded-full bg-white/80 backdrop-blur-sm pointer-events-none z-[9999] mix-blend-difference"
    />
  );
}

export default CustomCursor;