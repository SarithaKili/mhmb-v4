import React from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserMd, faUser } from "@fortawesome/free-solid-svg-icons";
import "./UserTypeSelection.css";

const UserTypeSelection = () => {
  const navigate = useNavigate();
  const isDoctorPortal = process.env.REACT_APP_PORTAL_TYPE === "doctor";

  const handleRoleSelect = (role) => {
    if (role === "doctor") {
      if (isDoctorPortal) {
        navigate("/doctor/login");
      } else {
        window.location.href = `${process.env.REACT_APP_DOCTOR_PORTAL_URL}/doctor/login`;
      }
    } else if (role === "patient") {
      if (!isDoctorPortal) {
        navigate("/user/login");
      } else {
        window.location.href = `${process.env.REACT_APP_PATIENT_PORTAL_URL}/user/login`;
      }
    }
  };

  return (
    <div className="user-selection-container">
      <div className="title-container">
        <h1 className="app-title">Welcome to MHMB</h1>
        <h3 className="subtitle">(Multi-Purpose Health Monitoring Band)</h3>
      </div>

      <div className="glass-card">
        <h2>Who are you?</h2>
        <div className="button-group">
          <div className="user-card patient" onClick={() => handleRoleSelect("patient")}>
            <FontAwesomeIcon icon={faUser} className="user-icon" />
            <span className="user-label">I am a Patient</span>
          </div>
          <div className="user-card doctor" onClick={() => handleRoleSelect("doctor")}>
            <FontAwesomeIcon icon={faUserMd} className="user-icon" />
            <span className="user-label">I am a Doctor</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserTypeSelection;