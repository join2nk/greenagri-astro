/* eslint-disable @next/next/no-img-element -- static export, no image optimizer */
"use client";

import useEmblaCarousel from "embla-carousel-react";
import Link from "next/link";
import { products } from "@/lib/data";
import Button from "./ui/Button";
import SectionHeading from "./ui/SectionHeading";

const arrow =
  "hidden size-10 shrink-0 rounded-full border border-brand-dark/30 text-xl text-brand-dark transition hover:bg-brand-dark hover:text-white sm:block";

export default function ProductCarousel() {
  const [viewportRef, embla] = useEmblaCarousel({ align: "start", loop: true });

  return (
    <section className="space-y-10 px-4 py-20">
      <SectionHeading title="A Range of Our Rice Varieties" />

      <div className="mx-auto flex max-w-6xl items-center gap-3" data-aos="fade-up" data-aos-delay="200">
        <button type="button" className={arrow} onClick={() => embla?.scrollPrev()} aria-label="Previous products">
          ←
        </button>
        <div ref={viewportRef} className="min-w-0 flex-1 overflow-hidden">
          <div className="-ml-4 flex">
            {products.map((product) => (
              <div key={product.slug} className="min-w-0 shrink-0 grow-0 basis-full py-3 pl-4 sm:basis-1/2 lg:basis-1/3">
                <article className="card group flex h-full flex-col overflow-hidden">
                  <div className="h-52 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-3 p-6">
                    <h3 className="text-2xl font-bold text-brand-dark">{product.title}</h3>
                    <p className="flex-1">{product.description}</p>
                    <Link href={`/product#${product.slug}`} className="font-semibold text-brand-dark hover:underline">
                      Know More →
                    </Link>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
        <button type="button" className={arrow} onClick={() => embla?.scrollNext()} aria-label="Next products">
          →
        </button>
      </div>

      <div className="flex justify-center" data-aos="fade-up">
        <Button href="/product" variant="outline">
          Explore More
        </Button>
      </div>
    </section>
  );
}
