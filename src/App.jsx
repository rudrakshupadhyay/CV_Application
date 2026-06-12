import GeneralInfo from "./generalInfo";
import EducationalInfo from "./educationalInfo";
import ExperienceInfo from "./experienceInfo";
import { useState } from "react";
import "./App.css";

function App() {
  const [generalInfo, setGeneralInfo] = useState({
    name: "",
    phone: "",
    email: "",
    linkedin: "",
    github: "",
  });
  const [educationInfo, setEducationInfo] = useState({
    institution: "",
    degree: "",
    startdate: "",
    enddate: "",
  });
  const [experienceInfo, setExperienceInfo] = useState({
    companyName: "",
    position: "",
    startDate: "",
    endDate: "",
    location: "",
    description: "",
  });
  function handleChangeGeneralInfo(e) {
    setGeneralInfo({
      ...generalInfo,
      [e.target.name]: e.target.value,
    });
  }
  function handleChangeEducationInfo(e) {
    setEducationInfo({
      ...educationInfo,
      [e.target.name]: e.target.value,
    });
  }
  function handleChangeExperienceInfo(e) {
    setExperienceInfo({
      ...experienceInfo,
      [e.target.name]: e.target.value,
    });
  }
  const [openEducationalInfo, setOpenEducationalInfo] = useState(false);
  const [submittedEducationalInfo, setSubmittedEducationalInfo] =
    useState(false);
  function handleSubmitEducationalInfo(e) {
    e.preventDefault();
    setSubmittedEducationalInfo(true);
    setOpenEducationalInfo(false);
  }
  function handleEditEducationalInfo() {
    setOpenEducationalInfo(true);
    setSubmittedEducationalInfo(false);
  }
  function handleOpenEducationalInfo() {
    setOpenEducationalInfo(openEducationalInfo ? false : true);
  }
  const [openGeneralInfo, setOpenGeneralInfo] = useState(false);
  const [submittedGeneralInfo, setSubmittedGeneralInfo] = useState(false);
  function handleSubmitGeneralInfo(e) {
    e.preventDefault();
    setSubmittedGeneralInfo(true);
    setOpenGeneralInfo(false);
  }
  function handleEditGeneralInfo() {
    setOpenGeneralInfo(true);
    setSubmittedGeneralInfo(false);
  }
  function handleOpenGeneralInfo() {
    setOpenGeneralInfo(openGeneralInfo ? false : true);
  }
  const [openExperienceInfo, setOpenExperienceInfo] = useState(false);
  const [submittedExperienceInfo, setSubmittedExperienceInfo] = useState(false);
  function handleSubmitExperienceInfo(e) {
    e.preventDefault();
    setSubmittedExperienceInfo(true);
    setOpenExperienceInfo(false);
  }
  function handleEditExperienceInfo() {
    setOpenExperienceInfo(true);
    setSubmittedExperienceInfo(false);
  }
  function handleOpenExperienceInfo() {
    setOpenExperienceInfo(openExperienceInfo ? false : true);
  }
  return (
    <div className="containerApp">
      <div className="App">
        <GeneralInfo
          {...generalInfo}
          handleChange={handleChangeGeneralInfo}
          open={openGeneralInfo}
          submitted={submittedGeneralInfo}
          handleSubmit={handleSubmitGeneralInfo}
          handleEdit={handleEditGeneralInfo}
          handleOpen={handleOpenGeneralInfo}
        />
        <hr/>
        <EducationalInfo
          {...educationInfo}
          handleChange={handleChangeEducationInfo}
          open={openEducationalInfo}
          submitted={submittedEducationalInfo}
          handleSubmit={handleSubmitEducationalInfo}
          handleEdit={handleEditEducationalInfo}
          handleOpen={handleOpenEducationalInfo}
        />
        <hr/>
        <ExperienceInfo
          {...experienceInfo}
          handleChange={handleChangeExperienceInfo}
          open={openExperienceInfo}
          submitted={submittedExperienceInfo}
          handleSubmit={handleSubmitExperienceInfo}
          handleEdit={handleEditExperienceInfo}
          handleOpen={handleOpenExperienceInfo}
        />
      </div>
    </div>
  );
}

export default App;
