"use client";

import { useState, type FormEvent } from "react";
import { useCart } from "@/lib/cart";
import { shop } from "@/lib/data";

export function CheckoutForm() {
  const { lines, subtotal, clearCart } = useCart();
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (lines.length === 0) return;
    clearCart();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="form-success" role="status">
        <h2>Pickup request received</h2>
        <p>
          Thanks — this demo clears the cart and shows a success state. A live
          shop would text you when the pair is bagged at {shop.address}.
        </p>
        <a className="btn btn-primary" href={shop.phoneHref}>
          Call {shop.phone}
        </a>
      </div>
    );
  }

  return (
    <form className="checkout-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          Name
          <input name="name" type="text" required autoComplete="name" />
        </label>
        <label>
          Phone
          <input name="phone" type="tel" required autoComplete="tel" />
        </label>
        <label className="full">
          Email
          <input name="email" type="email" required autoComplete="email" />
        </label>
        <label className="full">
          Pickup note
          <textarea
            name="note"
            rows={3}
            placeholder="Preferred day, colorway questions, gift wrap…"
          />
        </label>
      </div>
      <div className="checkout-form__actions">
        <p className="muted">
          Demo checkout total: <strong>${subtotal.toFixed(2)}</strong> · store
          pickup only
        </p>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={lines.length === 0}
        >
          Request pickup
        </button>
      </div>
    </form>
  );
}
