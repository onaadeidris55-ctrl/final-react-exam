import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <section className="counter-card" aria-label="Counter">
      <h2>Counter</h2>
      <p className="counter-value" aria-live="polite">
        {count}
      </p>
      <div className="counter-controls">
        <button type="button" onClick={() => setCount((value) => value - 1)}>
          Decrement
        </button>
        <button type="button" onClick={() => setCount(0)}>
          Reset
        </button>
        <button type="button" onClick={() => setCount((value) => value + 1)}>
          Increment
        </button>
      </div>
    </section>
  );
}

export default Counter;
