import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ShoppingBag, Minus, Plus, ArrowRight, ShieldCheck, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCampus } from "@/components/campus/provider";
import { foods, getBill, head } from "@/lib/campus";
export const Route = createFileRoute("/checkout")({
  head: () =>
    head(
      "Your cart",
      "Review your campus meal order, apply student savings and try a simulated checkout.",
    ),
  component: Checkout,
});
function Checkout() {
  const s = useCampus();
  const navigate = useNavigate();
  const [code, setCode] = useState(s.coupon);
  const [error, setError] = useState("");
  const [address, setAddress] = useState("Gate 2, North Campus, Delhi");
  const [placing, setPlacing] = useState(false);
  const bill = getBill(s.cart, s.coupon);
  return (
    <main className="shell main">
      <h1 className="page-title">Your next good meal.</h1>
      <p className="page-subtitle">A little hunger. A lot of savings.</p>
      {s.cart.length === 0 ? (
        <div className="empty">
          <ShoppingBag size={45} />
          <h2>Your bag is waiting</h2>
          <p>Let’s fill it with something good.</p>
          <Button className="mt-5" asChild>
            <Link to="/">
              Explore meals <ArrowRight />
            </Link>
          </Button>
        </div>
      ) : (
        <div className="workspace">
          <section>
            <h2 className="font-bold text-lg">
              Your order · {s.cart.reduce((n, i) => n + i.quantity, 0)} items
            </h2>
            {s.cart.map((i) => {
              const f = foods.find((f) => f.id === i.foodId);
              if (!f) return null;
              return (
                <div className="cart-line" key={i.foodId + i.member}>
                  <img src={f.image} alt={f.name} width={65} height={65} />
                  <div>
                    <h3>{f.name}</h3>
                    <p>
                      {f.restaurant} · {i.member}
                    </p>
                    <p>₹{f.price * i.quantity}</p>
                  </div>
                  <div className="counter">
                    <Button
                      variant="outline"
                      size="icon"
                      aria-label={`Remove one ${f.name} for ${i.member}`}
                      onClick={() => s.change(i.foodId, i.member, -1)}
                    >
                      <Minus />
                    </Button>
                    <span className="text-sm">{i.quantity}</span>
                    <Button
                      variant="outline"
                      size="icon"
                      aria-label={`Add one ${f.name} for ${i.member}`}
                      onClick={() => s.change(i.foodId, i.member, 1)}
                    >
                      <Plus />
                    </Button>
                  </div>
                </div>
              );
            })}
            <Button variant="link" className="mt-4" asChild>
              <Link to="/">
                Add more delicious things <Plus />
              </Link>
            </Button>
            <label className="field">
              Deliver to
              <input
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                aria-label="Delivery address"
                required
              />
            </label>
            <div className="text-xs text-muted-foreground mt-4 flex gap-2">
              <ShieldCheck size={15} />
              Demo payment only. No money will be charged.
            </div>
          </section>
          <aside className="summary-panel">
            <h2>Bill details</h2>
            <form
              className="flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                if (!["CAMPUS20", ""].includes(code.toUpperCase())) {
                  setError("Try CAMPUS20 for 20% off, up to ₹60.");
                  return;
                }
                s.setCoupon(code.toUpperCase());
                setError("");
              }}
            >
              <input
                aria-label="Offer code"
                placeholder="Offer code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
              />
              <Button variant="outline" type="submit">
                Apply
              </Button>
            </form>
            {error && <p className="text-xs text-destructive mt-2">{error}</p>}
            {s.coupon && (
              <p className="text-xs text-success mt-3 flex gap-2">
                <Tag size={13} />
                {s.coupon} applied{" "}
                <Button
                  variant="link"
                  size="sm"
                  onClick={() => {
                    s.setCoupon("");
                    setCode("");
                  }}
                >
                  Remove
                </Button>
              </p>
            )}
            <div className="bill-row">
              <span>Item subtotal</span>
              <span>₹{bill.subtotal}</span>
            </div>
            <div className="bill-row text-success">
              <span>Student discount</span>
              <span>−₹{bill.discount}</span>
            </div>
            <div className="bill-row">
              <span>Delivery fee</span>
              <span>{bill.delivery ? `₹${bill.delivery}` : "FREE"}</span>
            </div>
            {bill.delivery > 0 && (
              <p className="text-xs text-muted-foreground">
                Add ₹{199 - bill.subtotal} more for free delivery.
              </p>
            )}
            <div className="bill-row bill-total">
              <span>To pay</span>
              <span>₹{bill.total}</span>
            </div>
            <Button
              className="w-full mt-4"
              disabled={!address.trim() || placing}
              onClick={() => {
                setPlacing(true);
                s.placeOrder();
                void navigate({ to: "/orders" });
              }}
            >
              Place demo order <ArrowRight />
            </Button>
            <p className="text-center text-xs text-muted-foreground mt-3">
              Simulated payment · ₹0 charged
            </p>
          </aside>
        </div>
      )}
    </main>
  );
}
