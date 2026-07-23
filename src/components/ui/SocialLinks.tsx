import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
const SocialLinks = () => {
  return (
    <div className="flex gap-5 mt-8">

      <a
        href="https://github.com/georgegegeegegegegegegeg"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaGithub size={28} />
      </a>

      <a
        href="https://www.linkedin.com/in/george-aluku-86794b327"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaLinkedin size={28} />
      </a>

      <a href="mailto:georgealuku460@gmail.com">
        <FaEnvelope size={28} />
      </a>

    </div>
  );
};

export default SocialLinks;