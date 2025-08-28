import React, { useEffect, useState } from "react";
import "./style.css";
export default function FormInput() {
    const [name, setName] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [nameError, setNameError] = useState<string>("");
    const [emailError, setEmailError] = useState<string>("");
    const handleName = (e : React.ChangeEvent<HTMLInputElement>) => {
        setName(e.target.value);
    }
    const handleEmail = (e : React.ChangeEvent<HTMLInputElement>) => {
        setEmail(e.target.value);
    }
    useEffect(() => {
        if(name === ""){
            setNameError("Trường này là bắt buộc")
        }else{
            setNameError("");
        }
        if(!email){
            setEmailError("");
        }
        else if(!email.endsWith(".com") || !email.includes("@")){
            setEmailError("Email không hợp lệ")
        }else{
            setEmailError("")
        }
    })
    const handleSubmit = (e: React.FormEvent<HTMLButtonElement>) => {
        e.preventDefault();
        if(!nameError && !emailError){
            alert("Gửi thành công");
            setName("");
            setEmail("");
        }
    }
  return (
    <div className="form"
      style={{
        display: "flex",
        flexDirection: "column",
        border: "1px solid black",
        borderRadius: "5px",
      }}
    >
      <h2>Đăng ký thông tin</h2>
      <label>Họ tên</label>
      <input type="text" placeholder="Nhập họ tên..." value={name} onChange={handleName}></input>
      <span>{name === "" ? nameError : ""}</span>
      <label>Email</label>
      <input type="email" placeholder="example@gmail.com" value={email} onChange={handleEmail}></input>
      <span>{emailError !== "" ? emailError : ""}</span>
      <button onClick={handleSubmit}>Gửi</button>
    </div>
  );
}
