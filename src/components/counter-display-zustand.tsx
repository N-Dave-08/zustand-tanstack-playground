"use client";

import { useCounterStore } from "@/store/use-counter-store";

export default function CounterDisplayZustand() {
  /*
    Subscribe to ONLY the count value.

    Zustand remembers:

    "This component cares about count."
  */
  const count = useCounterStore((state) => state.count);

  /*
    Initially renders:

    <h1>0</h1>
  */
  return <h1>{count}</h1>;
}
