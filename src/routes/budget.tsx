import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Wallet, Check, ArrowDownRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FoodCard } from "@/components/campus/food-card";
import { useCampus } from "@/components/campus/provider";
import { foods, budgetBalance, head } from "@/lib/campus";
export const Route = createFileRoute("/budget")({
  head: () =>
    head(
      "My weekly budget",
      "Set a weekly food budget, track simulated meal spending and find affordable student meals.",
    ),
  component: Budget,
});
function Budget() {
  const s = useCampus();
  const [amount, setAmount] = useState(String(s.budget));
  const remaining = budgetBalance(s.budget, s.orders);
  const spent = s.budget - remaining;
  return (
    <main className="shell main">
      <h1 className="page-title">Good food. Better money habits.</h1>
      <p className="page-subtitle">Your weekly food budget, all in one place.</p>
      <div className="workspace">
        <section>
          <form
            className="flex items-end gap-3 max-w-md"
            onSubmit={(e) => {
              e.preventDefault();
              const n = Number(amount);
              if (Number.isFinite(n) && n > 0) {
                s.setBudget(n);
                s.notify("Weekly budget updated");
              }
            }}
          >
            <label className="field flex-1 m-0">
              Weekly food budget (₹)
              <input
                type="number"
                min="1"
                step="1"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </label>
            <Button type="submit">
              <Check />
              Save budget
            </Button>
          </form>
          <div className="stat-grid">
            <div className="stat">
              <p>Weekly budget</p>
              <strong>₹{s.budget}</strong>
            </div>
            <div className="stat">
              <p>Spent this week</p>
              <strong>₹{spent}</strong>
            </div>
            <div className="stat">
              <p>{remaining >= 0 ? "Still in your pocket" : "Over budget"}</p>
              <strong className={remaining >= 0 ? "text-success" : "text-destructive"}>
                ₹{Math.abs(remaining)}
              </strong>
            </div>
          </div>
          <div className="progress-track">
            <progress
              aria-label="Weekly budget used"
              value={Math.min(spent, s.budget)}
              max={s.budget}
            />
          </div>
          <p className="text-sm text-muted-foreground">
            {Math.round((spent / s.budget) * 100)}% used ·{" "}
            {remaining >= 0
              ? "You’re in control. Keep it going."
              : "A smaller meal next time can help you get back on track."}
          </p>
          <h2 className="font-bold text-lg mt-8 mb-3">This week’s spending</h2>
          {s.orders.length ? (
            s.orders.map((o) => (
              <div className="bill-row border-b pb-4" key={o.id}>
                <span className="flex gap-3">
                  <ArrowDownRight className="text-primary" size={17} />
                  {o.id} · {o.created}
                </span>
                <strong>₹{o.total}</strong>
              </div>
            ))
          ) : (
            <p className="text-sm text-muted-foreground py-5">
              No spending yet. Your next demo order will appear here.
            </p>
          )}
        </section>
        <aside className="summary-panel">
          <Wallet className="text-primary mb-4" size={30} />
          <h2>Your weekly game plan</h2>
          <p className="text-sm leading-6 text-muted-foreground">
            With ₹{Math.max(remaining, 0)} left, you could enjoy{" "}
            {Math.floor(Math.max(remaining, 0) / 69)} meals starting at ₹69, before delivery.
          </p>
          <div className="mt-5 bg-success-soft text-success rounded-md p-4 text-xs leading-5">
            Campus tip: ordering with friends unlocks free delivery when your total reaches ₹199.
          </div>
          <p className="text-xs text-muted-foreground mt-4">
            Demo tracker · this session’s orders only. Your budget starts fresh when you reload.
          </p>
        </aside>
      </div>
      <section className="section">
        <div className="section-head">
          <div>
            <h2>Easy on your wallet.</h2>
            <p>Meals under ₹99 {remaining > 0 ? "that fit your remaining budget." : "."}</p>
          </div>
        </div>
        <div className="food-grid">
          {foods
            .filter((f) => f.price < 99 && (remaining <= 0 || f.price <= remaining))
            .map((f) => (
              <FoodCard key={f.id} food={f} />
            ))}
        </div>
        {remaining > 0 && remaining < 69 && (
          <p className="text-sm text-muted-foreground">
            Your remaining budget is below our lowest meal price of ₹69.
          </p>
        )}
      </section>
    </main>
  );
}
