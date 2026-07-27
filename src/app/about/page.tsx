import Image from "next/image";
import Link from "next/link";
import { aboutImage, shop } from "@/lib/data";

export default function AboutPage() {
  return (
    <>
      <header className="page-intro">
        <h1>About Northshore</h1>
        <p>
          A small Edgewater boutique built around honest sizing help, tight
          weekly drops, and shoes you’ll actually wear on the North Side.
        </p>
      </header>

      <section className="section" style={{ paddingTop: "1rem" }}>
        <div className="split">
          <div className="split__media">
            <Image
              src={aboutImage}
              alt="Close-up of premium sneakers on a shop display"
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
            />
          </div>
          <div className="split__copy">
            <h2>Neighborhood first</h2>
            <p>
              We opened on Broadway to keep the hype cycle grounded — no empty
              raffle theater, just pairs you can try, compare, and take home the
              same afternoon.
            </p>
            <p>
              Staff know the fit quirks across brands, and we’ll hold a size for
              a few hours if you message ahead.
            </p>
            <ul className="hours-list">
              {shop.hours.map((slot) => (
                <li key={slot.day}>
                  <span>{slot.day}</span>
                  <span>{slot.time}</span>
                </li>
              ))}
            </ul>
            <p style={{ marginTop: "1.5rem" }}>
              <a className="btn btn-primary" href={shop.whatsappHref} target="_blank" rel="noreferrer">
                WhatsApp the shop
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="section reveal">
        <div className="section-heading">
          <h2>Visit us</h2>
          <p>{shop.address}</p>
        </div>
        <p>
          <Link className="btn btn-ghost" href="/cart">
            Review cart & request pickup
          </Link>
        </p>
      </section>
    </>
  );
}
