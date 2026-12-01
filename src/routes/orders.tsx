import { createFileRoute, Link } from "@tanstack/react-router";
import { Package, Check, Utensils, Truck, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCampus } from "@/components/campus/provider";
import { foods, head } from "@/lib/campus";
export const Route = createFileRoute("/orders")({
  head: () =>
    head(
      "Track your order",
      "Follow your simulated campus food delivery from confirmation through preparation to arrival.",
    ),
  component: Orders,
});
const steps = [
  { title: "Order confirmed", detail: "Your good meal is on its way.", icon: Check },
  {
    title: "Food being prepared",
    detail: "The kitchen is cooking up your favourites.",
    icon: Utensils,
  },
  { title: "Out for delivery", detail: "Your rider is heading to campus.", icon: Truck },
  { title: "Delivered", detail: "Enjoy your meal. You earned it.", icon: MapPin },
];
function Orders() {
  const s = useCampus();
  return (
    <main className="shell main">
      <h1 className="page-title">From the kitchen to your campus.</h1>
      <p className="page-subtitle">Your orders, every delicious step of the way.</p>
      {s.orders.length === 0 ? (
        <div className="empty">
          <Package size={48} />
          <h2>No orders just yet.</h2>
          <p>Your first campus meal is waiting.</p>
          <Button asChild className="mt-5">
            <Link to="/">
              Find a meal <ArrowRight />
            </Link>
          </Button>
        </div>
      ) : (
        s.orders.map((o) => (
          <section className="workspace mb-10" key={o.id}>
            <div>
              <div className="flex justify-between mb-3">
                <h2 className="font-bold text-xl">Order #{o.id}</h2>
                <span className="student-tag">{o.step === 3 ? "Delivered" : "Demo delivery"}</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Placed at {o.created} ·{" "}
                {o.step === 3 ? "Delivered to your campus" : "Estimated arrival: 25–30 minutes"}
              </p>
              {steps.map((step, index) => (
                <div className={`step ${index <= o.step ? "done" : ""}`} key={step.title}>
                  <div className="step-icon">
                    <step.icon size={19} />
                  </div>
                  <div>
                    <strong>{step.title}</strong>
                    <p>{index <= o.step ? step.detail : "Coming up next"}</p>
                  </div>
                  {index === o.step && (
                    <span className="ml-auto text-xs text-success">
                      {o.step === 3 ? "Complete" : "Current"}
                    </span>
                  )}
                </div>
              ))}
              {o.step < 3 && (
                <Button onClick={() => s.advance(o.id)}>
                  Simulate next delivery step <ArrowRight />
                </Button>
              )}
              <p className="text-xs text-muted-foreground mt-4">
                Simulated order tracking. No real food is dispatched.
              </p>
            </div>
            <aside className="summary-panel">
              <h2>Your meal recap</h2>
              {o.items.map((i) => {
                const f = foods.find((f) => f.id === i.foodId);
                return f ? (
                  <div className="bill-row" key={i.foodId + i.member}>
                    <span>
                      {i.quantity} × {f.name}
                      <small className="block text-muted-foreground">{i.member}</small>
                    </span>
                    <strong>₹{f.price * i.quantity}</strong>
                  </div>
                ) : null;
              })}
              <div className="bill-row bill-total">
                <span>Demo total</span>
                <span>₹{o.total}</span>
              </div>
              <p className="text-success text-xs">Payment simulated · no money charged</p>
              <Button asChild variant="outline" className="w-full mt-5">
                <Link to="/">Explore more meals</Link>
              </Button>
            </aside>
          </section>
        ))
      )}
    </main>
  );
}
