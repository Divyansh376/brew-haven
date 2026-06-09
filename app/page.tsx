export default function Home() {
  const menuItems = [
    { name: "Espresso", price: "₹120" },
    { name: "Cappuccino", price: "₹160" },
    { name: "Cold Brew", price: "₹180" },
    { name: "Flat White", price: "₹170" },
    { name: "Caramel Latte", price: "₹200" },
    { name: "Pour Over", price: "₹220" },
  ];

  const testimonials = [
    {
      name: "Priya S.",
      review:
        "Brew Haven has become my morning ritual. The espresso is perfectly balanced — never bitter, never weak. It's the best cup in the city.",
    },
    {
      name: "Rahul M.",
      review:
        "I've been to many coffee shops, but nothing compares to the warmth here. The cold brew is exceptional, and the staff always remembers your name.",
    },
    {
      name: "Ananya K.",
      review:
        "Quiet corners, great music, and a pour over that tastes like it was made just for me. Brew Haven is my go-to spot for work and reflection.",
    },
  ];

  return (
    <main className="min-h-screen" style={{ backgroundColor: "#fdf8f0" }}>
      {/* Navbar */}
      <nav className="w-full px-6 py-4 flex items-center justify-between border-b border-amber-200">
        <span className="text-2xl font-bold tracking-tight" style={{ color: "#3b1f0a" }}>
          Brew Haven
        </span>
        <a
          href="#menu"
          className="text-sm font-semibold px-4 py-2 rounded"
          style={{ backgroundColor: "#3b1f0a", color: "#fdf8f0" }}
        >
          View Menu
        </a>
      </nav>

      {/* Hero Section */}
      <section className="max-w-3xl mx-auto px-6 py-24 text-center">
        <p className="text-sm uppercase tracking-widest mb-4" style={{ color: "#a0522d" }}>
          Est. 2018 · Raipur, Chhattisgarh
        </p>
        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6" style={{ color: "#3b1f0a" }}>
          Freshly Brewed Coffee,<br />Every Day
        </h1>
        <p className="text-lg md:text-xl mb-10" style={{ color: "#6b4226", maxWidth: "520px", margin: "0 auto 2.5rem" }}>
          From single-origin pour overs to velvety espresso — each cup is made with care, served with warmth.
        </p>
        <a
          href="#menu"
          className="inline-block text-base font-semibold px-8 py-3 rounded"
          style={{ backgroundColor: "#3b1f0a", color: "#fdf8f0" }}
        >
          View Menu
        </a>
      </section>

      {/* Divider */}
      <div className="max-w-4xl mx-auto px-6">
        <hr style={{ borderColor: "#d4a46a" }} />
      </div>

      {/* Brand Story */}
      <section className="max-w-2xl mx-auto px-6 py-20 text-center">
        <p className="text-xs uppercase tracking-widest mb-4" style={{ color: "#a0522d" }}>
          Our Story
        </p>
        <h2 className="text-3xl font-bold mb-6" style={{ color: "#3b1f0a" }}>
          Born from a love of great coffee
        </h2>
        <p className="text-base leading-relaxed" style={{ color: "#5c3317" }}>
          Brew Haven started as a simple idea: what if your neighborhood had a coffee shop that treated every cup like a craft? In 2018, we opened our doors on a quiet street in Raipur with one espresso machine, a small batch of Ethiopian beans, and a whole lot of passion. Today, we source directly from farmers across India and Ethiopia, roast in small batches, and brew every order by hand. The coffee is different here — because we make it that way on purpose.
        </p>
      </section>

      {/* Divider */}
      <div className="max-w-4xl mx-auto px-6">
        <hr style={{ borderColor: "#d4a46a" }} />
      </div>

      {/* About Us */}
      <section className="max-w-2xl mx-auto px-6 py-20 text-center">
        <p className="text-xs uppercase tracking-widest mb-4" style={{ color: "#a0522d" }}>
          About Us
        </p>
        <h2 className="text-3xl font-bold mb-6" style={{ color: "#3b1f0a" }}>
          A place to slow down
        </h2>
        <p className="text-base leading-relaxed" style={{ color: "#5c3317" }}>
          Brew Haven is more than a coffee shop &mdash; it&apos;s a space where the city slows down. We designed every corner for comfort: soft light, wooden tables, unhurried service. Whether you come to work, read, or simply sit with a good cup, you belong here. We&apos;re a small team of coffee lovers who believe that a great drink deserves a great environment. Come in. Stay a while.
        </p>
      </section>

      {/* Divider */}
      <div className="max-w-4xl mx-auto px-6">
        <hr style={{ borderColor: "#d4a46a" }} />
      </div>

      {/* Menu */}
      <section id="menu" className="max-w-4xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-widest mb-4" style={{ color: "#a0522d" }}>
            What We Brew
          </p>
          <h2 className="text-3xl font-bold" style={{ color: "#3b1f0a" }}>
            Our Menu
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {menuItems.map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between px-6 py-5 rounded-lg border"
              style={{ borderColor: "#d4a46a", backgroundColor: "#fff8ee" }}
            >
              <span className="text-base font-semibold" style={{ color: "#3b1f0a" }}>
                {item.name}
              </span>
              <span className="text-base font-bold" style={{ color: "#a0522d" }}>
                {item.price}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-4xl mx-auto px-6">
        <hr style={{ borderColor: "#d4a46a" }} />
      </div>

      {/* Testimonials */}
      <section className="max-w-4xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-widest mb-4" style={{ color: "#a0522d" }}>
            What People Say
          </p>
          <h2 className="text-3xl font-bold" style={{ color: "#3b1f0a" }}>
            Guest Reviews
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="p-6 rounded-lg border"
              style={{ borderColor: "#d4a46a", backgroundColor: "#fff8ee" }}
            >
              <p className="text-sm leading-relaxed mb-4" style={{ color: "#5c3317" }}>
                &ldquo;{t.review}&rdquo;
              </p>
              <p className="text-sm font-bold" style={{ color: "#3b1f0a" }}>
                — {t.name}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer
        className="w-full px-6 py-12 mt-4"
        style={{ backgroundColor: "#3b1f0a", color: "#fdf8f0" }}
      >
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row md:items-start md:justify-between gap-8">
          <div>
            <p className="text-xl font-bold mb-1">Brew Haven</p>
            <p className="text-sm opacity-70">Your daily cup, done right.</p>
          </div>
          <div className="text-sm space-y-2 opacity-90">
            <p>12, Coffee Lane, Civil Lines</p>
            <p>Raipur, Chhattisgarh – 492001</p>
            <p>+91 98765 43210</p>
            <p>hello@brewhaven.in</p>
          </div>
        </div>
        <div className="max-w-4xl mx-auto mt-10 pt-6 border-t border-amber-900">
          <p className="text-xs opacity-50 text-center">
            © {new Date().getFullYear()} Brew Haven. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
