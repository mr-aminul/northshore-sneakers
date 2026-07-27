import Link from "next/link";
import { shop } from "@/lib/data";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <p className="footer-brand">{shop.name}</p>
          <p className="footer-copy">{shop.tagline}</p>
        </div>
        <div>
          <p className="footer-label">Visit</p>
          <p>{shop.address}</p>
          <p className="muted">{shop.city}</p>
        </div>
        <div>
          <p className="footer-label">Reach us</p>
          <p>
            <a href={shop.phoneHref}>{shop.phone}</a>
          </p>
          <p>
            <a href={`mailto:${shop.email}`}>{shop.email}</a>
          </p>
        </div>
        <div>
          <p className="footer-label">Explore</p>
          <p>
            <Link href="/drops">This week’s drops</Link>
          </p>
          <p>
            <Link href="/shop">Shop all</Link>
          </p>
          <p>
            <Link href="/cart">Cart</Link>
          </p>
        </div>
      </div>
      <p className="footer-note">
        Portfolio demo for a neighborhood sneaker boutique — not a live store.
      </p>
    </footer>
  );
}
