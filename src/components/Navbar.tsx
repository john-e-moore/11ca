import Image from "next/image";
import Link from "next/link";

const quoteHref = "mailto:mrs.moore531@gmail.com";

export function Navbar() {
  return (
    <>
      <header className="site-header">
        <nav className="shell site-nav" aria-label="Main navigation">
          <Link href="/" className="brand">
            <Image
              src="/images/chair-avenue-logo.png"
              alt=""
              width={54}
              height={45}
              unoptimized
            />
            <span>11 Chair Avenue</span>
          </Link>
          <a href={quoteHref} className="quote-button desktop-quote">
            Request a Quote
          </a>
        </nav>
      </header>
      <div className="mobile-quote-bar">
        <a href={quoteHref} className="quote-button">
          Request a Quote
        </a>
      </div>
    </>
  );
}
