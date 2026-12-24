import React from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import Footer from "./Footer";
import "./Layout.css";

const Layout = ({ title, children }) => {
  return (
    <div className="layout-container">
      <Sidebar /> {/* Sidebar for Navigation */}
      
      <div className="main-content">
        <Header title={title} /> {/* Common Header */}
        
        <div className="content-wrapper">
          {children} {/* Page-Specific Content */}
        </div>

        <Footer /> {/* Common Footer */}
      </div>
    </div>
  );
};

export default Layout;