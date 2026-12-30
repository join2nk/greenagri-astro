import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ProductExplorer from "@/components/ProductExplorer";

export const metadata: Metadata = { title: "Products" };

export default function ProductPage() {
  return (
    <>
      <PageHero
        image="/bgproduct.avif"
        eyebrow="Our Premium Products"
        title="Explore Our High-Quality Rice Varieties"
        intro="Our commitment to excellence starts from the fields and is perfected in our mills, ensuring superior quality in every grain."
      />
      <section className="px-4 py-16">
        <ProductExplorer />
      </section>
    </>
  );
}
