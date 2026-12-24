import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BsBellFill } from "react-icons/bs";
import { IoMdClose } from "react-icons/io";
import Layout from "../../components/Layout";
import "./Notifications.css";

const Notifications = () => {
  const navigate = useNavigate();

  // Sample notifications
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "Urgent",
      title: "High Blood Pressure Alert!",
      message: "Your blood pressure is above normal. Please consult your doctor.",
      timestamp: "Today, 10:30 AM",
      doctor: "Dr. Smith",
      unread: true,
    },
    {
      id: 2,
      type: "Prescription",
      title: "New Prescription Available",
      message: "Your doctor has prescribed Metformin 500mg daily.",
      timestamp: "Yesterday, 3:45 PM",
      doctor: "Dr. Lee",
      unread: false,
    },
  ]);

  const [selectedNotification, setSelectedNotification] = useState(null);

  // Open modal and mark as read
  const openModal = (notification) => {
    setSelectedNotification(notification);
    setNotifications(
      notifications.map((notif) =>
        notif.id === notification.id ? { ...notif, unread: false } : notif
      )
    );
  };

  // Close modal
  const closeModal = () => {
    setSelectedNotification(null);
  };

  return (
    <Layout title="Notifications">
      <div className="notifications-page">
        {/* Notification List */}
        <div className="notifications-list">
          {notifications.length === 0 ? (
            <p className="no-notifications">No notifications at this time.</p>
          ) : (
            notifications.map((notif) => (
              <div
                key={notif.id}
                className={`notification-item ${notif.unread ? "unread" : ""} ${
                  notif.type.toLowerCase()
                }`}
                onClick={() => openModal(notif)}
              >
                <div className="notif-icon">
                  <BsBellFill />
                </div>
                <div className="notif-content">
                  <h3>{notif.title}</h3>
                  <p>{notif.message}</p>
                  <span className="notif-footer">
                    {notif.doctor} • {notif.timestamp}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Floating Action Button (FAB) */}
        <div className="fab" onClick={() => alert("Viewing all notifications!")}>
          <BsBellFill className="fab-icon" />
        </div>

        {/* Modal */}
        {selectedNotification && (
          <div className="modal-backdrop" onClick={closeModal}>
            <div
              className={`modal-content ${selectedNotification.type.toLowerCase()}`}
              onClick={(e) => e.stopPropagation()}
            >
              <IoMdClose className="close-icon" onClick={closeModal} />
              <h2>{selectedNotification.title}</h2>
              <p>{selectedNotification.message}</p>
              <span className="modal-footer">
                {selectedNotification.doctor} • {selectedNotification.timestamp}
              </span>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Notifications;