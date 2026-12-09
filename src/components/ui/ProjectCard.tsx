import Card from "./Card";
import TechBadge from "./TechBadge";
import { ExternalLink, Lock, ArrowUpRight } from "lucide-react";

interface Props {
  title: string;
  image: string;
  description: string;
  technologies: string[];
  features: string[];
  challenges: string[];
  lessons: string[];
  github: string;
  demo: string;
  status: string;
  onViewDetails: () => void;
}

const ProjectCard = ({
  title,
  image,
  description,
  technologies,
  features,
  status,
  onViewDetails,
}: Props) => {
  return (
    <div className="project-glass-motion h-full rounded-3xl">
      <Card>
        <div className="relative -mx-2 -mt-2 overflow-hidden rounded-2xl border border-white/10 bg-slate-950/60">
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/10 to-transparent opacity-90" />
          <div className="absolute left-4 top-4 rounded-full border border-white/20 bg-slate-950/55 px-3 py-1 text-xs font-medium text-cyan-100 backdrop-blur-xl">
            Featured project
          </div>
          <div className="absolute inset-0 flex items-center justify-center bg-slate-950/55 opacity-0 backdrop-blur-[2px] transition duration-500 group-hover:opacity-100">
            <button
              type="button"
              onClick={onViewDetails}
              className="flex translate-y-3 items-center gap-2 rounded-xl border border-cyan-200/40 bg-cyan-400/90 px-5 py-3 font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition duration-300 hover:-translate-y-1 hover:bg-cyan-300 group-hover:translate-y-0"
            >
              <ExternalLink size={18} />
              View Details
            </button>
          </div>
          <div className="absolute bottom-4 right-4 rounded-full border border-white/15 bg-slate-950/55 p-2 text-cyan-200 backdrop-blur-xl">
            <ArrowUpRight size={18} />
          </div>
        </div>

        <div className="mt-6 flex items-start justify-between gap-3">
          <h3 className="text-2xl font-bold tracking-tight text-white transition-colors group-hover:text-cyan-200">
            {title}
          </h3>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-amber-300/20 bg-amber-400/10 px-3 py-1.5 text-xs font-medium text-amber-200">
            <Lock size={12} />
            {status}
          </span>
        </div>

        <p className="mt-4 leading-7 text-slate-300">{description}</p>

        <div className="project-feature-panel mt-6 rounded-2xl border border-white/[0.12] p-4">
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-cyan-200">
            Key features
          </h4>
          <ul className="space-y-2.5">
            {features.map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-sm leading-6 text-slate-300">
                <span className="mt-0.5 text-cyan-300">✓</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <TechBadge key={tech} name={tech} />
          ))}
        </div>

        <button
          type="button"
          onClick={onViewDetails}
          className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-300/25 bg-cyan-400/[0.07] px-4 py-3 font-semibold text-cyan-200 transition hover:border-cyan-300/60 hover:bg-cyan-400/15 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
        >
          Explore project
          <ArrowUpRight size={17} />
        </button>
      </Card>
    </div>
  );
};

export default ProjectCard;
