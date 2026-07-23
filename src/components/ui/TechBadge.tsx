type Props = {
  name: string;
};

const TechBadge = ({ name }: Props) => {
  return (
    <div
      className="
      px-4
      py-2
      rounded-full
      border
      border-cyan-400/40
      bg-slate-900/70
      backdrop-blur-md
      text-cyan-300
      shadow-lg
      "
    >
      {name}
    </div>
  );
};

export default TechBadge;