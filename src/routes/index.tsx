import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  ShieldCheck,
  Tag,
  Users,
  Wallet,
  Truck,
  Search,
  SlidersHorizontal,
  Flame,
  Utensils,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { FoodCard } from "@/components/campus/food-card";
import { useCampus } from "@/components/campus/provider";
import { foods, head } from "@/lib/campus";
import feast from "@/assets/campus-feast.jpg";
export const Route = createFileRoute("/")({
  head: () =>
    head(
      "Welcome to Campus Saver",
      "Discover exclusive student meals, campus combos and affordable food from your favourite restaurants.",
    ),
  component: Index,
});
function Index() {
  const { student, setCoupon, notify } = useCampus();
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState(false);
  const foodSection = useRef<HTMLElement>(null);
  const filtered = foods.filter(
    (f) =>
      (filter === "All" ||
        (filter === "Under ₹99" && f.price < 99) ||
        (filter === "Combos under ₹149" && f.combo && f.price < 149) ||
        (filter === "Pure veg" && f.veg) ||
        f.category === filter) &&
      (f.name + " " + f.restaurant).toLowerCase().includes(query.toLowerCase()),
  );
  const results = sort ? [...filtered].sort((a, b) => a.price - b.price) : filtered;
  function browse(f: string) {
    setFilter(f);
    foodSection.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  return (
    <main className="shell main">
      <div className="welcome-row">
        <div>
          <h1>
            Welcome to Campus Saver<span className="text-primary">.</span>
          </h1>
          <p>Big cravings. Small budgets. We get it.</p>
        </div>
        <div className="student-tag">
          <ShieldCheck size={14} />
          {student ? "Verified student" : "Exclusively for students"}
        </div>
      </div>
      <section className="hero">
        <img
          src={feast}
          alt="Paneer rice, burger, fries and a cold drink on an orange table"
          width={1536}
          height={768}
        />
        <div className="hero-copy">
          <span className="hero-eyebrow">
            <GraduationCap size={13} /> YOUR CAMPUS. YOUR PERKS.
          </span>
          <h2>
            Full plates.
            <br />
            Not empty pockets.
          </h2>
          <p>
            Your favourite meals at prices that make sense.
            <br />
            Student specials starting at just ₹69.
          </p>
          <Button variant="hero" className="hero-cta" onClick={() => browse("Under ₹99")}>
            Explore student deals <ArrowRight />
          </Button>
        </div>
        <span className="hero-note">More flavour. Less spending.</span>
      </section>
      <div className="feature-strip">
        <div>
          <Tag size={23} />
          <span>
            <strong>Student-only prices</strong>
            <small>A little ID. A lot of savings.</small>
          </span>
        </div>
        <div>
          <Users size={23} />
          <span>
            <strong>Order together, save together</strong>
            <small>Your squad. One delivery.</small>
          </span>
        </div>
        <div>
          <Wallet size={23} />
          <span>
            <strong>Your budget, in control</strong>
            <small>Good food, all week long.</small>
          </span>
        </div>
      </div>
      <section className="section">
        <div className="section-head">
          <div>
            <h2>
              A little extra, just for you <span className="text-primary">✦</span>
            </h2>
            <p>Campus perks that hit different.</p>
          </div>
          <Button variant="link" size="sm" onClick={() => browse("All")}>
            View all offers <ArrowRight />
          </Button>
        </div>
        <div className="deals">
          <article className="deal">
            <small>YOUR FIRST CAMPUS ORDER</small>
            <h3>20% off your meal</h3>
            <p>A fresh start deserves a tasty treat. Up to ₹60 off.</p>
            <Tag className="deal-icon" size={36} />
            <div className="deal-bottom">
              <span className="deal-code">CAMPUS20</span>
              <Button
                variant="link"
                size="sm"
                onClick={() => {
                  setCoupon("CAMPUS20");
                  notify("CAMPUS20 applied: 20% off, up to ₹60");
                }}
              >
                Claim offer <ArrowUpRight />
              </Button>
            </div>
          </article>
          <article className="deal">
            <small>GOOD FOOD. ZERO EXTRA.</small>
            <h3>Free delivery</h3>
            <p>On orders ₹199+. More food, fewer fees.</p>
            <Truck className="deal-icon" size={39} />
            <div className="deal-bottom">
              <span className="text-xs text-success font-semibold">No code needed</span>
              <Button variant="link" size="sm" onClick={() => browse("All")}>
                Order now <ArrowUpRight />
              </Button>
            </div>
          </article>
          <article className="deal">
            <small>BETTER WITH YOUR PEOPLE</small>
            <h3>Squad up. Split easy.</h3>
            <p>One group order. Everyone pays their share.</p>
            <Users className="deal-icon" size={37} />
            <div className="deal-bottom">
              <span className="text-xs text-muted-foreground">Less math. More munch.</span>
              <Button variant="link" size="sm" asChild>
                <Link to="/group">
                  Start a group <ArrowUpRight />
                </Link>
              </Button>
            </div>
          </article>
        </div>
      </section>
      <section className="section">
        <div className="section-head">
          <h2>What are you craving?</h2>
        </div>
        <div className="categories">
          {[
            { label: "Rice bowls", image: foods[0]?.image },
            { label: "Burgers", image: foods[1]?.image },
            { label: "Pizza", image: foods[2]?.image },
            { label: "South Indian", image: foods[3]?.image },
            { label: "Thalis", image: foods[0]?.image },
            { label: "Combos", image: foods[1]?.image },
          ].map((c) => (
            <Button
              key={c.label}
              variant="ghost"
              className="category h-auto p-0 hover:bg-transparent"
              onClick={() => browse(c.label)}
            >
              <img
                className="category-image"
                src={c.image}
                alt={c.label}
                loading="lazy"
                width={89}
                height={89}
              />
              <span className="category-label">{c.label}</span>
            </Button>
          ))}
        </div>
      </section>
      <section className="section scroll-mt-5" ref={foodSection}>
        <div className="section-head">
          <div>
            <h2>Small prices. Big favourites.</h2>
            <p>Student-approved bites from popular campus restaurants.</p>
          </div>
          <Flame size={21} className="text-primary" />
        </div>
        <div className="filter-bar">
          {["All", "Under ₹99", "Combos under ₹149", "Pure veg"].map((f) => (
            <Button
              key={f}
              variant={filter === f ? "selected" : "chip"}
              size="sm"
              onClick={() => setFilter(f)}
            >
              {f}
            </Button>
          ))}
          <div className="search-box">
            <Search />
            <input
              aria-label="Search meals and restaurants"
              placeholder="Search meals or restaurants"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <Button variant={sort ? "selected" : "chip"} size="sm" onClick={() => setSort(!sort)}>
            <SlidersHorizontal />
            {sort ? "Price: low to high" : "Sort"}
          </Button>
        </div>
        {!["All", "Under ₹99", "Combos under ₹149", "Pure veg"].includes(filter) && (
          <div className="mb-4 text-sm">
            {filter}
            <Button variant="link" size="sm" onClick={() => setFilter("All")}>
              Clear filter
            </Button>
          </div>
        )}
        <div className="food-grid">
          {results.map((f) => (
            <FoodCard key={f.id} food={f} />
          ))}
        </div>
        {results.length === 0 && (
          <div className="empty">
            <Utensils />
            <h2>No meals found</h2>
            <p>Try another search or category.</p>
            <Button
              variant="link"
              onClick={() => {
                setQuery("");
                setFilter("All");
              }}
            >
              Show all meals
            </Button>
          </div>
        )}
      </section>
      <section className="bottom-band">
        <div className="flex items-center gap-4">
          <Wallet size={32} className="text-primary" />
          <div>
            <h3>A good week starts with a smart budget.</h3>
            <p>Set your food budget. We’ll help you make every rupee count.</p>
          </div>
        </div>
        <Button variant="hero" asChild>
          <Link to="/budget">
            Set my budget <ArrowRight />
          </Link>
        </Button>
      </section>
    </main>
  );
}
