import { useState } from "react";
import "./styles/experienceInfoStyle.css";
function Experience({
  companyName,
  position,
  startDate,
  endDate,
  location,
  description,
  handleChange,
  handleSubmit,
}) {
  return (
    <form onSubmit={handleSubmit} className="experienceInfoForm">
      <label>
        Company Name:{" "}
        <input
          type="text"
          placeholder="Company Name"
          name="companyName"
          value={companyName}
          id="companyName"
          onChange={handleChange}
          required
          className="experienceInfoField"
        />
      </label>
      <label>
        Position:{" "}
        <input
          type="text"
          placeholder="Position"
          name="position"
          value={position}
          id="position"
          onChange={handleChange}
          required
          className="experienceInfoField"
        />
      </label>
      <label>
        Location:{" "}
        <input
          type="text"
          placeholder="Location"
          name="location"
          value={location}
          id="location"
          onChange={handleChange}
          required
          className="experienceInfoField"
        />
      </label>
      <label>
        Description:{" "}
        <input
          type="text"
          placeholder="Description"
          name="description"
          value={description}
          id="description"
          onChange={handleChange}
          required
          className="experienceInfoField"
        />
      </label>
      <label>
        Start Date:{" "}
        <input
          type="date"
          name="startDate"
          value={startDate}
          id="startDate"
          onChange={handleChange}
          required
          className="experienceInfoField"
        />
      </label>
      <label>
        End Date:{" "}
        <input
          type="date"
          name="endDate"
          value={endDate}
          id="endDate"
          onChange={handleChange}
          required
          className="experienceInfoField"
        />
      </label>
      <button type="submit">Submit</button>
    </form>
  );
}
export default function ExperienceInfo({
  companyName,
  position,
  startDate,
  endDate,
  location,
  description,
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
    <div>
      <h3 onClick={() => setOpen(!open)}>Experience Information ▼</h3>
      {open && !submitted && (
        <Experience
          companyName={companyName}
          position={position}
          startDate={startDate}
          endDate={endDate}
          location={location}
          description={description}
          handleChange={handleChange}
          handleSubmit={handleSubmit}
        />
      )}
      {submitted && (
        <div className="generalInfoDisplay">
          <h4>Submitted Information:</h4>
          <p>
            <strong>Company Name:</strong> {companyName}
          </p>
          <p>
            <strong>Position:</strong> {position}
          </p>
          <p>
            <strong>Start Date:</strong> {startDate}
          </p>
          <p>
            <strong>End Date:</strong> {endDate}
          </p>
          <p>
            <strong>Location:</strong> {location}
          </p>
          <p>
            <strong>Description:</strong> {description}
          </p>
          <button onClick={handleEdit}>Edit</button>
        </div>
      )}
    </div>
  );
}
