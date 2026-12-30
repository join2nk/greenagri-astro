/* eslint-disable @next/next/no-img-element -- static export, no image optimizer */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";

export const metadata: Metadata = { title: "About Us" };

const facilities = [
  {
    title: "Process",
    image: "/production-1.png",
    alt: "Processing facility",
    text: "Our rice mill units are located close to paddy markets (mandis). Our sourcing & processing units are strategically positioned between paddy hubs, ensuring seamless transportation and the highest quality paddy at competitive rates all year round.",
  },
  {
    title: "Laboratory & Quality Control",
    image: "/production-2.png",
    alt: "Quality control lab",
    text: "We have an in-house laboratory where quality checks are conducted at every stage of rice processing to ensure superior standards. Our facilities are located near paddy markets, allowing efficient sourcing and processing.",
  },
];

const photo = "w-full max-w-[350px] rounded-xl object-cover shadow-md";

export default function ProductionPage() {
  return (
    <>
      <PageHero
        image="/bgproduction.jpg"
        eyebrow="About Us"
        title="State of the Art Facility"
        subtitle="With Advanced Technology & Equipment"
        intro="We have the largest non-basmati rice production capacity in Central India, with mills in Raipur and Delhi."
      />

      <section className="mx-auto max-w-6xl space-y-10 px-6 py-16">
        <SectionHeading title="A Legacy of Excellence in Rice Milling and Export" />
        <div className="flex flex-col items-center gap-12 lg:flex-row">
          <p className="flex-1 text-lg" data-aos="fade-right">
            With years of experience, Green Agri Corp has established itself as
            a prominent player in the Chhattisgarh rice market. We possess deep
            expertise in every stage of the rice value chain, from sourcing the
            finest paddy to milling, processing, and exporting premium rice
            varieties.
          </p>
          <div className="flex flex-1 justify-center" data-aos="fade-left">
            <img src="/production-3.png" alt="Production facility" className={photo} />
          </div>
        </div>
        <p className="text-center text-lg" data-aos="fade-up">
          Our state-of-the-art milling facilities and stringent quality control
          measures ensure every grain of rice meets the highest international
          standards. We are dedicated to long-term client relationships based on
          trust, transparency, and mutual success.
        </p>
      </section>

      <section className="mx-auto max-w-6xl space-y-16 px-6 pb-20">
        <SectionHeading title="Production Facilities" />
        {facilities.map((f, i) => {
          const flip = i % 2 === 1;
          return (
            <div key={f.title} className={`flex flex-col items-center gap-12 ${flip ? "lg:flex-row-reverse" : "lg:flex-row"}`}>
              <div className="flex flex-1 justify-center" data-aos={flip ? "fade-left" : "fade-right"}>
                <img src={f.image} alt={f.alt} className={photo} />
              </div>
              <div className="flex-1 space-y-4 text-center lg:text-left" data-aos={flip ? "fade-right" : "fade-left"}>
                <h3 className="text-2xl font-bold text-brand-dark lg:text-3xl">{f.title}</h3>
                <p className="text-lg">{f.text}</p>
              </div>
            </div>
          );
        })}
      </section>
    </>
  );
}
