import { useState } from "react";
import "./styles/generalInfoStyle.css";

export default function GeneralInfo({
  name,
  phone,
  email,
  linkedin,
  github,
  handleChange,
}) {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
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
      {open && !submitted && (
        <form className="generalInfoForm" onSubmit={handleSubmit}>
          <label >
            Full Name:{" "}
            <input
              type="text"
              placeholder="Full Name"
              name="name"
              id="name"
              value={name}
              onChange={handleChange}
              required
              className="generalInfoField"
            />
          </label>
          <label>
            Phone Number:{" "}
            <input
              type="tel"
              placeholder="Phone Number"
              name="phone"
              id="phone"
              value={phone}
              onChange={handleChange}
              required
              className="generalInfoField"  
            />
          </label>
          <label >
            Email:{" "}
            <input
              type="email"
              placeholder="Email"
              name="email"
              id="email"
              value={email}
              onChange={handleChange}
              required
              className="generalInfoField"
            />
          </label>
          <label >
            LinkedIn:{" "}
            <input
              type="url"
              placeholder="LinkedIn"
              name="linkedin"
              id="linkedin"
              value={linkedin}
              onChange={handleChange}
              required
              className="generalInfoField"
            />
          </label>
          <label >
            Github:{" "}
            <input
              type="url"
              placeholder="Github"
              name="github"
              id="github"
              value={github}
              onChange={handleChange}
              required
              className="generalInfoField"
            />
          </label>
          <button type="submit">Submit</button>
        </form>
      )}
      {submitted && (
        <div className="generalInfoDisplay">
          <h4>Submitted Information:</h4>
          <p>
            <strong>Name:</strong> {name}
          </p>
          <p>
            <strong>Phone:</strong> {phone}
          </p>
          <p>
            <strong>Email:</strong> {email}
          </p>
          <p>
            <strong>LinkedIn:</strong>{" "}
            <a href={linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </p>
          <p>
            <strong>GitHub:</strong>{" "}
            <a href={github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </p>
          <button onClick={handleEdit}>Edit</button>
        </div>
      )}
    </div>
  );
}
