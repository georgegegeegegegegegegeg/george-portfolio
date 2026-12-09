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
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="glass-panel relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-cyan-200/20 shadow-[0_30px_100px_rgba(0,0,0,.6)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-slate-950/65 p-5 backdrop-blur-2xl sm:p-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300">Project overview</p>
            <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">{project.title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-300 transition hover:border-cyan-300/40 hover:bg-cyan-400/10 hover:text-cyan-200"
          >
            <X size={22} />
          </button>
        </div>

        <div className="relative overflow-hidden border-b border-white/10">
          <img src={project.image} alt={project.title} className="h-56 w-full object-cover sm:h-80" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" />
        </div>

        <div className="p-6 sm:p-8">
          <p className="leading-8 text-slate-300">{project.description}</p>

          <h3 className="mb-4 mt-8 text-xl font-bold text-white">Technologies</h3>
          <div className="flex flex-wrap gap-3">
            {project.technologies.map((tech: string) => (
              <TechBadge key={tech} name={tech} />
            ))}
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-slate-950/25 p-5">
              <h3 className="mb-4 text-lg font-bold text-white">Features</h3>
              <ul className="space-y-2 text-slate-300">
                {project.features.map((feature: string) => (
                  <li key={feature}>✅ {feature}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-950/25 p-5">
              <h3 className="mb-4 text-lg font-bold text-white">Challenges</h3>
              <ul className="space-y-2 text-slate-300">
                {project.challenges.map((item: string) => (
                  <li key={item}>⚡ {item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-slate-950/25 p-5">
            <h3 className="mb-4 text-lg font-bold text-white">What I Learned</h3>
            <ul className="space-y-2 text-slate-300">
              {project.lessons.map((lesson: string) => (
                <li key={lesson}>📚 {lesson}</li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/20 bg-amber-400/10 px-4 py-2 text-amber-200">
              <Lock size={16} />
              {project.status}
            </span>
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.06] px-5 py-2 text-slate-100 transition hover:border-cyan-300/30"
              >
                <FaGithub size={18} />
                GitHub
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-xl border border-cyan-200/30 bg-cyan-400/90 px-5 py-2 font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                <ExternalLink size={18} />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
