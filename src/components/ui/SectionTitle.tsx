type Props = {
  subtitle: string;
  title: string;
};

const SectionTitle = ({ subtitle, title }: Props) => {
  return (
    <div className="text-center mb-20">

      <p className="uppercase tracking-[0.3em] text-cyan-400 font-semibold">
        {subtitle}
      </p>

      <h2 className="text-5xl font-black mt-3">
        {title}
      </h2>

    </div>
  );
};

export default SectionTitle;