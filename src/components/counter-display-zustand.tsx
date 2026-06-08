"use client";

import { useCounterStore } from "@/store/use-counter-store";

export default function CounterDisplayZustand() {
  const count = useCounterStore((state) => state.count);

  return <h1>{count}</h1>;
}
