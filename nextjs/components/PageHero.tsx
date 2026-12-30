/* eslint-disable @next/next/no-img-element -- static export, no image optimizer */
type Props = {
  image: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  intro: string;
};

/** Hero banner plus overlapping intro pill, shared by every inner page. */
export default function PageHero({
  image,
  eyebrow,
  title,
  subtitle,
  intro,
}: Props) {
  return (
    <>
      <section className="relative h-[400px] overflow-hidden">
        <img
          src={image}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          data-aos="fade-in"
        />
        <div className="absolute inset-0 bg-brand-deep/70" />
        <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-center px-6 pt-16">
          <p
            className="mb-2 text-lg font-semibold tracking-wide text-gold-light"
            data-aos="fade-up"
          >
            {eyebrow}
          </p>
          <h1
            className="text-4xl leading-tight font-bold text-white lg:text-5xl"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            {title}
          </h1>
          {subtitle && (
            <p
              className="mt-2 text-lg text-white"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              {subtitle}
            </p>
          )}
        </div>
      </section>

      <div className="relative z-20 -mt-10 mb-4 px-4 sm:px-6">
        <div
          className="mx-auto max-w-5xl rounded-full border border-gold bg-cream px-8 py-5 text-center shadow-lg"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          <p className="text-sm sm:text-lg">{intro}</p>
        </div>
      </div>
    </>
  );
}
