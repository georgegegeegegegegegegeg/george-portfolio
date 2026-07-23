import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";

const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", toggleVisibility);

    return () => {
      window.removeEventListener("scroll", toggleVisibility);
    };
  }, []);

  return (
    visible && (
      <button
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: "smooth",
          })
        }
        className="
          fixed
          bottom-6
          right-6
          w-12
          h-12
          rounded-full
          bg-cyan-500
          text-white
          shadow-lg
          hover:bg-cyan-400
          transition
          z-50
        "
      >
        <FaArrowUp className="mx-auto" />
      </button>
    )
  );
};

export default BackToTop;