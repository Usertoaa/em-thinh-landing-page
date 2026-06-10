import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";

import Container from "./components/layout/Container";
import Navbar from "./components/layout/Navbar";

import SmoothScroll from "./components/motion/SmoothScroll";
import CustomCursor from "./components/motion/CustomCursor";
import MagneticButton from "./components/motion/MagneticButton";
import ScrollProgress from "./components/motion/ScrollProgress";
import RevealText from "./components/motion/RevealText";
import AmbientParticles from "./components/motion/AmbientParticles";

import heroImage from "./assets/hero.jpg.avif";

import lifestyle1 from "./assets/lifestyle-1.jpg";
import lifestyle2 from "./assets/lifestyle-2.jpg";
import lifestyle3 from "./assets/lifestyle-3.jpg";

import portraitImage from "./assets/portrait.jpg.png";

function App() {

  const { scrollY } = useScroll();

const heroImageY = useTransform(
  scrollY,
  [0, 600],
  [0, 80]
);

  return (
    <SmoothScroll>

      {window.innerWidth > 768 && <CustomCursor />}

      <ScrollProgress />

      <AmbientParticles /> 

      <main className="relative min-h-screen overflow-hidden bg-[var(--color-background)] text-white">

        {/* BACKGROUND LIGHTING */}

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-[var(--color-primary)] opacity-20 blur-[180px] rounded-full pointer-events-none" />

        <div className="absolute top-[30%] right-[-200px] w-[500px] h-[500px] bg-[var(--color-accent)] opacity-10 blur-[160px] rounded-full pointer-events-none" />

        {/* NAVBAR */}

        <Navbar />

        {/* HERO */}

        <section
  id="hero"
  className="relative pt-48 pb-32 md:pt-56 md:pb-40 z-10"
>

          <Container>

            <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">

              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 1,
                  ease: "easeOut",
                }}
                className="space-y-8"
              >

                <div className="space-y-8">

                  <p
  className="
    text-xs
    uppercase
    tracking-[0.45em]
    text-[var(--color-accent)]
    font-medium
  "
>
                    Em Thịnh kể chuyện BĐS
                  </p>

                  <RevealText
  className="
    text-5xl
    md:text-7xl
    lg:text-[5.5rem]
    leading-[0.95]
    tracking-[-0.05em]
    max-w-5xl
    font-[500]
    text-white
  "
  
>
  Không chỉ là nơi để ở.
  <br />
  Đây là nơi định nghĩa
  <br />
  chuẩn sống mới phía Tây Sài Gòn.
</RevealText>

                  <p
  className="
    max-w-xl
    text-zinc-400
    text-lg
    md:text-xl
    leading-[1.9]
    font-light
  "
>
                    Một trải nghiệm bất động sản mang cảm xúc,
                    cinematic và đầy tính con người —
                    dành cho những ai đang tìm kiếm nhiều hơn
                    một căn hộ thông thường.
                  </p>

                </div>

                <div className="flex flex-wrap gap-4">

                  <MagneticButton className="px-7 py-4 rounded-full bg-white text-black font-medium transition duration-300 hover:bg-zinc-200 shadow-2xl">
                   Khám phá dự án
                  </MagneticButton>

                  <MagneticButton className="px-7 py-4 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-white transition duration-300 hover:bg-white/10">
                   Câu chuyện của em
                  </MagneticButton>
                </div>

              </motion.div>

              <motion.div
  initial={{ opacity: 0, scale: 0.95 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{
    duration: 1.2,
    ease: "easeOut",
  }}
  style={{
    y: heroImageY,
  }}
  className="relative group"
>

                <div className="absolute -inset-10 bg-[var(--color-primary)] opacity-20 blur-[120px] rounded-full" />

                <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-sm">

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent z-10" />

                  <img
                    src={heroImage}
                    alt="Hero"
                    className="
  w-full
  h-[420px]
  md:h-[700px]
  object-cover

  transition-all
  duration-[1800ms]
  ease-out

  group-hover:scale-[1.08]
  group-hover:rotate-[0.5deg]
  group-hover:brightness-110
"
                  />

                </div>

              </motion.div>

            </div>

          </Container>

        </section>

        {/* STORYTELLING */}

        <section
  id="story"
  className="relative py-36 md:py-48 z-10"
>

  <Container>

            <div className="max-w-4xl mx-auto text-center">

              <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 1,
                  ease: "easeOut",
                }}
                viewport={{ once: true }}
                className="space-y-10"
              >

                <p
  className="
    text-xs
    uppercase
    tracking-[0.45em]
    text-[var(--color-accent)]
    font-medium
  "
