import { useState } from "react";

function Counter() {
  // count = current value
  // setCount = function used to change count
  // 0 = initial value
  const [count, setCount] = useState(0);

  // Increase counter
  const increaseCounter = () => {
    setCount(count + 1);
  };

  // Decrease counter
  const decreaseCounter = () => {
    setCount(count - 1);
  };

  return (
    <div>
      <h1>Counter Application</h1>

      <h2>Count: {count}</h2>

      <button onClick={increaseCounter}>Increase</button>

      <button onClick={decreaseCounter}>Decrease</button>

      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

export default Counter;