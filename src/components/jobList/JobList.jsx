import React, { useContext } from "react";
import { JobContext } from "../JobContext";
import "./jobList.css";
import JobForm from "../jobForm/JobForm";
import { useNavigate } from "react-router-dom";

const JobList = ({ summary, company, salary, title, tag, image, id }) => {
  const navigate = useNavigate();
  const { loading, fetchJob, setEditingJob } = useContext(JobContext);
  console.log("salary", salary);
  const handleDelete = async (id) => {
    console.log("delete button was clicked");
    try {
      const res = await fetch(`http://localhost:3000/jobs/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("fail to delete");
      alert("card deleted successfully");
      await fetchJob();
    } catch (error) {
      console.error("error in deleting card", error);
    }
  };

  const handleJobEdit = () => {
    setEditingJob({
      id,
      image,
      summary,
      tag,
      title,
      company,
      salary,
    });
    navigate("/login");
    // console.log(formInput);
  };

  return (
    <>
      {/* <JobForm/> */}
      <div className="mainContainer">
        <div>
          {loading ? (
            <div className="spin"></div>
          ) : (
            <div className="container">
              <div className="image">
                <img src={image} alt="" />
              </div>
              <div className="content">
                <div className="title">
                  <h3>
                    Job Title: <span>{title}</span>
                  </h3>
                  <div className="company">
                    <p>
                      {" "}
                      Company: <span> {company} </span>{" "}
                    </p>
                  </div>
                  <div className="salary">
                    <p>
                      <span>Salary</span> - ${salary}
                    </p>
                  </div>
                  <div className="listTag">
                    <p>Tags:</p>
                    <div className="list">
                      <ul>
                        {" "}
                        {tag?.map((eachTag) => {
                          return <li> {eachTag}</li>;
                        })}
                      </ul>
                      <div>
                        <img src={image} alt="" />
                      </div>
                    </div>
                  </div>
                  <div className="lorem30">{summary}</div>
                  <div>
                    <button>Job discription</button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="btn">
          <button
            className="btn1"
            onClick={() =>
              handleJobEdit({
                id,
                company,
                salary,
                image,
                summary,
                title,
                tag,
              })
            }
          >
            <h1>Edit</h1>
          </button>
          <button className="btn2" onClick={() => handleDelete(id)}>
            <h1>Delete</h1>
          </button>
        </div>
      </div>{" "}
    </>
  );
};

export default JobList;
