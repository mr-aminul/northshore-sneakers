import { CartView } from "@/components/CartView";

export default function CartPage() {
  return (
    <>
      <header className="page-intro">
        <h1>Your cart</h1>
        <p>
          Adjust sizes and quantities, then request store pickup. This demo
          keeps cart state in your browser — no payment gateway attached.
        </p>
      </header>
      <section className="section" style={{ paddingTop: "1rem" }}>
        <CartView />
      </section>
    </>
  );
}
