import { createContext, useContext, useState, type ReactNode } from "react";
import { type CartItem, type Order, getBill } from "@/lib/campus";
type Student = { name: string; college: string; verified: boolean };
type CampusState = {
  cart: CartItem[];
  coupon: string;
  setCoupon: (s: string) => void;
  add: (id: string, member?: string) => void;
  change: (id: string, member: string, delta: number) => void;
  student: Student | null;
  login: (s: Student) => void;
  logout: () => void;
  budget: number;
  setBudget: (n: number) => void;
  orders: Order[];
  placeOrder: () => Order | null;
  advance: (id: string) => void;
  group: string;
  setGroup: (s: string) => void;
  member: string;
  setMember: (s: string) => void;
  notice: string;
  notify: (s: string) => void;
};
const Context = createContext<CampusState | null>(null);
export function CampusProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [coupon, setCoupon] = useState("");
  const [student, setStudent] = useState<Student | null>(null);
  const [budget, setBudget] = useState(1000);
  const [orders, setOrders] = useState<Order[]>([]);
  const [group, setGroup] = useState("");
  const [member, setMember] = useState("You");
  const [notice, setNotice] = useState("");
  function notify(s: string) {
    setNotice(s);
    window.setTimeout(() => setNotice(""), 3500);
  }
  function add(id: string, person = member) {
    setCart((c) => {
      const existing = c.find((i) => i.foodId === id && i.member === person);
      return existing
        ? c.map((i) => (i === existing ? { ...i, quantity: i.quantity + 1 } : i))
        : [...c, { foodId: id, quantity: 1, member: person }];
    });
    notify("Added to your order");
  }
  function change(id: string, person: string, delta: number) {
    setCart((c) =>
      c
        .map((i) =>
          i.foodId === id && i.member === person ? { ...i, quantity: i.quantity + delta } : i,
        )
        .filter((i) => i.quantity > 0),
    );
  }
  function placeOrder() {
    if (!cart.length) return null;
    const order: Order = {
      id: `CS${Date.now().toString().slice(-6)}`,
      items: cart.map((i) => ({ ...i })),
      total: getBill(cart, coupon).total,
      step: 0,
      created: new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
    };
    setOrders((o) => [order, ...o]);
    setCart([]);
    setCoupon("");
    notify("Demo order confirmed. No payment was charged.");
    return order;
  }
  return (
    <Context.Provider
      value={{
        cart,
        coupon,
        setCoupon,
        add,
        change,
        student,
        login: setStudent,
        logout: () => setStudent(null),
        budget,
        setBudget,
        orders,
        placeOrder,
        advance: (id) =>
          setOrders((o) =>
            o.map((x) => (x.id === id ? { ...x, step: Math.min(x.step + 1, 3) } : x)),
          ),
        group,
        setGroup,
        member,
        setMember,
        notice,
        notify,
      }}
    >
      {children}
    </Context.Provider>
  );
}
export function useCampus() {
  const state = useContext(Context);
  if (!state) throw new Error("CampusProvider is required");
  return state;
}
