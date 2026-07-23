import SectionTitle from "../ui/SectionTitle";
import TechCard from "../ui/TechCard";
import { techStack } from "../../data/techStack";

const TechStack = () => {
  return (
    <section className="py-28 bg-slate-950 px-6">

      <div className="max-w-7xl mx-auto">

        <SectionTitle
          subtitle="Technologies"
          title="Tech Stack"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {techStack.map((tech) => (
            <TechCard
              key={tech.name}
              tech={tech}
            />
          ))}

        </div>

      </div>

    </section>
  );
};

export default TechStack;