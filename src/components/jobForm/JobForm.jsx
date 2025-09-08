import React, { useEffect, useState } from "react";

import "./jobForm.css";
// import { JobContextProvider } from "../JobContext";
import { JobContext } from "../JobContext";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";

const JobForm = () => {
  const navigate = useNavigate();
  const { fetchJob, editingJob, setEditingJob } = useContext(JobContext);
  const [file, setFile] = useState();
  const [formInput, setFormInput] = useState({
    title: "",
    company: "",
    salary: "",
    summarydescrp: "",
    tag1: "",
    tag2: "",
    textArea: "",
    uniqueId: "",
    photograph: "",
    isChecked: false,
  });

  const handleForm = (e) => {
    const { name, value, type, checked } = e.target;
    setFormInput((prv) => {
      return { ...prv, [name]: type === "checkbox" ? checked : value };
    });
  };
  const handleFile = (e) => {
    setFile(URL.createObjectURL(e.target.files[0]));
    console.log(file);
  };

  useEffect(() => {
    if (editingJob) {
      setFormInput({
        title: editingJob.title,
        company: editingJob.company,
        salary: editingJob.salary,
        textArea: editingJob.summary,
        summarydescrp: editingJob.summary,
        tag1: editingJob.tag?.[0] || "",
        tag2: editingJob.tag?.[1] || "",
        uniqueId: editingJob.id || "",
        photograph: editingJob.image,
        isChecked: true,
      });
      setFile(editingJob.image);
    }
  }, [editingJob]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const jobData = {
      title: formInput.title,
      company: formInput.company,
      salary: formInput.salary,
      job_summary: formInput.textArea,
      tags: [formInput.tag1, formInput.tag2],
      uniqueId: formInput.uniqueId,
      image: file,
    };

    try {
      let response;
      if (editingJob) {
        response = await fetch(`http://localhost:3000/jobs/${editingJob.id}`, {
          method: "PUT",
          headers: {
            "content-type": "application/json",
          },
          body: JSON.stringify(jobData),
        });
        if (!response.ok) throw new Error("Failed to submit");
        alert("form updated succesfully");
        navigate("/");
        await fetchJob();
      } else {
        response = await fetch("http://localhost:3000/jobs", {
          method: "POST",
          headers: {
            "content-type": "application/json",
          },
          body: JSON.stringify(jobData),
        });
        if (!response.ok) throw new Error("Failed to submit");
        alert("job submmitted successfully");
        await fetchJob();

        setFormInput({
          title: "",
          company: "",
          salary: "",
          summarydescrp: "",
          tag1: "",
          tag2: "",
          textArea: "",
          uniqueId: "",
          photograph: "",
          isChecked: false,
        });
        setEditingJob(null);
      }
    } catch (error) {
      console.error("arror adding form", error);
    }
    if (formInput.includes(FormData.uniqueId)) {
      alert("use unique ID");
    }
    navigate("/");
  };

  console.log(formInput.isChecked);
  console.log(formInput);
  return (
    <div className="generalFormContainer">
      <div className="formContainer">
        <div>
          <h1>Job Advertising Form</h1>
        </div>
        <div>
          <p>
            {editingJob
              ? `Update ${formInput.company} information`
              : "Please fill this form to publish your job vacancy"}
          </p>
        </div>

        <div className="form">
          <form action="" onSubmit={handleSubmit}>
            <p>Job Title</p>
            <input
              type="text"
              name="title"
              value={formInput.title}
              onChange={handleForm}
              required
            />
            <p>Name of Company</p>
            <input
              type="text"
              name="company"
              value={formInput.company}
              onChange={handleForm}
              required
            />
            <p>Salary in Dollar</p>
            <input
              type="number"
              name="salary"
              value={formInput.salary}
              onChange={handleForm}
              required
            />
            <p>Job description summary</p>
            <textarea
              name="textArea"
              value={formInput.textArea}
              onChange={handleForm}
              placeholder="type here"
              required
            ></textarea>

            <p>Add Tags</p>
            <div className="tag">
              <input
                type="text"
                name="tag1"
                value={formInput.tag1}
                onChange={handleForm}
                required
              />
              <input
                type="text"
                name="tag2"
                value={formInput.tag2}
                onChange={handleForm}
                required
              />
            </div>
            <p>Job unique number</p>
            <input
              type="text"
              name="uniqueId"
              value={formInput.uniqueId}
              onChange={handleForm}
              required
            />

            <p>upload compny's photograph</p>
            <div className="file">
              <input
                type="file"
                // value={file}
                src={file}
                alt="opload image file"
                onChange={handleFile}
                required
              />
            </div>
            <div className="check">
              <div>
                <input
                  type="checkbox"
                  name="isChecked"
                  id="isChecked"
                  checked={formInput.isChecked}
                  onChange={handleForm}
                  required
                />
              </div>
              <div>
                <p className="accept">
                  {" "}
                  I have accepted the term and condition
                </p>
              </div>
            </div>
            <div>
              <button>{editingJob ? "update" : "Submit"}</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default JobForm;
