/* eslint-disable @next/next/no-img-element -- static export, no image optimizer */
import Button from "./ui/Button";
import SectionHeading from "./ui/SectionHeading";

const varieties = [
  { name: "Premium Basmati Rice", image: "/rice-1.webp" },
  { name: "Brown Rice", image: "/rice-2.webp" },
  { name: "Whole Grain Rice", image: "/rice-2.webp" },
  { name: "Golden Sella Rice", image: "/rice-1.webp" },
];

/** Optional: not used on any page. Hover-zoom grid from the old Product.astro. */
export default function VarietyGrid() {
  return (
    <section className="mx-auto max-w-6xl space-y-10 px-6 py-20">
      <SectionHeading
        title="A Range of Our Rice Varieties"
        description="We source paddy directly from farmers, crafting premium rice and maize while repurposing husk by-products into valuable products."
      />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {varieties.map((v, i) => (
          <div key={v.name} data-aos="zoom-in" data-aos-delay={(i + 1) * 100}>
            <div className="group relative overflow-hidden rounded-tr-3xl rounded-bl-3xl">
              <img src={v.image} alt={v.name} className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-110" />
              <div className="absolute inset-0 flex items-center justify-center bg-brand-deep/60 opacity-0 transition-opacity group-hover:opacity-100">
                <span className="text-center text-lg font-semibold text-white">{v.name}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-center">
        <Button href="/product">Explore More</Button>
      </div>
    </section>
  );
}
