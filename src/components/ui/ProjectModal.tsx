import { X, Lock, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import TechBadge from "./TechBadge";

interface Props {
  open: boolean;
  onClose: () => void;
  project: any;
}

const ProjectModal = ({ open, onClose, project }: Props) => {
  if (!open || !project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-6"
      onClick={onClose}
    >
      <div
        className="bg-slate-900 rounded-3xl max-w-5xl w-full max-h-[90vh] overflow-y-auto border border-slate-700"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-slate-800">
          <h2 className="text-3xl font-bold">{project.title}</h2>

          <button
            onClick={onClose}
            className="hover:text-cyan-400 transition"
          >
            <X size={28} />
          </button>
        </div>

        {/* Image */}
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-80 object-cover"
        />

        <div className="p-8">

          <p className="text-slate-400 leading-8">
            {project.description}
          </p>

          {/* Technologies */}

          <h3 className="text-xl font-bold mt-8 mb-4">
            Technologies
          </h3>

          <div className="flex flex-wrap gap-3">
            {project.technologies.map((tech: string) => (
              <TechBadge key={tech} name={tech} />
            ))}
          </div>

          {/* Features */}

          <h3 className="text-xl font-bold mt-8 mb-4">
            Features
          </h3>

          <ul className="space-y-2">
            {project.features.map((feature: string) => (
              <li key={feature}>✅ {feature}</li>
            ))}
          </ul>

          {/* Challenges */}

          <h3 className="text-xl font-bold mt-8 mb-4">
            Challenges
          </h3>

          <ul className="space-y-2">
            {project.challenges.map((item: string) => (
              <li key={item}>⚡ {item}</li>
            ))}
          </ul>

          {/* Lessons */}

          <h3 className="text-xl font-bold mt-8 mb-4">
            What I Learned
          </h3>

          <ul className="space-y-2">
            {project.lessons.map((lesson: string) => (
              <li key={lesson}>📚 {lesson}</li>
            ))}
          </ul>

          {/* Footer */}

          <div className="flex flex-wrap gap-4 mt-10">

            <span className="flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/20 text-amber-300">
              <Lock size={16} />
              {project.status}
            </span>

            <button
              disabled={!project.github}
              className="flex items-center gap-2 px-5 py-2 rounded-xl bg-slate-800 disabled:opacity-40"
            >
              <FaGithub size={18} />
              GitHub
            </button>

            <button
              disabled={!project.demo}
              className="flex items-center gap-2 px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40"
            >
              <ExternalLink size={18} />
              Live Demo
            </button>

          </div>

        </div>

      </div>
    </div>
  );
};

export default ProjectModal;