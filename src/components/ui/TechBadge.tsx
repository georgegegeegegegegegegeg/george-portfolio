type Props = {
  name: string;
};

const TechBadge = ({ name }: Props) => {
  return (
    <div
      className="
        glass-chip
        rounded-full
        px-4
        py-2
        text-cyan-100
        shadow-[0_8px_30px_rgba(8,145,178,.16)]
      "
    >
      {name}
    </div>
  );
};

export default TechBadge;
