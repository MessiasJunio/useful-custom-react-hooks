import { useState } from "react";
import usePrevious from "../../hooks/usePrevious/usePrevious";

const Previous = () => {
  const [count, setCount] = useState(0);
  const previousCount = usePrevious(count);

  return (
    <>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        <div>current: {count}</div>
        <div>Previous: {previousCount}</div>
      </div>
      <button onClick={() => setCount((currentCount) => currentCount + 1)}>
        Increment
      </button>
    </>
  );
};

export default Previous;
