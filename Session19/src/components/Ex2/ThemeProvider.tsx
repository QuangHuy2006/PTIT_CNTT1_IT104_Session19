import React, { useState } from "react";
import "./style.css"

export default function Ex2() {
  const [theme, setTheme] = useState<boolean>(false);
  const handleChange = () => {
    setTheme(!theme);
    if(theme === false){
      document.body.classList.add("light");
    }else {
      document.body.classList.remove("light");
    }
  }
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: "10px",
      }}
    >
      <h1>My Themed App</h1>
      <button style={{alignSelf: "center"}} onClick={handleChange}>Click me</button>
      <span>Đây là phần nội dung chính của ứng dụng</span>
      <span>Theme hiện tại: {theme === true ? <b>LIGHT</b> : <b>DARK</b>}</span>
    </div>
  );
}