>
  Một góc nhìn khác về bất động sản
</p>

                <h2
  className="
    text-4xl
    md:text-6xl
    lg:text-[4.5rem]
    leading-[0.98]
    tracking-[-0.04em]
    text-white
  "
  style={{
    fontFamily: "var(--font-heading)",
  }}
>
                  Bất động sản không chỉ là giá tiền.
                  <br />
                  Mà là nơi cuộc sống thật sự bắt đầu.
                </h2>

                <p
  className="
    max-w-3xl
    mx-auto
    text-zinc-400
    text-lg
    md:text-xl
    leading-[1.9]
    font-light
  "
>
                  Với một số người,
                  một căn nhà chỉ là tài sản.
                  Nhưng với nhiều gia đình,
                  đó là nơi con cái lớn lên,
                  nơi những buổi tối bình yên bắt đầu,
                  và là môi trường sống ảnh hưởng tới cả tương lai phía trước.
                </p>

              </motion.div>

            </div>

          </Container>

        </section>

        {/* LIFESTYLE */}

        <section
  id="lifestyle"
  className="relative pb-36 md:pb-48 z-10"
>

          <Container>

            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1,
                ease: "easeOut",
              }}
              viewport={{ once: true }}
              className="space-y-16"
            >

              <div className="space-y-8 max-w-3xl">

                <p
  className="
    text-xs
    uppercase
    tracking-[0.45em]
    text-[var(--color-accent)]
    font-medium
  "
>
  Lifestyle Experience
</p>

                <h2
  className="
    text-4xl
    md:text-6xl
    lg:text-[4.5rem]
    leading-[0.98]
    tracking-[-0.04em]
    text-white
  "
  style={{
    fontFamily: "var(--font-heading)",
  }}
>
                  Một hệ sinh thái sống
                  dành cho những người muốn
                  nhiều hơn một nơi để trở về.
                </h2>

              </div>

              <div className="grid md:grid-cols-2 gap-6">

                <div className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-sm">

                  <img
                    src={lifestyle1}
                    alt=""
                    className="
  h-[500px]
  w-full
  object-cover

  transition-all
  duration-[1600ms]
  ease-out

  group-hover:scale-[1.07]
  group-hover:brightness-110
"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                  <div className="absolute bottom-0 left-0 p-8 space-y-4">

                    <h3
  className="text-3xl md:text-4xl tracking-[-0.03em]"
  style={{
    fontFamily: "var(--font-heading)",
  }}
>
                      Không gian sống
                    </h3>

                    <p className="max-w-md text-zinc-300 leading-relaxed">
                      Một nơi mà mỗi buổi sáng thức dậy,
                      bạn cảm thấy dễ thở hơn giữa nhịp sống đô thị.
                    </p>

                  </div>

                </div>

                <div className="space-y-8">

                  <div className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-sm">

                    <img
                      src={lifestyle2}
                      alt=""
                      className="
  h-[240px]
  w-full
  object-cover

  transition-all
  duration-[1600ms]
  ease-out

  group-hover:scale-[1.07]
  group-hover:brightness-110
"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                    <div className="absolute bottom-0 left-0 p-6">

                      <h3
  className="text-3xl md:text-4xl tracking-[-0.03em]"
  style={{
    fontFamily: "var(--font-heading)",
  }}
>
                        Green Living
                      </h3>

                    </div>

                  </div>

                  <div className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-sm">

                    <img
                      src={lifestyle3}
                      alt=""
                      className="
  h-[240px]
  w-full
  object-cover

  transition-all
  duration-[1600ms]
  ease-out

  group-hover:scale-[1.07]
  group-hover:brightness-110
"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                    <div className="absolute bottom-0 left-0 p-6">

                      <h3
  className="text-2xl md:text-3xl tracking-[-0.03em]"
  style={{
    fontFamily: "var(--font-heading)",
  }}
