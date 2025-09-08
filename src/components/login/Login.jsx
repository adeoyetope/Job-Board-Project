import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import JobForm from "../jobForm/JobForm";

const Login = () => {
  const [login, setLogin] = useState({
    email: "",
    password: "",
  });

  const handleOnchangeLogin = (e) => {
    e.preventDefault();
    const { value, name, type, checked } = e.target;
    setLogin((prv) => {
      return { ...prv, [name]: type === "checkbox" ? checked : value };
    });
  };
  const navigation = useNavigate();
  const handleAuthenticate = (e) => {
    e.preventDefault();
    const LocalUsers = localStorage.getItem("credential");
    const users = LocalUsers? JSON.parse(LocalUsers) : [];
    const matchUser = users.find((user) => {
    return  login.email === user.mail && login.password === user.password
    })
  

    // console.log(userMail);
    if (matchUser) {
      navigation("/jobForm");
    } else {
      alert("wrong emeil or password");
    }
  };

  return (
    <form action="" onSubmit={handleAuthenticate}>
      <div>
        <div>
          <h2>EMAIL</h2>
          <input
            type="email"
            name="email"
            placeholder="example@gmail.com"
            value={login.email}
            onChange={handleOnchangeLogin}
          />
        </div>
        <div>
          <h2>Password</h2>
          <input
            type="password"
            name="password"
            placeholder="*********"
            value={login.password}
            onChange={handleOnchangeLogin}
          />
        </div>

        <button>ok</button>
      </div>
    </form>
  );
};

export default Login;
