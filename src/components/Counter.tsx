import { useState } from "react";

type Props = {
  initialValue: number;
};

const Counter = (props: Props) => {
  const [counter, setCounter] = useState(props.initialValue);

  return (
    <div>
      <p data-testid="counter-value">The counter is {counter}</p>
      <button
        onClick={() => setCounter((prev) => prev + 1)}
        data-testid="counter-button"
      >
        Increase!
      </button>
    </div>
  );
};

export default Counter;
