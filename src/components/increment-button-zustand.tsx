import { useCounterStore } from "@/store/use-counter-store";

export default function IncrementButtonZustand() {
  /*
    Get the increment function from the store.

    We are NOT subscribing to count.

    We only need the action.
  */
  const increment = useCounterStore((state) => state.increment);

  return (
    <button className="btn" onClick={increment}>
      Increment
    </button>
  );
}
