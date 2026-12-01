import paneer from "@/assets/paneer.jpg";
import burger from "@/assets/burger.jpg";
import pizza from "@/assets/pizza.jpg";
import dosa from "@/assets/dosa.jpg";
export type Food = {
  id: string;
  name: string;
  restaurant: string;
  category: string;
  price: number;
  original: number;
  image: string;
  rating: string;
  time: string;
  veg: boolean;
  combo: boolean;
};
export const foods: Food[] = [
  {
    id: "paneer",
    name: "Paneer Rice Bowl",
    restaurant: "The Bowl Company",
    category: "Rice bowls",
    price: 89,
    original: 149,
    image: paneer,
    rating: "4.5",
    time: "20–25 min",
    veg: true,
    combo: false,
  },
  {
    id: "burger",
    name: "Classic Burger Combo",
    restaurant: "Burger Theory",
    category: "Burgers",
    price: 129,
    original: 199,
    image: burger,
    rating: "4.3",
    time: "15–20 min",
    veg: false,
    combo: true,
  },
  {
    id: "pizza",
    name: "Personal Pepperoni Pizza",
    restaurant: "Pizza Junction",
    category: "Pizza",
    price: 99,
    original: 179,
    image: pizza,
    rating: "4.4",
    time: "25–30 min",
    veg: false,
    combo: false,
  },
  {
    id: "dosa",
    name: "Crispy Masala Dosa",
    restaurant: "South Express",
    category: "South Indian",
    price: 69,
    original: 110,
    image: dosa,
    rating: "4.6",
    time: "15–20 min",
    veg: true,
    combo: false,
  },
  {
    id: "thali",
    name: "Paneer Mini Thali",
    restaurant: "The Bowl Company",
    category: "Thalis",
    price: 139,
    original: 219,
    image: paneer,
    rating: "4.5",
    time: "20–25 min",
    veg: true,
    combo: true,
  },
  {
    id: "slice",
    name: "Pizza & Drink Combo",
    restaurant: "Pizza Junction",
    category: "Combos",
    price: 149,
    original: 239,
    image: pizza,
    rating: "4.4",
    time: "25–30 min",
    veg: false,
    combo: true,
  },
  {
    id: "breakfast",
    name: "Dosa Breakfast Combo",
    restaurant: "South Express",
    category: "Combos",
    price: 119,
    original: 169,
    image: dosa,
    rating: "4.6",
    time: "15–20 min",
    veg: true,
    combo: true,
  },
  {
    id: "mini",
    name: "Campus Veg Burger",
    restaurant: "Burger Theory",
    category: "Burgers",
    price: 79,
    original: 129,
    image: burger,
    rating: "4.3",
    time: "15–20 min",
    veg: true,
    combo: false,
  },
];
export type CartItem = { foodId: string; quantity: number; member: string };
export type Order = { id: string; items: CartItem[]; total: number; step: number; created: string };
export function getBill(items: CartItem[], coupon: string) {
  const subtotal = items.reduce(
    (sum, item) => sum + (foods.find((f) => f.id === item.foodId)?.price ?? 0) * item.quantity,
    0,
  );
  const discount = coupon === "CAMPUS20" ? Math.min(Math.round(subtotal * 0.2), 60) : 0;
  const delivery = subtotal === 0 || subtotal >= 199 || coupon === "FREEDEL" ? 0 : 20;
  return { subtotal, discount, delivery, total: subtotal - discount + delivery };
}
export function splitBill(items: CartItem[], total: number) {
  const members = [...new Set(items.map((i) => i.member))];
  const subtotal = getBill(items, "").subtotal;
  let allocated = 0;
  return members.map((name, index) => {
    const cost = getBill(
      items.filter((i) => i.member === name),
      "",
    ).subtotal;
    const amount =
      index === members.length - 1
        ? total - allocated
        : Math.round(subtotal ? (total * cost) / subtotal : 0);
    allocated += amount;
    return { name, cost, amount };
  });
}
export function budgetBalance(budget: number, orders: Order[]) {
  return budget - orders.reduce((s, o) => s + o.total, 0);
}
export function head(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | Swiggy Campus Saver` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | Swiggy Campus Saver` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
