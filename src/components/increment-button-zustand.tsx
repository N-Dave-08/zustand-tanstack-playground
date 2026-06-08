import { useCounterStore } from "@/store/use-counter-store";

export default function IncrementButtonZustand() {
  const increment = useCounterStore((state) => state.increment);

  return (
    <button className="btn" onClick={increment}>
      Increment Zustand
    </button>
  );
}
