import { motion } from "framer-motion";

interface Props {
  tech: any;
}

const TechCard = ({ tech }: Props) => {

  const Icon = tech.icon;

  return (
    <motion.div
      whileHover={{
        y: -10,
        scale: 1.03,
      }}
      className="
      group
      bg-slate-900
      border
      border-slate-800
      rounded-3xl
      p-6
      transition
      hover:border-cyan-400
      hover:shadow-[0_0_40px_rgba(34,211,238,.25)]
      "
    >

      <Icon
        className="
        text-5xl
        text-cyan-400
        mb-5
        transition
        group-hover:rotate-12
        "
      />

      <h3 className="text-2xl font-bold">
        {tech.name}
      </h3>

      <p className="text-slate-400 mt-3">
        {tech.description}
      </p>

      <div className="mt-6">

        <div className="flex justify-between mb-2">

          <span>Experience</span>

          <span>{tech.level}%</span>

        </div>

        <div className="bg-slate-800 rounded-full h-3">

          <motion.div
            whileInView={{
              width: `${tech.level}%`,
            }}
            initial={{
              width: 0,
            }}
            transition={{
              duration: 1,
            }}
            className="bg-cyan-400 h-3 rounded-full"
          />

        </div>

      </div>

    </motion.div>
  );
};

export default TechCard;