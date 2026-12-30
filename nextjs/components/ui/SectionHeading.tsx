type Props = {
  title: string;
  eyebrow?: string;
  description?: string;
  align?: "center" | "left";
};

export default function SectionHeading({
  title,
  eyebrow,
  description,
  align = "center",
}: Props) {
  const center = align === "center";

  return (
    <div className={center ? "text-center" : "text-left"} data-aos="fade-up">
      {eyebrow && (
        <p className="mb-2 text-sm font-semibold tracking-widest text-ink/70 uppercase">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl leading-tight font-bold text-brand-dark lg:text-5xl">
        {title}
      </h2>
      <div
        className={`mt-3 h-1 w-20 rounded-full bg-gold ${center ? "mx-auto" : ""}`}
      />
      {description && (
        <p className={`mt-4 max-w-2xl text-lg ${center ? "mx-auto" : ""}`}>
          {description}
        </p>
      )}
    </div>
  );
}
