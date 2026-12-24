import React from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import "./dashboard.css";

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <Layout title="Dashboard">
      <div className="dashboard-widgets">
        <div className="widget" onClick={() => navigate("/user/heart-rate")}>
          <h2>Heart Rate</h2>
          <div className="chart-placeholder">Chart Here</div>
        </div>

        <div className="widget" onClick={() => navigate("/user/skin-temp")}>
          <h2>Skin Temperature</h2>
          <div className="chart-placeholder">Chart Here</div>
        </div>

        <div className="widget" onClick={() => navigate("/user/spo2")}>
          <h2>SpO2 %</h2>
          <div className="chart-placeholder">Chart Here</div>
        </div>

        <div className="widget" onClick={() => navigate("/user/blood-pressure")}>
          <h2>Blood Pressure</h2>
          <div className="chart-placeholder">Chart Here</div>
        </div>

        <div className="widget" onClick={() => navigate("/user/mobility")}>
          <h2>Mobility</h2>
          <div className="chart-placeholder">Steps, Movement, Gait</div>
        </div>

        <div className="widget" onClick={() => navigate("/user/ecg")}>
          <h2>ECG</h2>
          <div className="chart-placeholder">ECG Graph / Signal</div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;