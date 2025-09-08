import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { JobContext } from "../JobContext";
import JobList from "../jobList/JobList";
import "../jobList/jobList.css";
import JobForm from "../jobForm/JobForm";

const Home = () => {
  const { jobs, loading, editingJob } = useContext(JobContext);

  console.log(jobs);

  return (
    <>
    <div>
      {loading ? (
        <div className="spin"></div>
      ) : (
        <div>
          <div>
            <h1>JOB LISTINGS</h1>
          </div>
          {jobs?.map((myJob) => {
            return (
              <JobList
                key={myJob.id}
                id={myJob.id}
                title={myJob.title}
                salary={myJob.salary}
                company={myJob.company}
                tag={myJob.tags}
                image={myJob.image}
                summary={myJob.job_summary}
              />
            );
          })}
        </div>
      )}
      <div>
        <h3>Post your work vacancy here</h3>
      </div>
      <div>
        <button>
          {" "}
          <Link to="/accountForm"> Open account</Link>
        </button>
      </div>
      <div>
        <button>
          {" "}
          <Link to="/login">Login</Link>
        </button>
      </div>
    </div> 
      </>
  );
};

export default Home;
