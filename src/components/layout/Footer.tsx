import { FaGithub, FaLinkedin, FaEnvelope, FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="glass-nav border-t border-white/10 py-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-slate-300 text-center md:text-left">
          © 2026{" "}
          <span className="text-cyan-300 font-semibold">
            George Washington Aluku
          </span>
          . All Rights Reserved.
        </p>

        <div className="flex gap-5 text-slate-300">
          <a
            href="https://github.com/georgegegeegegegegegegeg"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-cyan-300 transition"
          >
            <FaGithub size={22} />
          </a>

          <a
            href="https://www.linkedin.com/in/george-aluku-86794b327"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-cyan-300 transition"
          >
            <FaLinkedin size={22} />
          </a>

          <a
            href="mailto:georgealuku460@gmail.com"
            aria-label="Email"
            className="hover:text-cyan-300 transition"
          >
            <FaEnvelope size={22} />
          </a>

          <a
            href="https://wa.me/254790274022"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="hover:text-green-400 transition"
          >
            <FaWhatsapp size={22} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
