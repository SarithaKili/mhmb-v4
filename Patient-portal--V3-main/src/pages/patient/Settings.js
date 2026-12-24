import React from "react";
import Layout from "../../components/Layout";
import "./Settings.css";

const settingsOptions = [
  { name: "Edit Profile", icon: "/assets/edit.png" },
  { name: "Personalization", icon: "/assets/personalization.png" },
  { name: "Account Security", icon: "/assets/security.png" },
  { name: "Privacy & Data Management", icon: "/assets/privacy.png" },
  { name: "Health & Medical Preferences", icon: "/assets/health.png" }
];

const Settings = () => {
  return (
    <Layout title="Settings">
      <div className="settings-content">
        {settingsOptions.map((option, index) => (
          <div key={index} className="settings-item">
            <span>{option.name}</span>
            <img src={option.icon} alt={option.name} className="settings-icon" />
          </div>
        ))}
      </div>
    </Layout>
  );
};

export default Settings;
