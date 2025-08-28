import React, { useEffect, useRef, useState } from "react";

export default function RenderCounter() {
  const [input, setInput] = useState<string>("");
  const [count, setCount] = useState<number>(0);
  const renderCount = useRef(0);
  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
    setCount(count + 1);
  };
  useEffect(() => {
    renderCount.current = renderCount.current + 1;
  });
  return (
    <div>
      <span>input:</span>
      <input type="text" onChange={handleInput}></input>
      <span style={{display: "block"}}>Component đã render: {count}lần</span>
    </div>
  );
}
