"use client";

import Image from "next/image";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import type { Sneaker } from "@/lib/data";

export function ProductCard({ sneaker }: { sneaker: Sneaker }) {
  const { addItem } = useCart();
  const [size, setSize] = useState(sneaker.sizes[2] ?? sneaker.sizes[0]);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addItem(sneaker.id, size);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  }

  return (
    <article className="product-card">
      <div className="product-card__media">
        <Image
          src={sneaker.image}
          alt={sneaker.imageAlt}
          fill
          sizes="(max-width: 900px) 100vw, 33vw"
          className="product-card__image"
        />
      </div>
      <div className="product-card__body">
        <p className="product-card__meta">
          {sneaker.brand} · {sneaker.collection}
        </p>
        <h3>{sneaker.name}</h3>
        <p>{sneaker.blurb}</p>
        <div className="product-card__row">
          <strong>${sneaker.price}</strong>
          <label className="size-select">
            <span className="sr-only">Size</span>
            <select
              value={size}
              onChange={(event) => setSize(Number(event.target.value))}
            >
              {sneaker.sizes.map((option) => (
                <option key={option} value={option}>
                  US {option}
                </option>
              ))}
            </select>
          </label>
        </div>
        <button type="button" className="btn btn-primary" onClick={handleAdd}>
          {added ? "Added to cart" : "Add to cart"}
        </button>
      </div>
    </article>
  );
}
