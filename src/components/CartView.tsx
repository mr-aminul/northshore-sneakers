"use client";

import Image from "next/image";
import Link from "next/link";
import { CheckoutForm } from "@/components/CheckoutForm";
import { useCart } from "@/lib/cart";

export function CartView() {
  const { lines, subtotal, setQuantity, removeLine, getSneaker } = useCart();

  if (lines.length === 0) {
    return (
      <div className="empty-cart">
        <h2>Your cart is empty</h2>
        <p>Browse this week’s drops or the full floor and add a size.</p>
        <div className="hero__actions">
          <Link className="btn btn-primary" href="/drops">
            See drops
          </Link>
          <Link className="btn btn-ghost" href="/shop">
            Shop all
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-layout">
      <div className="cart-lines">
        {lines.map((line) => {
          const sneaker = getSneaker(line.sneakerId);
          if (!sneaker) return null;
          return (
            <article key={line.id} className="cart-line">
              <div className="cart-line__media">
                <Image
                  src={sneaker.image}
                  alt={sneaker.imageAlt}
                  fill
                  sizes="120px"
                />
              </div>
              <div className="cart-line__copy">
                <h3>{sneaker.name}</h3>
                <p>
                  Size US {line.size} · ${sneaker.price}
                </p>
                <div className="cart-line__controls">
                  <label>
                    Qty
                    <input
                      type="number"
                      min={1}
                      max={6}
                      value={line.quantity}
                      onChange={(event) =>
                        setQuantity(line.id, Number(event.target.value))
                      }
                    />
                  </label>
                  <button
                    type="button"
                    className="text-btn"
                    onClick={() => removeLine(line.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
              <p className="cart-line__total">
                ${(sneaker.price * line.quantity).toFixed(2)}
              </p>
            </article>
          );
        })}
        <p className="cart-subtotal">
          Subtotal <strong>${subtotal.toFixed(2)}</strong>
        </p>
      </div>
      <div className="cart-checkout">
        <h2>Request store pickup</h2>
        <p>
          No online payment in this demo — leave your details and we’ll treat it
          like a hold-at-the-counter request.
        </p>
        <CheckoutForm />
      </div>
    </div>
  );
}
