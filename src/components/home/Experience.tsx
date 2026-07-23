import { motion } from "framer-motion";
import SectionTitle from "../ui/SectionTitle";

const timeline = [
  {
    year: "2024",
    title: "Started Software Development",
    description:
      "Began learning programming, web development, and mobile application development.",
  },
  {
    year: "2025",
    title: "Built Web Applications",
    description:
      "Developed PHP and MySQL systems including a School Management System.",
  },
  {
    year: "2026",
    title: "Flutter & Unity Projects",
    description:
      "Built a dating application with Firebase and started developing games using Unity.",
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-28 bg-slate-900 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionTitle
          subtitle="Journey"
          title="My Development Journey"
        />

        <div className="space-y-10">
          {timeline.map((item, index) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="border-l-4 border-cyan-400 pl-6"
            >
              <p className="text-cyan-400 font-bold">{item.year}</p>
              <h3 className="text-2xl font-bold mt-2">{item.title}</h3>
              <p className="text-slate-400 mt-3">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;