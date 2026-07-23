import { motion } from "framer-motion";
import {
  SiFlutter,
  SiFirebase,
  SiReact,
  SiTypescript,
  SiPhp,
  SiMysql,
  SiUnity,
  SiGit,
  SiGithub,
} from "react-icons/si";

import Card from "../ui/Card";
import SectionTitle from "../ui/SectionTitle";

const skills = [
  { name: "Flutter", icon: <SiFlutter size={42} /> },
  { name: "Firebase", icon: <SiFirebase size={42} /> },
  { name: "React", icon: <SiReact size={42} /> },
  { name: "TypeScript", icon: <SiTypescript size={42} /> },
  { name: "PHP", icon: <SiPhp size={42} /> },
  { name: "MySQL", icon: <SiMysql size={42} /> },
  { name: "Unity", icon: <SiUnity size={42} /> },
  { name: "Git", icon: <SiGit size={42} /> },
  { name: "GitHub", icon: <SiGithub size={42} /> },
];

const Skills = () => {
  return (
    <section id="skills" className="py-28 bg-slate-950 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          subtitle="Skills"
          title="Technologies I Use"
        />

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card>
                <div className="flex flex-col items-center py-4">
                  <div className="text-cyan-400">{skill.icon}</div>

                  <h3 className="mt-4 text-xl font-bold">
                    {skill.name}
                  </h3>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;