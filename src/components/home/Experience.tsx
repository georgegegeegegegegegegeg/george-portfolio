import { motion } from "framer-motion";
import { Code2 } from "lucide-react";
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
    <section id="experience" className="glass-section relative overflow-hidden px-6 py-28">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-500/[0.07] blur-3xl" />
      <div className="relative mx-auto max-w-5xl">
        <SectionTitle subtitle="Journey" title="My Development Journey" />

        <div className="relative space-y-5 before:absolute before:bottom-8 before:left-[1.15rem] before:top-8 before:w-px before:bg-gradient-to-b before:from-cyan-300/70 before:via-blue-400/30 before:to-transparent sm:before:left-6">
          {timeline.map((item, index) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="glass-card relative ml-3 rounded-2xl p-6 pl-12 sm:ml-0 sm:p-8 sm:pl-16"
            >
              <span className="absolute left-[-0.2rem] top-8 flex h-7 w-7 items-center justify-center rounded-full border border-cyan-200/50 bg-slate-900 text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,.2)] sm:left-[0.8rem]">
                <Code2 size={13} />
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-cyan-300/25 bg-cyan-400/10 px-3 py-1 text-sm font-semibold text-cyan-200">
                  {item.year}
                </span>
                <span className="h-px flex-1 bg-gradient-to-r from-cyan-300/25 to-transparent" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-white sm:text-2xl">{item.title}</h3>
              <p className="mt-3 leading-7 text-slate-300">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
