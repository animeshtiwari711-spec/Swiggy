import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Users, Copy, Check, Plus, ArrowRight, Link as LinkIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FoodCard } from "@/components/campus/food-card";
import { useCampus } from "@/components/campus/provider";
import { foods, getBill, splitBill, head } from "@/lib/campus";
export const Route = createFileRoute("/group")({
  head: () =>
    head(
      "Group ordering",
      "Bring your campus squad together for a demo group food order with individual shares and bill splitting.",
    ),
  component: Group,
});
function Group() {
  const s = useCampus();
  const [name, setName] = useState("Hostel dinner squad");
  const [friend, setFriend] = useState("");
  const [members, setMembers] = useState(["You", "Riya", "Arjun"]);
  const [invite, setInvite] = useState("");
  const [copied, setCopied] = useState(false);
  const bill = getBill(s.cart, s.coupon);
  const split = splitBill(s.cart, bill.total);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const n = params.get("invite");
    if (n) {
      s.setGroup(n);
      setName(n);
      setInvite(window.location.href);
    }
  }, []);
  function create() {
    s.setGroup(name.trim());
    setInvite(`${window.location.origin}/group?invite=${encodeURIComponent(name.trim())}`);
    s.notify("Your demo group is ready");
  }
  return (
    <main className="shell main">
      <h1 className="page-title">Good food loves company.</h1>
      <p className="page-subtitle">Your squad. One order. Everyone’s own share.</p>
      {!s.group ? (
        <div className="workspace">
          <section className="py-8">
            <Users size={55} className="text-primary mb-6" />
            <h2 className="font-bold text-2xl mb-3">Make it a group thing.</h2>
            <p className="text-muted-foreground text-sm max-w-md leading-6">
              Get the hostel dinner crew together and leave the bill-splitting math to us.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                create();
              }}
              className="max-w-md mt-6"
            >
              <label className="field">
                Group name
                <input value={name} onChange={(e) => setName(e.target.value)} required />
              </label>
              <Button type="submit">
                <Plus />
                Create group order
              </Button>
            </form>
          </section>
          <aside className="summary-panel">
            <h2>A table for your whole squad</h2>
            <div className="bill-row">
              <Check className="text-success" size={17} />
              <span>Individual meal selections</span>
            </div>
            <div className="bill-row">
              <Check className="text-success" size={17} />
              <span>Fair, proportional bill splitting</span>
            </div>
            <div className="bill-row">
              <Check className="text-success" size={17} />
              <span>Free delivery on orders ₹199+</span>
            </div>
            <p className="text-xs text-muted-foreground leading-5 mt-5">
              Group ordering is a same-device demo. Invitation links open the group name; selections
              are not synced between devices.
            </p>
          </aside>
        </div>
      ) : (
        <>
          <div className="workspace">
            <section>
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-bold text-xl">{s.group}</h2>
                <Button
                  variant="link"
                  size="sm"
                  onClick={() => {
                    s.setGroup("");
                    s.setMember("You");
                  }}
                >
                  New group
                </Button>
              </div>
              <label className="field">
                Invitation link
                <div className="flex gap-2 mt-2">
                  <input aria-label="Invitation link" value={invite} readOnly />
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label="Copy invitation link"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(invite);
                        setCopied(true);
                        s.notify("Invitation link copied");
                      } catch {
                        s.notify("Select the invitation link to copy it.");
                      }
                    }}
                  >
                    {copied ? <Check /> : <Copy />}
                  </Button>
                </div>
              </label>
              <p className="text-xs text-muted-foreground leading-5">
                <LinkIcon className="inline mr-1" size={12} />
                Same-device demo. Shared links carry the group name, not a live shared cart.
              </p>
              <label className="field">
                Adding meals as
                <select value={s.member} onChange={(e) => s.setMember(e.target.value)}>
                  {members.map((m) => (
                    <option key={m}>{m}</option>
                  ))}
                </select>
              </label>
              <form
                className="flex gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  const n = friend.trim();
                  if (n && !members.includes(n)) {
                    setMembers((m) => [...m, n]);
                    s.setMember(n);
                    setFriend("");
                  }
                }}
              >
                <input
                  aria-label="Friend name"
                  placeholder="Add a friend’s name"
                  value={friend}
                  onChange={(e) => setFriend(e.target.value)}
                  required
                />
                <Button variant="outline" type="submit">
                  <Plus />
                  Add friend
                </Button>
              </form>
            </section>
            <aside className="summary-panel">
              <h2>Everyone’s share</h2>
              {split.length ? (
                split.map((p) => (
                  <div key={p.name} className="bill-row">
                    <span>
                      {p.name}
                      <small className="block text-muted-foreground mt-1">Meals ₹{p.cost}</small>
                    </span>
                    <strong>₹{p.amount}</strong>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">
                  Add a meal for each friend to see the split.
                </p>
              )}
              <div className="bill-row">
                <span>Subtotal</span>
                <span>₹{bill.subtotal}</span>
              </div>
              <div className="bill-row text-success">
                <span>Discount</span>
                <span>−₹{bill.discount}</span>
              </div>
              <div className="bill-row">
                <span>Delivery</span>
                <span>{bill.delivery ? `₹${bill.delivery}` : "FREE"}</span>
              </div>
              <div className="bill-row bill-total">
                <span>Group total</span>
                <span>₹{bill.total}</span>
              </div>
              <p className="text-xs text-muted-foreground mb-4">
                Delivery and discounts split proportionally by meal cost.
              </p>
              <Button className="w-full" disabled={!s.cart.length} asChild>
                <Link to="/checkout">
                  Review group order <ArrowRight />
                </Link>
              </Button>
            </aside>
          </div>
          <section className="section">
            <div className="section-head">
              <div>
                <h2>What’s {s.member === "You" ? "your" : `${s.member}’s`} pick?</h2>
                <p>Adding to {s.group}.</p>
              </div>
            </div>
            <div className="food-grid">
              {foods.map((f) => (
                <FoodCard key={f.id} food={f} />
              ))}
            </div>
          </section>
        </>
      )}
    </main>
  );
}
