import { useEffect, useMemo, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";
function Flowers() {
  const [flowers, setFlowers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [user, setUser] = useState(null);
const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");

  setUser(null);

  window.location.reload();
};
  useEffect(() => {
  const fetchFlowers = async () => {
    try {
      const response = await api.get("/flowers");

      console.log("FLOWERS:", response.data);

      setFlowers(response.data);
    } catch (error) {
      console.error("Flower Fetch Error:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchFlowers();
}, []);

  const categories = useMemo(() => {
    const unique = [
      ...new Set(
        flowers.map((flower) => flower.category).filter(Boolean)
      ),
    ];
    return ["All", ...unique];
  }, [flowers]);

  const filteredFlowers = useMemo(() => {
    let items = flowers.filter((flower) => {
      const text =
        `${flower.name} ${flower.category} ${flower.description}`.toLowerCase();

      const matchesSearch = text.includes(search.toLowerCase());

      const matchesCategory =
        activeCategory === "All" ||
        flower.category === activeCategory;

      return matchesSearch && matchesCategory;
    });

    if (sortBy === "price-low") {
      items.sort((a, b) => a.price - b.price);
    }

    if (sortBy === "price-high") {
      items.sort((a, b) => b.price - a.price);
    }

    if (sortBy === "name") {
      items.sort((a, b) => a.name.localeCompare(b.name));
    }

    return items;
  }, [flowers, search, activeCategory, sortBy]);

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-PH", {
      style: "currency",
      currency: "PHP",
      maximumFractionDigits: 0,
    }).format(price);

  return (
    <div className="min-h-screen bg-[#fff7fb] text-slate-800">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-pink-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <div>
            <h1 className="text-xl font-bold text-pink-600">
              🌷 TALULOT FLOWERS
            </h1>
            <p className="text-xs text-slate-500">
              Fresh blooms for every moment
            </p>
          </div>

          <nav className="hidden gap-6 text-sm font-medium md:flex">
            <a href="#flowers" className="hover:text-pink-600">
              Shop
            </a>
            <a href="#categories" className="hover:text-pink-600">
              Categories
            </a>
            <a href="#about" className="hover:text-pink-600">
              About
            </a>
            <a href="#contact" className="hover:text-pink-600">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3">

  <button className="rounded-full bg-pink-50 px-4 py-2 text-sm font-medium text-pink-600">
    🛒 Cart (0)
  </button>

  {user ? (
    <>
      <div className="hidden md:block rounded-full bg-pink-50 px-4 py-2 text-sm font-medium text-pink-600">
        👋 Hello, {user.name}
      </div>

      <button
        onClick={handleLogout}
        className="rounded-full bg-red-500 px-4 py-2 text-sm font-medium text-white hover:bg-red-600"
      >
        Logout
      </button>
    </>
  ) : (
    <Link
      to="/login"
      className="rounded-full bg-pink-600 px-4 py-2 text-sm font-medium text-white"
    >
      Login
    </Link>
  )}

</div>
        </div>
      </header>

      {/* HERO */}
      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid gap-8 rounded-3xl bg-gradient-to-r from-pink-500 via-rose-500 to-orange-400 p-8 text-white shadow-xl lg:grid-cols-2">
          <div className="flex flex-col justify-center">
            <span className="mb-4 w-fit rounded-full bg-white/20 px-4 py-2 text-sm">
              Same-day orders for special moments
            </span>

            <h2 className="text-5xl font-extrabold leading-tight">
              Beautiful flowers that make every occasion feel special.
            </h2>

            <p className="mt-4 text-lg text-white/90">
              Browse elegant bouquets, choose a design, and send
              love with just a few clicks.
            </p>

            <div className="mt-8 flex gap-4">
              <a
                href="#flowers"
                className="rounded-full bg-white px-8 py-4 font-bold text-pink-600 shadow-lg transition hover:scale-105"
              >
                Shop Flowers
              </a>

              <a
                href="#categories"
                className="rounded-full border-2 border-white px-8 py-4 font-bold text-white transition hover:bg-white hover:text-pink-600"
              >
                Browse Categories
              </a>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <img
              src="https://images.unsplash.com/photo-1563241527-3004b7be0ffd?q=80&w=1200&auto=format&fit=crop"
              alt="Flower Bouquet"
              className="h-[420px] w-full rounded-3xl object-cover shadow-2xl"
            />
          </div>
        </div>
      </section>
{/* SHOP BY CATEGORY */}
<section className="mx-auto max-w-7xl px-4 py-8">
  <div className="mb-6">
    <h2 className="text-3xl font-bold">
      Shop By Category
    </h2>

    <p className="mt-2 text-slate-500">
      Find the perfect flowers for every occasion.
    </p>
  </div>

  <div className="grid gap-6 md:grid-cols-3">
    
    <div className="overflow-hidden rounded-3xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl">
      <img
        src="https://images.unsplash.com/photo-1468327768560-75b778cbb551?q=80&w=1200&auto=format&fit=crop"
        alt="Roses"
        className="h-56 w-full object-cover"
      />

      <div className="p-5">
        <h3 className="text-xl font-bold">
          🌹 Roses
        </h3>

        <p className="mt-2 text-slate-500">
          Classic romantic bouquets for special moments.
        </p>
      </div>
    </div>

    <div className="overflow-hidden rounded-3xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl">
      <img
        src="https://images.unsplash.com/photo-1520763185298-1b434c919102?q=80&w=1200&auto=format&fit=crop"
        alt="Bouquets"
        className="h-56 w-full object-cover"
      />

      <div className="p-5">
        <h3 className="text-xl font-bold">
          💐 Bouquets
        </h3>

        <p className="mt-2 text-slate-500">
          Elegant arrangements for every celebration.
        </p>
      </div>
    </div>

    <div className="overflow-hidden rounded-3xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl">
      <img
        src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=1200&auto=format&fit=crop"
        alt="Birthday Flowers"
        className="h-56 w-full object-cover"
      />

      <div className="p-5">
        <h3 className="text-xl font-bold">
          🎂 Birthday Flowers
        </h3>

        <p className="mt-2 text-slate-500">
          Bright and cheerful blooms for birthdays.
        </p>
      </div>
    </div>

  </div>
</section>
{/* WHY CHOOSE US */}
<section className="mx-auto max-w-7xl px-4 py-10">
  <div className="rounded-3xl bg-white p-8 shadow-sm">
    <h2 className="mb-8 text-center text-3xl font-bold">
      Why Choose Talulot Flowers?
    </h2>

    <div className="grid gap-6 md:grid-cols-4">
      <div className="text-center">
        <div className="text-4xl">🚚</div>
        <h3 className="mt-3 font-bold">
          Same Day Delivery
        </h3>
      </div>

      <div className="text-center">
        <div className="text-4xl">💐</div>
        <h3 className="mt-3 font-bold">
          Fresh Daily
        </h3>
      </div>

      <div className="text-center">
        <div className="text-4xl">❤️</div>
        <h3 className="mt-3 font-bold">
          Handmade Arrangements
        </h3>
      </div>

      <div className="text-center">
        <div className="text-4xl">🎁</div>
        <h3 className="mt-3 font-bold">
          Gift Ready Packaging
        </h3>
      </div>
    </div>
  </div>
</section>
      {/* CATEGORIES */}
      <section
        id="categories"
        className="mx-auto max-w-7xl px-4 py-4"
      >
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                activeCategory === category
                  ? "bg-pink-600 text-white"
                  : "bg-white hover:bg-pink-50"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* SEARCH */}
      <section
        id="flowers"
        className="mx-auto max-w-7xl px-4 py-6"
      >
        <div className="mb-6 flex flex-col gap-4 rounded-3xl bg-white p-5 shadow-sm md:flex-row md:justify-between">
          <div>
            <h3 className="text-2xl font-bold">
              Flower Catalog
            </h3>
            <p className="text-sm text-slate-500">
              Search, filter and sort flowers.
            </p>
          </div>

          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Search flowers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="rounded-2xl border border-pink-100 bg-pink-50 px-4 py-3"
            />

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-2xl border border-pink-100 bg-pink-50 px-4 py-3"
            >
              <option value="featured">Featured</option>
              <option value="price-low">
                Price: Low to High
              </option>
              <option value="price-high">
                Price: High to Low
              </option>
              <option value="name">Name A-Z</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="text-center">
            Loading flowers...
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filteredFlowers.map((flower) => (
              <article
                key={flower._id}
                className="overflow-hidden rounded-3xl bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="h-64 overflow-hidden">
                  <img
                    src={flower.image}
                    alt={flower.name}
                    className="h-full w-full object-cover transition duration-300 hover:scale-110"
                  />
                </div>

                <div className="space-y-3 p-5">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-pink-50 px-3 py-1 text-xs font-semibold text-pink-700">
                      {flower.category}
                    </span>

                    <span className="font-bold text-pink-600">
                      {formatPrice(flower.price)}
                    </span>
                  </div>

                  <h4 className="text-xl font-bold">
                    {flower.name}
                  </h4>

                  <p className="text-sm text-slate-500">
                    {flower.description}
                  </p>

                  <button className="w-full rounded-2xl bg-pink-600 px-4 py-3 font-semibold text-white transition hover:bg-pink-700">
                    Add to Cart
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
<section className="mx-auto max-w-7xl px-4 py-10">
  <div className="grid gap-6 md:grid-cols-4">

    <div className="rounded-3xl bg-white p-6 text-center shadow-sm">
      <h3 className="text-4xl font-bold text-pink-600">500+</h3>
      <p className="mt-2 text-slate-500">
        Happy Customers
      </p>
    </div>

    <div className="rounded-3xl bg-white p-6 text-center shadow-sm">
      <h3 className="text-4xl font-bold text-pink-600">1000+</h3>
      <p className="mt-2 text-slate-500">
        Bouquets Delivered
      </p>
    </div>

    <div className="rounded-3xl bg-white p-6 text-center shadow-sm">
      <h3 className="text-4xl font-bold text-pink-600">24/7</h3>
      <p className="mt-2 text-slate-500">
        Online Orders
      </p>
    </div>

    <div className="rounded-3xl bg-white p-6 text-center shadow-sm">
      <h3 className="text-4xl font-bold text-pink-600">5★</h3>
      <p className="mt-2 text-slate-500">
        Customer Service
      </p>
    </div>

  </div>
</section>
      {/* ABOUT */}
<section
  id="about"
  className="mx-auto max-w-7xl px-4 py-12"
>
  <div className="grid gap-8 rounded-3xl bg-white p-8 shadow-sm md:grid-cols-2">
    
    <div>
      <img
        src="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=1200&auto=format&fit=crop"
        alt="Flower Shop"
        className="h-full w-full rounded-3xl object-cover"
      />
    </div>

    <div className="flex flex-col justify-center">
      <h3 className="text-3xl font-bold">
        About Talulot Flowers
      </h3>

      <p className="mt-4 text-slate-600 leading-relaxed">
        Talulot Flowers is a family-owned flower shop dedicated
        to creating beautiful floral arrangements for birthdays,
        anniversaries, weddings, graduations, and other special
        occasions.
      </p>

      <p className="mt-4 text-slate-600 leading-relaxed">
        Every bouquet is carefully prepared with fresh flowers
        and attention to detail to make every celebration more
        memorable.
      </p>
    </div>

  </div>
</section>

      {/* FOOTER */}
      <footer
  id="contact"
  className="mt-16 border-t border-pink-100 bg-white"
>
  <div className="mx-auto max-w-7xl px-4 py-12">

    <div className="grid gap-8 md:grid-cols-3">

      <div>
        <h3 className="text-xl font-bold text-pink-600">
          🌷 TALULOT FLOWERS
        </h3>

        <p className="mt-3 text-slate-500">
          Fresh blooms for every occasion and special moment.
        </p>
      </div>

      <div>
        <h4 className="font-bold">Quick Links</h4>

        <ul className="mt-3 space-y-2 text-slate-500">
          <li>Shop</li>
          <li>Categories</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
      </div>

      <div>
        <h4 className="font-bold">Contact Us</h4>

        <ul className="mt-3 space-y-2 text-slate-500">
          <li>📞 +63 XXX XXX XXXX</li>
          <li>📧 talulotflowers@email.com</li>
          <li>📍 Laguna, Philippines</li>
        </ul>
      </div>

    </div>

    <div className="mt-10 border-t pt-6 text-center text-sm text-slate-500">
      © {new Date().getFullYear()} Talulot Flowers. All rights reserved.
    </div>

  </div>
</footer>

</div>
);
}

export default Flowers;

