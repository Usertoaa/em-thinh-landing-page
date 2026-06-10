import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const navItems = [
  { label: "Lifestyle", id: "lifestyle" },
  { label: "Câu chuyện", id: "story" },
  { label: "Về em", id: "about" },
];

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = ["hero", "story", "lifestyle", "about", "contact"];

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);

        if (!element) continue;

        const rect = element.getBoundingClientRect();

        if (rect.top <= 150 && rect.bottom >= 150) {
          setActiveSection(sectionId);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 1,
          ease: "easeOut",
        }}
        className="fixed top-0 left-0 w-full z-50"
      >
        <div className="px-4 md:px-8 pt-5">

          <div className="max-w-[1280px] mx-auto">

            <motion.div
              animate={{
                height: isScrolled ? 68 : 80,
                paddingLeft: isScrolled ? 24 : 32,
                paddingRight: isScrolled ? 24 : 32,
              }}
              transition={{
                duration: 0.4,
                ease: "easeOut",
              }}
              className={`
                rounded-full
                border border-white/10

                ${
                  isScrolled
                    ? "bg-black/60 backdrop-blur-2xl"
                    : "bg-white/[0.04] backdrop-blur-2xl"
                }

                shadow-[0_8px_32px_rgba(0,0,0,0.35)]

                flex items-center justify-between

                transition-all duration-500
              `}
            >

              {/* LOGO */}

              <a
                href="#hero"
                className="
                  text-xs
                  uppercase
                  tracking-[0.45em]
                  text-[var(--color-accent)]
                  font-medium
                "
              >
                Em Thịnh BĐS
              </a>

              {/* DESKTOP NAV */}

              <nav
                className="
                  hidden md:flex
                  items-center
                  gap-10
                  text-sm
                "
              >
                {navItems.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`
                      transition duration-300

                      ${
                        activeSection === item.id
                          ? "text-white"
                          : "text-zinc-400 hover:text-white"
                      }
                    `}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              {/* DESKTOP CTA */}

              <motion.a
                href="#contact"
                whileHover={{
                  y: -2,
                  scale: 1.03,
                }}
                whileTap={{
                  scale: 0.98,
                }}
                className="
                  hidden md:block

                  relative
                  overflow-hidden

                  px-6 py-3
                  rounded-full

                  bg-white
                  text-black

                  text-sm
                  font-medium

                  shadow-[0_10px_30px_rgba(255,255,255,0.15)]
                "
              >
                <span className="relative z-10">
                  Kết nối
                </span>
              </motion.a>

              {/* MOBILE MENU BUTTON */}

              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="
                  md:hidden
                  text-white
                  text-2xl
                "
              >
                {isMenuOpen ? "✕" : "☰"}
              </button>

            </motion.div>

          </div>

        </div>

      </motion.header>

      {/* MOBILE MENU */}

      <AnimatePresence>

        {isMenuOpen && (
          <motion.div
            initial={{
              opacity: 0,
              y: -20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -20,
            }}
            transition={{
              duration: 0.3,
            }}
            className="
              fixed
              top-28
              left-4
              right-4
              z-40

              rounded-3xl

              border border-white/10
              bg-black/80
              backdrop-blur-2xl

              p-8

              md:hidden
            "
          >

            <div className="flex flex-col gap-6">

              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setIsMenuOpen(false)}
                  className={`
                    text-lg

                    ${
                      activeSection === item.id
                        ? "text-white"
                        : "text-zinc-400"
                    }
                  `}
                >
                  {item.label}
                </a>
              ))}

              <a
                href="#contact"
                onClick={() => setIsMenuOpen(false)}
                className="
                  mt-4

                  px-6 py-4
                  rounded-full

                  bg-white
                  text-black

                  text-center
                  font-medium
                "
              >
                Kết nối cùng em
              </a>

            </div>

          </motion.div>
        )}

      </AnimatePresence>
    </>
  );
}

export default Navbar;  