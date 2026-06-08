"use client";

import { useState } from "react";
import CounterDisplay from "../components/counter-display";
import IncrementButton from "../components/increment-button";

export default function Home() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <CounterDisplay count={count} />
      <IncrementButton onIncrement={() => setCount(count + 1)} />
    </div>
  );
}
