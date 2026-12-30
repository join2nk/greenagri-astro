/* eslint-disable @next/next/no-img-element -- static export, no image optimizer */
import SectionHeading from "./ui/SectionHeading";

export default function Certifications() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <SectionHeading title="Our Certification" />
      <div className="mt-12 flex justify-center" data-aos="zoom-in">
        <img
          src="/cer-4.png"
          alt="FSSAI"
          className="h-auto w-40 transition-transform duration-300 hover:scale-105"
        />
      </div>
    </section>
  );
}
