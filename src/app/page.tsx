import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { heroImage, shop, sneakers } from "@/lib/data";

export default function HomePage() {
  const featured = sneakers.filter((item) => item.featured).slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="hero__media">
          <Image
            src={heroImage}
            alt="Pair of sneakers resting on a textured concrete floor"
            fill
            priority
            sizes="100vw"
          />
          <div className="hero__veil" />
        </div>
        <div className="hero__content">
          <h1 className="hero__brand">{shop.name}</h1>
          <p className="hero__headline">Drops worth the walk up Broadway</p>
          <p className="hero__support">
            A neighborhood sneaker boutique for Edgewater — limited releases,
            clean classics, and sizes held at the counter.
          </p>
          <div className="hero__actions">
            <Link className="btn btn-volt" href="/drops">
              Shop this week’s drops
            </Link>
            <Link className="btn btn-ghost-light" href="/shop">
              Browse the floor
            </Link>
          </div>
        </div>
      </section>

      <section className="section reveal">
        <div className="section-heading">
          <h2>On the wall this week</h2>
          <p>
            Three pairs we’re rotating through the window — add a size and
            request pickup from the cart.
          </p>
        </div>
        <div className="collection-grid">
          {featured.map((sneaker) => (
            <ProductCard key={sneaker.id} sneaker={sneaker} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="split">
          <div className="split__media">
            <Image
              src="https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1400&q=80"
              alt="Sneaker wall display inside a boutique shop"
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
            />
          </div>
          <div className="split__copy">
            <h2>Built like a real corner shop</h2>
            <p>
              Northshore keeps the inventory tight: weekly drops, tried-and-true
              classics, and lifestyle pairs you can wear from the Red Line to the
              lakefront.
            </p>
            <p>
              Open {shop.hours[0].time} most days. Call ahead if you need a
              specific size pulled before you arrive.
            </p>
            <p style={{ marginTop: "1.5rem" }}>
              <Link className="btn btn-primary" href="/about">
                Our story
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
