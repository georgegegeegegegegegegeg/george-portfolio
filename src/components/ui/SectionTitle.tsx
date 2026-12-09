type Props = {
  subtitle: string;
  title: string;
};

const SectionTitle = ({ subtitle, title }: Props) => {
  return (
    <div className="text-center mb-20">
      <p className="uppercase tracking-[0.3em] text-cyan-300 font-semibold">
        {subtitle}
      </p>
      <h2 className="text-4xl sm:text-5xl font-black mt-3 text-white">
        {title}
      </h2>
      <div className="w-20 h-1 rounded-full bg-cyan-400/80 mx-auto mt-6 shadow-[0_0_18px_rgba(34,211,238,.55)]" />
    </div>
  );
};

export default SectionTitle;
