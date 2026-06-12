import "./styles/preview.css";
export default function preview({
  generalInfo,
  educationInfo,
  experienceInfo,
  handleViewCV,
}) {
  function formatDate(dateString) {
    const [year, month, day] = dateString.split("-");
    return `${day}/${month}/${year}`;
  }
  return (
    <div className="preview">
      <h1 className="previewTitle">CV Preview</h1>
      <div className="previewSection">
        <h1 className="previewName">{generalInfo.name}</h1>
        <hr />
        <div className="contact-bar">
          <span>{generalInfo.email}</span>
          <span>{generalInfo.phone}</span>
          <span>
            <a
              href={generalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contactBarLinkdin"
            >
              LinkedIn
            </a>
          </span>
          <span>
            <a
              href={generalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="contactBarGithub"
            >
              Github
            </a>
          </span>
        </div>
        <hr />
        <div className="educationSection">
          <h2>Education</h2>
          <hr />
          <div className="collegeName">
            <h3>{educationInfo.institution}</h3>
            <div className="educationDegree">
              <div>{educationInfo.degree}</div>
              <div className="educationDates">
                <div>
                  {formatDate(educationInfo.startDate)} -{" "}
                  {formatDate(educationInfo.endDate)}
                </div>{" "}
              </div>
            </div>
          </div>
        </div>
        <div className="experienceSection">
          <h2>Experience</h2>
          <hr />
          <div className="experienceDetail">
            <div>
              <h3>{experienceInfo.companyName}</h3>
              <div className="experiencePosLoc">{experienceInfo.position}</div>
              <div className="experiencePosLoc">{experienceInfo.location}</div>
            </div>
            <div>
              <div>
                {formatDate(experienceInfo.startDate)} -{" "}
                {formatDate(experienceInfo.endDate)}
              </div>{" "}
            </div>
          </div>
          <p className="experienceDescrip">{experienceInfo.description}</p>
        </div>
      </div>
      <button onClick={handleViewCV} className="btnBack">
        Back
      </button>
    </div>
  );
}