>
                        Resort Experience
                      </h3>

                    </div>

                  </div>

                </div>

              </div>

            </motion.div>

          </Container>

        </section>

        {/* PERSONAL STORY */}

        <section
  id="about"
  className="relative pb-36 md:pb-48 z-10"
>

          <Container>

            <div className="grid lg:grid-cols-2 gap-16 items-center">

              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 1,
                  ease: "easeOut",
                }}
                viewport={{ once: true }}
                className="relative"
              >

                <div className="absolute -inset-8 bg-[var(--color-primary)] opacity-20 blur-[100px] rounded-full" />

                <div className="relative overflow-hidden rounded-[32px] border border-white/10">

                  <img
                    src={portraitImage}
                    alt=""
                    className="
  w-full
  h-[700px]
  object-cover

  transition-all
  duration-[1800ms]
  ease-out

  hover:scale-[1.03]
  hover:brightness-105
"
                  />

                </div>

              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 1,
                  ease: "easeOut",
                }}
                viewport={{ once: true }}
                className="space-y-8"
              >

                <p
  className="
    text-xs
    uppercase
    tracking-[0.45em]
    text-[var(--color-accent)]
    font-medium
  "
>
  Personal Story
</p>

                <h2
  className="
    text-4xl
    md:text-6xl
    lg:text-[4.5rem]
    leading-[0.98]
    tracking-[-0.04em]
    text-white
  "
  style={{
    fontFamily: "var(--font-heading)",
  }}
>
                  Em không muốn
                  trở thành một người
                  chỉ chăm chăm chốt deal.
                </h2>

                <div
  className="
    space-y-6
    text-zinc-400
    text-lg
    leading-[1.9]
    font-light
  "
>

                  <p>
                    Với em,
                    bất động sản chưa bao giờ chỉ là một tài sản.
                  </p>

                  <p>
                    Điều em muốn làm là:
                    giúp khách hàng tìm được một nơi thật sự phù hợp với cuộc sống của họ.
                  </p>

                </div>

                <button className="px-7 py-4 rounded-full bg-white text-black font-medium transition duration-300 hover:scale-[1.02] hover:bg-zinc-200 shadow-2xl">
                  Kết nối cùng em
                </button>

              </motion.div>

            </div>

          </Container>

        </section>

        {/* FINAL CTA */}

        <section
  id="contact"
  className="relative pb-40 md:pb-52 z-10"
>

          <Container>

            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1,
                ease: "easeOut",
              }}
              viewport={{ once: true }}
              className="relative overflow-hidden rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-xl p-10 md:p-20 text-center"
            >

              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent" />

              <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[500px] h-[500px] bg-[var(--color-primary)] opacity-10 blur-[140px] rounded-full" />

              <div className="relative z-10 max-w-4xl mx-auto space-y-10">

                <p
  className="
    text-xs
    uppercase
    tracking-[0.45em]
    text-[var(--color-accent)]
    font-medium
  "
>
  Một lời mời kết nối
</p>

                <h2
  className="
    text-4xl
    md:text-7xl
    lg:text-[5rem]
    leading-[0.98]
    tracking-[-0.05em]
    text-white
  "
  style={{
    fontFamily: "var(--font-heading)",
  }}
>
                  Có thể căn nhà phù hợp nhất
                  không phải là căn đắt nhất.
                </h2>

                <p
  className="
    max-w-2xl
    mx-auto
    text-zinc-400
    text-lg
    md:text-xl
    leading-[1.9]
    font-light
  "
>
                  Nếu em muốn bắt đầu bằng một cuộc trò chuyện nhẹ nhàng,
                  anh luôn sẵn sàng đồng hành cùng em.
                </p>

                <div className="flex flex-wrap justify-center gap-6 md:gap-8">

                  <button className="px-8 py-5 rounded-full bg-white text-black font-medium transition duration-300 hover:scale-[1.03] hover:bg-zinc-200 shadow-2xl">
                    Kết nối với em Thịnh
                  </button>

                  <button className="px-8 py-5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-white transition duration-300 hover:bg-white/10 hover:scale-[1.03]">
                    Xem thêm dự án
                  </button>

                </div>

              </div>

            </motion.div>

          </Container>

        </section>

      </main>

    </SmoothScroll>
  );
}

export default App;