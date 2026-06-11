import { useState } from "react";
import "./styles/educationalInfoStyle.css";
function Education({ institution, degree, date, handleChange, handleSubmit }) {
  return (
    <form onSubmit={handleSubmit} className="educationalInfoForm">
      <label>
        Institution:{" "}
        <input
          type="text"
          placeholder="Institution"
          name="institution"
          value={institution}
          id="institute"
          onChange={handleChange}
          required
        />
      </label>
      <label>
        Degree:{" "}
        <input
          type="text"
          placeholder="Degree"
          name="degree"
          value={degree}
          id="degree"
          onChange={handleChange}
          required
        />
      </label>
      <label>
        Date:{" "}
        <input
          type="date"
          placeholder="Date"
          name="date"
          value={date}
          id="date"
          onChange={handleChange}
          required
        />
      </label>
      <button type="submit">Submit</button>
    </form>
  );
}
export default function EducationalInfo() {
  const [open, setOpen] = useState(false);
  const [educationInfo, setEducationInfo] = useState({
    institution: "",
    degree: "",
    date: "",
  });
  const [submitted, setSubmitted] = useState(false);
  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    setOpen(false);
  }
  function handleChange(e) {
    setEducationInfo({
      ...educationInfo,
      [e.target.name]: e.target.value,
    });
  }

  function handleEdit() {
    setOpen(true);
    setSubmitted(false);
  }
  return (
    <div>
      <h3 onClick={() => setOpen(!open)}>Educational Information ▼</h3>
      {open && (
        <Education
          institution={educationInfo.institution}
          degree={educationInfo.degree}
          date={educationInfo.date}
          handleChange={handleChange}
          handleSubmit={handleSubmit}
        />
      )}
      {submitted && (
        <div className="generalInfoDisplay">
          <h4>Submitted Information:</h4>
          <p>
            <strong>Institution:</strong> {educationInfo.institution}
          </p>
          <p>
            <strong>Degree:</strong> {educationInfo.degree}
          </p>
          <p>
            <strong>Date:</strong> {educationInfo.date}
          </p>
          <button onClick={handleEdit}>Edit</button>
        </div>
      )}
    </div>
  );
}
