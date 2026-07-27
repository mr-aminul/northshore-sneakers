"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { collections, sneakers } from "@/lib/data";

type Filter = "All" | (typeof collections)[number];

export default function ShopPage() {
  const [filter, setFilter] = useState<Filter>("All");

  const visible = useMemo(() => {
    if (filter === "All") return sneakers;
    return sneakers.filter((item) => item.collection === filter);
  }, [filter]);

  return (
    <>
      <header className="page-intro">
        <h1>Shop the floor</h1>
        <p>
          Drops, classics, and lifestyle pairs stocked for Edgewater. Filter by
          collection, pick a size, and add to cart.
        </p>
        <div className="filter-row" role="group" aria-label="Collection filter">
          {(["All", ...collections] as Filter[]).map((option) => (
            <button
              key={option}
              type="button"
              className={`filter-chip ${filter === option ? "is-active" : ""}`}
              onClick={() => setFilter(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </header>
      <section className="section" style={{ paddingTop: "1rem" }}>
        <div className="collection-grid">
          {visible.map((sneaker) => (
            <ProductCard key={sneaker.id} sneaker={sneaker} />
          ))}
        </div>
      </section>
    </>
  );
}
