import React from "react";
import { useState } from "react";
import { createContext, useEffect } from "react";
// import jsonData from "../../db.json";

export const JobContext = createContext(null);
export const JobContextProvider = (props) => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState();
  const [editingJob, setEditingJob] = useState(null);
  const [form, setForm] = useState(null);

  const fetchJob = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://localhost:3000/jobs");

      const data = await response.json();
      console.log("Fetched data:", data);
      setJobs(data);
    } catch (error) {
      console.error("error fetching jobs data", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJob();
  }, []);

  const filterJobs = (input) => {
    const newJobs = [...jobs];
    const filteredjobs = newJobs.filter((job) =>
      job.title.toLowerCase().includes(input.toLowerCase())
    );

    setJobs(filteredjobs);
  };

  const resetJobs = () => {
    fetchJob();
  };

  const contextValue = {
    jobs,
    setJobs,
    loading,
    setLoading,
    filterJobs,
    resetJobs,
    fetchJob,
    editingJob,
    setEditingJob,
    form,
    setForm,
  };

  return (
    <JobContext.Provider value={contextValue}>
      {props.children}
    </JobContext.Provider>
  );
};

// export default JobContextProvider;
