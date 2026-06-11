import { useState } from "react";
import "./styles/generalInfoStyle.css";

export default function GeneralInfo() {
  const [open, setOpen] = useState(false);
  const [generalInfo, setGeneralInfo] = useState({
    name: "",
    phone: "",
    email: "",
    linkedin: "",
    github: "",
  });
  const [submitted, setSubmitted] = useState(false);
  function handleChange(e) {
    setGeneralInfo({
      ...generalInfo,
      [e.target.name]: e.target.value,
    });
  }
  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    setOpen(false);
  }
  function handleEdit() {
    setOpen(true);
    setSubmitted(false);
  }
  return (
    <div className="personalInfo">
      <h3 onClick={() => setOpen(!open)}>Personal Information ▼</h3>
      {open && (
        <form className="generalInfoForm" onSubmit={handleSubmit}>
          <label className="generalInfoField">
            Full Name:{" "}
            <input
              type="text"
              placeholder="Full Name"
              name="name"
              id="name"
              value={generalInfo.name}
              onChange={handleChange}
              required
            />
          </label>
          <label className="generalInfoField">
            Phone Number:{" "}
            <input
              type="tel"
              placeholder="Phone Number"
              name="phone"
              id="phone"
              value={generalInfo.phone}
              onChange={handleChange}
              required
            />
          </label>
          <label className="generalInfoField">
            Email:{" "}
            <input
              type="email"
              placeholder="Email"
              name="email"
              id="email"
              value={generalInfo.email}
              onChange={handleChange}
              required
            />
          </label>
          <label className="generalInfoField">
            LinkedIn:{" "}
            <input
              type="url"
              placeholder="LinkedIn"
              name="linkedin"
              id="linkedin"
              value={generalInfo.linkedin}
              onChange={handleChange}
              required
            />
          </label>
          <label className="generalInfoField">
            Github:{" "}
            <input
              type="url"
              placeholder="Github"
              name="github"
              id="github"
              value={generalInfo.github}
              onChange={handleChange}
              required
            />
          </label>
          <button type="submit">Submit</button>
        </form>
      )}
      {submitted && (
        <div className="generalInfoDisplay">
          <h4>Submitted Information:</h4>
          <p>
            <strong>Name:</strong> {generalInfo.name}
          </p>
          <p>
            <strong>Phone:</strong> {generalInfo.phone}
          </p>
          <p>
            <strong>Email:</strong> {generalInfo.email}
          </p>
          <p>
            <strong>LinkedIn:</strong>{" "}
            <a
              href={generalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </p>
          <p>
            <strong>GitHub:</strong>{" "}
            <a
              href={generalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </p>
          <button onClick={handleEdit}>Edit</button>
        </div>
      )}
    </div>
  );
}
