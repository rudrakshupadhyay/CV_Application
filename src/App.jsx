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
  return (
    <div className="containerApp">
      <div className="App">
        <GeneralInfo {...generalInfo} handleChange={handleChangeGeneralInfo} />
        <EducationalInfo
          {...educationInfo}
          handleChange={handleChangeEducationInfo}
        />
        <ExperienceInfo
          {...experienceInfo}
          handleChange={handleChangeExperienceInfo}
        />
      </div>
    </div>
  );
}

export default App;
