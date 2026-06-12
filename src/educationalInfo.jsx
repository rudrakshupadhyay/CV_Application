import { useState } from "react";
import "./styles/educationalInfoStyle.css";
function Education({
  institution,
  degree,
  startdate,
  enddate,
  handleChange,
  handleSubmit,
}) {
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
          className="educationalInfoField"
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
          className="educationalInfoField"
        />
      </label>
      <label>
        Start Date:{" "}
        <input
          type="date"
          name="startdate"
          value={startdate}
          id="startdate"
          onChange={handleChange}
          required
          className="educationalInfoField"
        />
      </label>
      <label>
        End Date:{" "}
        <input
          type="date"
          name="enddate"
          value={enddate}
          id="enddate"
          onChange={handleChange}
          required
          className="educationalInfoField"
        />
      </label>
      <button type="submit" className="btnSubmit">Submit</button>
    </form>
  );
}
export default function EducationalInfo({
  institution,
  degree,
  startdate,
  enddate,
  handleChange,
  open,
  submitted,
  handleSubmit,
  handleEdit,
  handleOpen,
}) {
  return (
    <div>
      <h3 onClick={handleOpen}>Educational Information ▼</h3>
      {open && !submitted && (
        <Education
          institution={institution}
          degree={degree}
          startdate={startdate}
          enddate={enddate}
          handleChange={handleChange}
          handleSubmit={handleSubmit}
        />
      )}
      {submitted && (
        <div className="educationalInfoDisplay">
          <h4>Submitted Information:</h4>
          <p>
            <strong>Institution:</strong> {institution}
          </p>
          <p>
            <strong>Degree:</strong> {degree}
          </p>
          <p>
            <strong>Start Date:</strong> {startdate}
          </p>
          <p>
            <strong>End Date:</strong> {enddate}
          </p>
          <button onClick={handleEdit} className="btnEdit">
            Edit
          </button>
        </div>
      )}
    </div>
  );
}
