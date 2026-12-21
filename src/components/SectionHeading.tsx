type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  light?: boolean;
};

export function SectionHeading({ eyebrow, title, light = false }: SectionHeadingProps) {
  return (
    <div className="section-heading" data-reveal>
      <p className={`eyebrow ${light ? "eyebrow-light" : ""}`}>
        <span />
        {eyebrow}
      </p>
      <h2 className={light ? "title-light" : ""}>{title}</h2>
    </div>
  );
}
