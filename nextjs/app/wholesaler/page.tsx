import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Wholesaler from "@/components/Wholesaler";

export const metadata: Metadata = { title: "Business" };

export default function WholesalerPage() {
  return (
    <>
      <PageHero
        image="/rice-2.webp"
        eyebrow="Business"
        title="Wholesale & Distribution"
        intro="Our presence in cities near you."
      />
      <Wholesaler showLink={false} />
    </>
  );
}
