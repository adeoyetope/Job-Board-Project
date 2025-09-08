import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
// import { jsxs } from "react/jsx-runtime";

const LoginForm = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState(() => {
    const storedUsers = localStorage.getItem("credential");
    return storedUsers ? JSON.parse(storedUsers) : [];
  });
  const [showLogin, setShowLogin] = useState(true);
  const [accountMail, setAccountMail] = useState({
    mail: "",
    password: "",
  });

  const handleChangeAcc = (e) => {
    e.preventDefault();
    const { name, value, type, checked } = e.target;
    setAccountMail((prv) => {
      return { ...prv, [name]: type === "checkbox" ? checked : value };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newUsers = [...users, accountMail];

    setUsers(newUsers);
    let credentialString = JSON.stringify(newUsers);
    localStorage.setItem("credential", credentialString);
    console.log(localStorage);
    navigate("/login");
  };
  return (
    <div>
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          width: "150px",
          padding: "20px 15px",
        }}
      >
        <label>Mail</label>
        <input
          type="email"
          name="mail"
          value={accountMail.mail}
          onChange={handleChangeAcc}
        />
        <label>Password</label>
        <input
          type="password"
          name="password"
          value={accountMail.password}
          onChange={handleChangeAcc}
        />{" "}
        <button>Submit</button>
        {/* <button> </button> */}
      </form>
      {/* <Link to="/login">login</Link>{" "} */}
    </div>
  );
};

export default LoginForm;
