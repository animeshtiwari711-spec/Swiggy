import { Plus, Star, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { type Food } from "@/lib/campus";
import { useCampus } from "./provider";
export function FoodCard({ food }: { food: Food }) {
  const { add, cart } = useCampus();
  const count = cart.filter((i) => i.foodId === food.id).reduce((s, i) => s + i.quantity, 0);
  return (
    <article className="food-card">
      <div className="food-photo">
        <img src={food.image} alt={food.name} loading="lazy" width={512} height={512} />
        <span className="food-label">SAVE ₹{food.original - food.price} · STUDENT SPECIAL</span>
      </div>
      <div className="food-body">
        <div className="food-title-row">
          <h3>{food.name}</h3>
          <span className="rating">
            <Star size={10} fill="currentColor" />
            {food.rating}
          </span>
        </div>
        <p>
          {food.restaurant} · {food.time}
        </p>
        <div className="price-row">
          <strong>₹{food.price}</strong>
          <del>₹{food.original}</del>
          <Button
            variant="add"
            size="sm"
            className="add"
            aria-label={`Add ${food.name}`}
            onClick={() => add(food.id)}
          >
            {count ? <Check /> : <Plus />}
            {count ? `${count} added` : "ADD"}
          </Button>
        </div>
      </div>
    </article>
  );
}
