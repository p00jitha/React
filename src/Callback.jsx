import { useState, memo, useCallback } from "react";

const Child = memo(({ onClick }) => {
  console.log("Child Rendered");

  return <button onClick={onClick}>Click</button>;
});

function Parent() {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    console.log("Clicked");
  }, []);

  return (
    <>
      <Child onClick={handleClick} />

      <button onClick={() => setCount(prev => prev + 1)}>
        Increment
      </button>

      <p>{count}</p>
    </>
  );
}

export default Parent;