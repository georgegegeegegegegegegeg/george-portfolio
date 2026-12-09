import { motion } from "framer-motion";
import { Smartphone, Database, Gamepad2, Code2 } from "lucide-react";
import SectionTitle from "../ui/SectionTitle";
import Card from "../ui/Card";

const services = [
  {
    icon: <Smartphone size={40} />,
    title: "Mobile Development",
    description:
      "Cross-platform mobile applications built with Flutter and Firebase.",
  },
  {
    icon: <Database size={40} />,
    title: "Backend Development",
    description:
      "Secure APIs, authentication systems, databases, and cloud services.",
  },
  {
    icon: <Gamepad2 size={40} />,
    title: "Game Development",
    description:
      "Interactive 2D and 3D games built using Unity and C#.",
  },
  {
    icon: <Code2 size={40} />,
    title: "Clean Code",
    description:
      "I focus on writing maintainable, scalable, and readable code.",
  },
];

const About = () => {
  return (
    <section id="about" className="glass-section py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          subtitle="About Me"
          title="Passionate About Building Software"
        />

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="glass-panel rounded-3xl p-7 sm:p-9"
          >
            <p className="text-slate-300 text-lg leading-9">
              I'm <span className="text-cyan-300 font-semibold">George Aluku</span>,
              a software developer passionate about creating modern
              mobile applications, scalable backend systems,
              responsive web applications, and interactive Unity games.
            </p>

            <p className="text-slate-300 text-lg leading-9 mt-6">
              I enjoy solving challenging problems,
              learning new technologies,
              and transforming ideas into high-quality digital products
              that deliver excellent user experiences.
            </p>

            <div className="grid grid-cols-2 gap-6 mt-12">
              <div>
                <h2 className="text-5xl font-black text-cyan-300">10+</h2>
                <p className="text-slate-400 mt-2">Projects Built</p>
              </div>
              <div>
                <h2 className="text-5xl font-black text-cyan-300">4+</h2>
                <p className="text-slate-400 mt-2">Technologies</p>
              </div>
            </div>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
              >
                <Card>
                  <div className="text-cyan-300">{service.icon}</div>
                  <h3 className="text-2xl font-bold mt-5">
                    {service.title}
                  </h3>
                  <p className="text-slate-300 mt-4 leading-7">
                    {service.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
