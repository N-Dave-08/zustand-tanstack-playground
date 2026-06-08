interface IncrementButtonProps {
  onIncrement: () => void;
}

export default function IncrementButton({ onIncrement }: IncrementButtonProps) {
  return (
    <button className="btn" onClick={onIncrement}>
      Increment
    </button>
  );
}
