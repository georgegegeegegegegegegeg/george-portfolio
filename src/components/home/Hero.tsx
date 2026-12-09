import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Download, FolderOpen } from "lucide-react";
import SocialLinks from "../ui/SocialLinks";
import Background from "./Background";
import Button from "../ui/Button";
import TechBadge from "../ui/TechBadge";

import heroImage from "../../assets/hero.png";

const Hero = () => {
  return (
    <section
      id="home"
      className="glass-section relative min-h-screen overflow-hidden bg-slate-950"
    >
      <Background />
      <div className="relative z-10 max-w-7xl mx-auto min-h-[calc(100vh-80px)] flex items-center px-6 pt-28 pb-24">
        <div className="glass-panel rounded-[2rem] p-6 sm:p-10 lg:p-12 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center w-full">
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-cyan-300 text-xl mb-4">👋 Hello, I'm</p>

            <h1 className="text-5xl sm:text-6xl lg:text-8xl font-black leading-tight">
              George
              <br />
              Aluku
            </h1>

            <h2 className="mt-6 text-2xl sm:text-3xl text-cyan-300 font-semibold min-h-[2.5rem] sm:min-h-[3rem]">
              <TypeAnimation
                sequence={[
                  "Full Stack Developer",
                  2000,
                  "Flutter Specialist",
                  2000,
                  "Backend Developer",
                  2000,
                  "Unity Game Developer",
                  2000,
                ]}
                speed={50}
                repeat={Infinity}
              />
            </h2>

            <div className="mt-5 flex items-start gap-3">
              <span className="mt-2 w-3 h-3 rounded-full bg-green-500 animate-pulse shrink-0" />
              <span className="text-green-400 font-semibold leading-snug">
                Available for
                <br />
                Internships & Freelance
              </span>
            </div>

            <p className="mt-8 text-slate-300 text-lg leading-8 max-w-xl">
              I'm a Software Development student at Nyeri National Polytechnic
              specializing in Flutter, React, Firebase, Node.js and Unity.
              I enjoy building scalable mobile apps, modern web applications,
              backend systems and interactive games.
            </p>

            <div className="flex flex-col sm:flex-row gap-5 mt-10">
              <Button>
                <span className="flex items-center gap-2">
                  <FolderOpen size={18} />
                  View Projects
                </span>
              </Button>

              <a
                href="/George_Washington_Aluku_CV.pdf"
                download
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline">
                  <span className="flex items-center gap-2">
                    <Download size={18} />
                    Download CV
                  </span>
                </Button>
              </a>
            </div>

            <SocialLinks />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center mt-8 lg:mt-0"
          >
            <div className="absolute w-80 h-80 rounded-full bg-cyan-500 blur-3xl opacity-25" />

            <div className="glass-panel relative rounded-[2rem] p-3 shadow-[0_0_55px_rgba(34,211,238,.2)]">
              <motion.img
                src={heroImage}
                alt="George Washington Aluku"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-72 sm:w-80 lg:w-96 aspect-[4/5] object-cover rounded-[1.4rem] border border-cyan-300/70 mx-auto"
              />
            </div>

            <div className="hidden lg:block absolute -top-5 -left-10">
              <TechBadge name="Flutter" />
            </div>
            <div className="hidden lg:block absolute top-12 -right-8">
              <TechBadge name="Firebase" />
            </div>
            <div className="hidden lg:block absolute bottom-20 -left-10">
              <TechBadge name="React" />
            </div>
            <div className="hidden lg:block absolute bottom-5 -right-6">
              <TechBadge name="Unity" />
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 12, 0] }}
        transition={{ delay: 1.5, repeat: Infinity, duration: 1.8 }}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 text-cyan-300"
      >
        ↓ Scroll
      </motion.div>
    </section>
  );
};

export default Hero;
