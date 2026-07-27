import { ProductCard } from "@/components/ProductCard";
import { sneakers } from "@/lib/data";

export default function DropsPage() {
  const drops = sneakers.filter((item) => item.collection === "Drops");

  return (
    <>
      <header className="page-intro">
        <h1>This week’s drops</h1>
        <p>
          Limited colorways and fresh silhouettes hitting the Broadway window.
          Sizes move fast — add what you want and request a counter hold.
        </p>
      </header>
      <section className="section reveal" style={{ paddingTop: "1rem" }}>
        <div className="collection-grid">
          {drops.map((sneaker) => (
            <ProductCard key={sneaker.id} sneaker={sneaker} />
          ))}
        </div>
      </section>
    </>
  );
}
