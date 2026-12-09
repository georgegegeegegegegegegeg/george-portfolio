type Props = {
  name: string;
};

const TechBadge = ({ name }: Props) => {
  return (
    <div
      className="
        glass-panel
        px-4
        py-2
        rounded-full
        border border-cyan-300/35
        text-cyan-200
        shadow-[0_8px_30px_rgba(8,145,178,.16)]
      "
    >
      {name}
    </div>
  );
};

export default TechBadge;
