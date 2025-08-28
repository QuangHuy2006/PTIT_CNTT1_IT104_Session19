import React, { useState } from "react";

export default function RandomQuote() {
  const quotes = [
    { quote: "Học, học nữa, học mãi." },
    { quote: "Thất bại là mẹ thành công." },
    { quote: "Không gì là không thể." },
    { quote: "Kiến tha lâu đầy tổ." },
    { quote: "Muốn đi nhanh hãy đi một mình, muốn đi xa hãy đi cùng nhau." },
  ];
  const [quote, setQuote] = useState<string>("");
  const handleBtn = () => {
    setQuote(quotes[Math.floor(Math.random() * quotes.length)].quote);
  }
  return <div style={{display: "flex", flexDirection: "column"}}>
    <button onClick={handleBtn} style={{width: "fit-content"}}>Click</button>
    <span>{quote}</span>
  </div>;
}
