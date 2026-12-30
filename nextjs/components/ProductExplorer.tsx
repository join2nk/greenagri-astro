/* eslint-disable @next/next/no-img-element -- static export, no image optimizer */
"use client";

import { useState, useSyncExternalStore } from "react";
import { products } from "@/lib/data";

const categories = [...new Set(products.map((p) => p.category))];

// The open product lives in the URL hash, so /product#white-rice deep-links work.
function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}
const readHash = () => window.location.hash.slice(1);
// pushState rather than location.hash: clearing the hash would jump to the top of the page.
const select = (slug: string) => {
  const { pathname, search } = window.location;
  window.history.pushState(null, "", slug ? `#${slug}` : pathname + search);
  window.dispatchEvent(new HashChangeEvent("hashchange"));
};

export default function ProductExplorer() {
  const [category, setCategory] = useState("All");
  const hash = useSyncExternalStore(subscribe, readHash, () => "");
  const selected = products.find((p) => p.slug === hash);
  const activeCategory = selected?.category ?? category;
  const visible =
    category === "All" ? products : products.filter((p) => p.category === category);

  const showCategory = (name: string) => {
    setCategory(name);
    select("");
  };
  const tab = (active: boolean) =>
    `w-full p-2 text-left transition hover:text-brand-dark ${active ? "text-brand-dark font-bold" : ""}`;

  return (
    <div className="card mx-auto flex max-w-6xl flex-col overflow-hidden lg:flex-row">
      <aside className="border-ink/10 p-6 lg:w-1/4 lg:border-r">
        <ul>
          <li>
            <button type="button" className={tab(category === "All" && !selected)} onClick={() => showCategory("All")}>
              All Products
            </button>
          </li>
          {categories.map((name) => (
            <li key={name}>
              <button type="button" className={tab(category === name && !selected)} onClick={() => showCategory(name)}>
                {name}
              </button>
              <ul className="pl-4">
                {products
                  .filter((p) => p.category === name)
                  .map((p) => (
                    <li key={p.slug}>
                      <button type="button" className={tab(selected?.slug === p.slug)} onClick={() => select(p.slug)}>
                        {p.title}
                      </button>
                    </li>
                  ))}
              </ul>
            </li>
          ))}
        </ul>
      </aside>

      <div className="flex-1 p-6">
        {selected ? (
          <div className="mx-auto max-w-2xl text-center">
            <button
              type="button"
              className="mb-6 block font-semibold text-brand-dark"
              onClick={() => showCategory(activeCategory)}
            >
              ← Back to {activeCategory}
            </button>
            <img src={selected.image} alt={selected.title} className="mx-auto size-64 rounded-xl object-cover shadow-md" />
            <h2 className="mt-4 text-3xl font-bold text-brand-dark">{selected.title}</h2>
            <p className="mt-2 text-lg">{selected.description}</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {visible.map((p) => (
              <button
                key={p.slug}
                type="button"
                onClick={() => select(p.slug)}
                className="card flex items-center gap-4 p-4 text-left transition hover:shadow-xl"
              >
                <img src={p.image} alt="" className="size-28 rounded-lg object-cover" />
                <span>
                  <span className="block font-serif text-2xl font-bold text-brand-dark">{p.title}</span>
                  <span className="mt-1 block">{p.description}</span>
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
