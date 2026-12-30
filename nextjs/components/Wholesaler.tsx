import Button from "./ui/Button";
import SectionHeading from "./ui/SectionHeading";

export default function Wholesaler({ showLink = true }: { showLink?: boolean }) {
  return (
    <section className="mx-auto max-w-6xl space-y-10 px-6 py-20">
      <SectionHeading eyebrow="Our Presence in Cities Near You" title="Distribution Network" />

      <div
        className="relative overflow-hidden rounded-xl bg-cover bg-center px-6 py-16 text-center text-white"
        style={{ backgroundImage: "url('/rice-1.webp')" }}
        data-aos="fade-up"
      >
        <div className="absolute inset-0 bg-brand-deep/80" />
        <div className="relative mx-auto max-w-2xl space-y-6">
          <h3 className="text-3xl font-bold">Wholesalers</h3>
          <p className="text-lg leading-relaxed">
            We are the manufacturers of high-quality Sortexed Sona Masoori Silky
            Steam Rice &amp; Raw Rice. The products are marketed under our own
            brand name of Kitchen King®, which has been registered under the
            Trade Marks Act, 1999 (Under No. 969718).
          </p>
          {showLink ? (
            <Button href="/wholesaler" variant="gold">
              View Wholesalers
            </Button>
          ) : (
            <Button href="/contact" variant="gold">
              Enquire Now
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
