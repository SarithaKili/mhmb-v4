import React from "react";
import { useNavigate } from "react-router-dom";
import { BsBoxArrowRight } from "react-icons/bs";
import Layout from "../../components/Layout";
import "./Logout.css"; 

const Logout = () => {
  const navigate = useNavigate();

  // Handle Confirm Logout
  const handleConfirmLogout = () => {
    // Clear session storage or any authentication tokens if needed
    // localStorage.removeItem("userToken");
    
    navigate("/"); // Redirect to login page
  };

  return (
    <Layout> {/* Wrapping inside Layout */}
      <div className="logout-container">
        <div className="logout-box">
          <BsBoxArrowRight className="logout-icon" />
          <h2>Are you sure you want to log out? 👋</h2>
          <p>You will need to log in again to access your dashboard.</p>

          {/* Buttons */}
          <div className="logout-buttons">
            <button className="confirm-logout" onClick={handleConfirmLogout}>
              Confirm Logout
            </button>
            <button className="cancel-logout" onClick={() => navigate("/user/dashboard")}>
              Stay Logged In
            </button>
          </div>

          <p className="logout-help">
            Need help? <a href="/help">Visit our support page</a>.
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default Logout;
