/* eslint-disable @next/next/no-img-element -- static export, no image optimizer */
"use client";

import { useEffect, useState } from "react";
import Button from "./ui/Button";

const slides = [
  {
    image: "/bg-image.png",
    alt: "Golden rice fields stretching to the horizon during sunset in Chhattisgarh, India",
    subHeading: "Welcome to Green Agri Corp",
    title: "India's Premier Rice Export Partner",
    description:
      "With state-of-the-art milling facilities in Chhattisgarh's rice bowl, we deliver premium Indian rice varieties to discerning customers across 25+ countries. Founded in 2016 and backed by three generations of experience, we are committed to quality and sustainability.",
    cta: { label: "Request a Quote", href: "/contact" },
  },
  {
    image: "/bg-image2.webp",
    alt: "Modern rice processing facility with solar panels and sustainable farming practices in action",
    subHeading: "Our Vision & Mission",
    title: "Nourishing the World, Sustainably",
    description:
      "We believe in creating lasting value through sustainable agriculture. Our integrated approach combines traditional farming wisdom with modern technology, ensuring food security while protecting our environment for future generations.",
    cta: { label: "Learn More", href: "/production" },
  },
  {
    image: "/bg-image.png",
    alt: "Diverse team of agricultural experts and operations staff working together at Green Agri Corp",
    subHeading: "Our Team",
    title: "Expertise Meets Excellence",
    description:
      "Behind every grain we export is a dedicated team of agricultural experts, quality specialists, and supply chain professionals. Our people are our greatest asset, building on three generations of experience in rice cultivation, processing, and international trade.",
    cta: { label: "Join Our Team", href: "/contact" },
  },
];

const stats = [
  "3 Generations of Expertise",
  "25+ Countries",
  "300K+ Tonnes Annually",
];

const arrow =
  "absolute bottom-6 z-30 rounded-full border border-white/20 bg-white/20 p-3 text-white backdrop-blur-md transition hover:bg-white/30 md:top-1/2 md:bottom-auto md:-translate-y-1/2";

export default function Hero() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  const go = (step: number) =>
    setIndex((i) => (i + step + slides.length) % slides.length);

  // Restarts on every slide change, so manual navigation resets the timer.
  useEffect(() => {
    const timer = setTimeout(
      () => setIndex((i) => (i + 1) % slides.length),
      5000,
    );
    return () => clearTimeout(timer);
  }, [index]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
      if (!step || (e.target as HTMLElement).closest("input, textarea")) return;
      setIndex((i) => (i + step + slides.length) % slides.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section className="relative min-h-svh overflow-hidden md:min-h-[850px]">
      <img
        key={slide.image + index}
        src={slide.image}
        alt={slide.alt}
        className="animate-hero-in absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-br from-black/75 via-brand-deep/55 to-black/80" />

      <div className="relative z-10 flex min-h-svh flex-col items-start justify-center px-6 pt-32 pb-28 md:min-h-[850px] md:px-24 lg:px-32">
        <div className="mb-6 h-1 w-24 rounded-full bg-gold" data-aos="slide-right" />

        <div key={index} className="animate-hero-in" aria-live="polite">
          <p className="mb-4 text-lg font-semibold tracking-widest text-gold-light uppercase lg:text-xl">
            {slide.subHeading}
          </p>
          <h1 className="mb-6 max-w-4xl text-4xl leading-tight font-bold text-white lg:text-6xl 2xl:text-7xl">
            {slide.title}
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-gray-100 md:text-xl">
            {slide.description}
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row" data-aos="fade-up" data-aos-delay="400">
          <Button href={slide.cta.href} variant="gold">
            {slide.cta.label}
          </Button>
          <Button href="/production" variant="light">
            About Us
          </Button>
        </div>

        <ul className="mt-10 flex flex-wrap gap-4" data-aos="fade-up" data-aos-delay="600">
          {stats.map((stat) => (
            <li
              key={stat}
              className="flex items-center gap-3 rounded-full border border-white/20 bg-black/20 px-4 py-2 text-sm font-semibold text-white backdrop-blur-xs"
            >
              <span className="h-3 w-3 animate-pulse rounded-full bg-leaf" />
              {stat}
            </li>
          ))}
        </ul>
      </div>

      <button type="button" onClick={() => go(-1)} aria-label="Previous slide" className={`${arrow} right-20 md:right-auto md:left-6`}>
        <Chevron d="M15.75 19.5 8.25 12l7.5-7.5" />
      </button>
      <button type="button" onClick={() => go(1)} aria-label="Next slide" className={`${arrow} right-6`}>
        <Chevron d="M8.25 4.5l7.5 7.5-7.5 7.5" />
      </button>

      <div className="absolute bottom-6 left-6 z-30 flex gap-3 rounded-full border border-white/20 bg-black/30 px-5 py-3 backdrop-blur-md md:left-1/2 md:-translate-x-1/2">
        {slides.map((s, i) => (
          <button
            key={s.title}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
            className={`h-3 rounded-full transition-all ${i === index ? "w-8 bg-white" : "w-3 bg-white/40 hover:bg-white/70"}`}
          />
        ))}
      </div>

      <div className="absolute bottom-0 left-0 z-20 h-1 w-full bg-black/20">
        <div key={index} className="animate-progress h-full bg-gold" />
      </div>
    </section>
  );
}

function Chevron({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="size-5 md:size-6" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d={d} />
    </svg>
  );
}
