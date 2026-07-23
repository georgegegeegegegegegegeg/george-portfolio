import { FaGithub, FaLinkedin, FaEnvelope, FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 py-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-slate-400 text-center md:text-left">
          © 2026{" "}
          <span className="text-cyan-400 font-semibold">
            George Washington Aluku
          </span>
          . All Rights Reserved.
        </p>

        <div className="flex gap-5 text-slate-400">
          <a
            href="https://github.com/georgegegeegegegegegegeg"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition"
          >
            <FaGithub size={22} />
          </a>

          <a
            href="https://www.linkedin.com/in/george-aluku-86794b327"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition"
          >
            <FaLinkedin size={22} />
          </a>

          <a
            href="mailto:georgealuku460@gmail.com"
            className="hover:text-cyan-400 transition"
          >
            <FaEnvelope size={22} />
          </a>

          <a
            href="https://wa.me/254790274022"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-green-500 transition"
          >
            <FaWhatsapp size={22} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;