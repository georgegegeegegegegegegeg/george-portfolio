import Card from "./Card";
import TechBadge from "./TechBadge";
import { ExternalLink, Lock } from "lucide-react";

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
    <Card>

      {/* Image */}
      <div className="relative overflow-hidden rounded-xl group">

        <img
          src={image}
          alt={title}
          className="
            w-full
            h-56
            object-cover
            transition-transform
            duration-700
            group-hover:scale-110
          "
        />

        {/* Overlay */}
        <div
          className="
            absolute
            inset-0
            bg-slate-950/70
            opacity-0
            group-hover:opacity-100
            transition
            duration-500
            flex
            items-center
            justify-center
          "
        >
          <button
  onClick={onViewDetails}
  className="
              flex
              items-center
              gap-2
              bg-cyan-500
              hover:bg-cyan-400
              text-white
              px-5
              py-3
              rounded-xl
              font-semibold
              transition
            "
          >
            <ExternalLink size={18} />
            View Details
          </button>
        </div>

      </div>

      {/* Title */}
      <h3 className="text-2xl font-bold mt-6">
        {title}
      </h3>

      {/* Description */}
      <p className="text-slate-400 mt-4 leading-7">
        {description}
      </p>

      {/* Features */}
      <div className="mt-6">

        <h4 className="font-semibold mb-3">
          Key Features
        </h4>

        <ul className="space-y-2">

          {features.map((feature) => (

            <li
              key={feature}
              className="text-slate-400"
            >
              ✓ {feature}
            </li>

          ))}

        </ul>

      </div>

      {/* Technologies */}
      <div className="flex flex-wrap gap-2 mt-6">

        {technologies.map((tech) => (

          <TechBadge
            key={tech}
            name={tech}
          />

        ))}

      </div>

      {/* Footer */}
      <div className="flex justify-between items-center mt-8">

        <span
          className="
            inline-flex
            items-center
            gap-2
            bg-amber-500/20
            text-amber-300
            px-4
            py-2
            rounded-full
            text-sm
          "
        >
          <Lock size={14} />
          {status}
        </span>

      </div>

    </Card>
  );
};

export default ProjectCard;