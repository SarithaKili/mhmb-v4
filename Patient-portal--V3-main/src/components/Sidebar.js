import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = () => {
  const [menuOpen, setMenuOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      if (window.innerWidth <= 768) {
        setMenuOpen(false); // Sidebar closed on small screen
      } else {
        setMenuOpen(true); // Sidebar open on desktop
      }
    };

    handleResize(); // Check on load
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      {isMobile && (
        <div className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          <img src="/assets/menu.png" alt="Toggle Sidebar" />
        </div>
      )}

      <aside className={`sidebar ${menuOpen ? "open" : "closed"}`}>
        {!isMobile && (
          <div className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
            <img src="/assets/menu.png" alt="Toggle Sidebar" />
          </div>
        )}
        {menuOpen && (
          <div className="profile-section">
            <div className="profile-pic"></div>
            <h3>Joe Simon</h3>
            <p>joesimon@gmail.com</p>
          </div>
        )}
        <nav>
          <ul>
            <li onClick={() => navigate("/user/dashboard")}>
              <img src="/assets/home.png" alt="Dashboard" />
              <span>Dashboard</span>
            </li>
            <li onClick={() => navigate("/user/notifications")}>
              <img src="/assets/notification.png" alt="Notifications" />
              <span>Notifications</span>
            </li>
            <li onClick={() => navigate("/user/chatwindow")}>
              <img src="/assets/chat.png" alt="Chat" />
              <span>Chat Window</span>
            </li>
            <li onClick={() => navigate("/clinical-records")}>
              <img src="/assets/notes.png" alt="Records" />
              <span>Clinical Records</span>
            </li>
            <li onClick={() => navigate("/my-doctors")}>
              <img src="/assets/doctor.png" alt="Doctors" />
              <span>My Doctors</span>
            </li>
            <li onClick={() => navigate("/user/weather")}>
              <img src="/assets/weather.png" alt="Weather" />
              <span>Weather</span>
            </li>
            <li onClick={() => navigate("/user/settings")}>
              <img src="/assets/settings.png" alt="Settings" />
              <span>Settings</span>
            </li>
            <li onClick={() => navigate("/user/logout")}>
              <img src="/assets/logout.png" alt="Logout" />
              <span>Logout</span>
            </li>
          </ul>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
