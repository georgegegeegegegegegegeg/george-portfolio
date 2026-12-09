import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

const Navbar = () => {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sections = links.map((link) => document.getElementById(link.id));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { threshold: 0.6 }
    );

    sections.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`glass-nav fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-slate-950/75" : "bg-slate-950/40"
      }`}
    >
      <div className="max-w-7xl mx-auto h-16 lg:h-20 flex items-center justify-between px-6">
        <motion.a
          href="#home"
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-3"
        >
          <motion.div
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
            className="w-12 h-12 rounded-full bg-cyan-500/90 flex items-center justify-center text-slate-950 font-black text-xl shadow-lg shadow-cyan-500/40 ring-1 ring-white/30"
          >
            G
          </motion.div>

          <div className="hidden lg:block">
            <h2 className="text-xl font-bold text-white">George Aluku</h2>
            <p className="text-xs text-cyan-400">Full Stack Developer</p>
          </div>
        </motion.a>

        <div className="hidden md:flex gap-8">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`relative py-2 px-1 transition-all duration-300 ${
                active === link.id
                  ? "text-cyan-300"
                  : "text-slate-300 hover:text-cyan-300"
              }`}
            >
              {link.label}
              {active === link.id && (
                <motion.div
                  layoutId="activeLink"
                  className="absolute left-0 right-0 -bottom-1 h-0.5 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,.8)]"
                />
              )}
            </a>
          ))}
        </div>

        <motion.button
          whileTap={{ scale: 0.9 }}
          whileHover={{ scale: 1.1 }}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          className="md:hidden text-cyan-300"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </motion.button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="glass-panel md:hidden border-t border-white/10"
        >
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="block px-6 py-4 text-slate-200 hover:bg-cyan-400/10 hover:text-cyan-300 transition"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
