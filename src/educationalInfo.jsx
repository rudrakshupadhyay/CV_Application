import { useState } from "react";
import "./styles/educationalInfoStyle.css";
function Education({
  institution,
  degree,
  startDate,
  endDate,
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
          name="startDate"
          value={startDate}
          id="startDate"
          onChange={handleChange}
          required
          className="educationalInfoField"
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
          className="educationalInfoField"
        />
      </label>
      <button type="submit" className="btnSubmit">
        Submit
      </button>
    </form>
  );
}
export default function EducationalInfo({
  institution,
  degree,
  startDate,
  endDate,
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
          startDate={startDate}
          endDate={endDate}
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
            <strong>Start Date:</strong> {startDate}
          </p>
          <p>
            <strong>End Date:</strong> {endDate}
          </p>
          <button onClick={handleEdit} className="btnEdit">
            Edit
          </button>
        </div>
      )}
    </div>
  );
}
