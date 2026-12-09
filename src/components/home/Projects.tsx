import { useState } from "react";
import { motion } from "framer-motion";

import SectionTitle from "../ui/SectionTitle";
import ProjectCard from "../ui/ProjectCard";
import ProjectModal from "../ui/ProjectModal";

import { projects } from "../../data/projects";

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<any>(null);

  return (
    <section id="projects" className="glass-section py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionTitle subtitle="Portfolio" title="Featured Projects" />

        <p className="text-center text-slate-300 max-w-3xl mx-auto mb-16">
          These projects demonstrate my experience building mobile applications,
          backend systems, responsive web applications, and interactive games using
          modern technologies.
        </p>

        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
              }}
            >
              <ProjectCard
                title={project.title}
                image={project.image}
                description={project.description}
                technologies={project.technologies}
                features={project.features}
                challenges={project.challenges}
                lessons={project.lessons}
                github={project.github}
                demo={project.demo}
                status={project.status}
                onViewDetails={() => setSelectedProject(project)}
              />
            </motion.div>
          ))}
        </div>
      </div>

      <ProjectModal
        open={selectedProject !== null}
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

export default Projects;
