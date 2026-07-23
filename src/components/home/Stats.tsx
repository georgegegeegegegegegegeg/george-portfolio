import AnimatedCounter from "../ui/AnimatedCounter";
import { motion } from "framer-motion";

const stats = [
  {
    number: 3,
    suffix: "+",
    label: "Mobile Apps",
  },
  {
    number: 10,
    suffix: "+",
    label: "Completed Projects",
  },
  {
    number: 15,
    suffix: "+",
    label: "Technologies Used",
  },
  {
    number: 2,
    suffix: "",
    label: "Games Built",
  },
];
const Stats = () => {
  return (
    <section className="py-24 bg-slate-900">

      <div className="max-w-6xl mx-auto px-6">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {stats.map((item, index) => (

            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.15,
              }}
              whileHover={{
                y: -10,
              }}
              className="
                rounded-3xl
                bg-slate-950
                border
                border-slate-800
                p-10
                text-center
                hover:border-cyan-400
                hover:shadow-[0_0_35px_rgba(34,211,238,.3)]
                transition
              "
            >

             <h2 className="text-5xl font-black text-cyan-400">
  <AnimatedCounter end={item.number} />
  {item.suffix}
</h2>

              <p className="mt-4 text-slate-400">

                {item.label}

              </p>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default Stats;