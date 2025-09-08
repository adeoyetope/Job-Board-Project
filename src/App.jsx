import React from "react";
import Home from "./components/home/Home";
import JobList from "./components/jobList/JobList";
import JobForm from "./components/jobForm/JobForm";
import LoginForm from "./components/login/LoginForm";
import { Route, Routes } from "react-router-dom";
import NavBar from "./components/NavBar";
import Login from "./components/login/Login";

const App = () => {
  return (
    <>
      {/* <NavBar /> */}
      <Routes>
        <Route path="/" element={<Home />} />

        {/* <JobList/> */}

        <Route path="/login" element={<Login />} />
        <Route path="/jobForm" element={<JobForm />} />
        <Route path="/accountForm" element={<LoginForm />} />
      </Routes>
    </>
  );
};

export default App;
