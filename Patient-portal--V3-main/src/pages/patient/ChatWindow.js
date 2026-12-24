import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { BsArrowLeft, BsEmojiSmile, BsPaperclip, BsMicFill, BsSend } from "react-icons/bs";
import { MdDarkMode, MdLightMode } from "react-icons/md";
import Layout from "../../components/Layout";
import "./ChatWindow.css";

const ChatWindow = () => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("darkMode") === "true");
  const [doctorStatus, setDoctorStatus] = useState("online");
  const chatEndRef = useRef(null);
  const socketRef = useRef(null);
  const navigate = useNavigate();

  const username = "saritha"; // Patient username
  const receiver = "dinushanth"; // Doctor username
  const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJzYXJpdGhhIiwicm9sZSI6IlBhdGllbnQiLCJleHAiOjE3NDY0Mjg0MTZ9.pJZ7hZLPOC1ut5Ef0RwgqIES00Yiph_4mk5eT-bqBIE";

  // Connect to WebSocket on component mount
  useEffect(() => {
    const wsUrl = `ws://13.51.161.232:8000/ws/message/${username}/${receiver}?token=${token}`;
    socketRef.current = new WebSocket(wsUrl);

    socketRef.current.onopen = () => {
      console.log("Connected to WebSocket");
    };

    socketRef.current.onmessage = (event) => {
      const message = JSON.parse(event.data);
      setMessages((prev) => [
        ...prev,
        { sender: message.sender, text: message.text, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) },
      ]);
    };

    socketRef.current.onclose = () => {
      console.log("WebSocket connection closed");
    };

    return () => {
      socketRef.current.close();
    };
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
  if (newMessage.trim()) {
    // Check if websocket is open before sending
    if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
      const msgObj = { text: newMessage, sender: username, receiver };
      socketRef.current.send(JSON.stringify(msgObj));

      setMessages((prev) => [
        ...prev,
        { sender: "patient", text: newMessage, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) },
      ]);
      setNewMessage("");
    } else {
      console.warn("WebSocket is not open. Message not sent.");
      // Optionally, alert user or queue message for later sending
    }
  }
};


  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem("darkMode", newMode);
  };

  return (
    <Layout title="Chat with Doctor">
      <div className={`chat-container ${darkMode ? "dark-mode" : ""}`}>
        <header className="chat-header">
          <div className="header-left">
            <BsArrowLeft className="back-icon" onClick={() => navigate("/dashboard")} />
          </div>
          <div className="doctor-profile">
            <img src="/assets/doctor-avatar.png" alt="Doctor" className="doctor-avatar" />
            <div className="doctor-info">
              <h3>Dr. Emma Wilson</h3>
              <span className={`status ${doctorStatus}`}>
                {doctorStatus === "online" ? "Online" : "Offline"}
              </span>
            </div>
          </div>
          <div className="header-right">
            <button className="dark-mode-toggle" onClick={toggleDarkMode}>
              {darkMode ? <MdLightMode className="dark-mode-icon" /> : <MdDarkMode className="dark-mode-icon" />}
            </button>
          </div>
        </header>

        <div className="chat-box">
          {messages.map((msg, index) => (
            <div key={index} className={`message ${msg.sender}`}>
              <p>{msg.text}</p>
              <span className="message-time">{msg.time}</span>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        <div className="chat-input">
          <BsEmojiSmile className="icon emoji-icon" title="Add Emoji" />
          <BsPaperclip className="icon attach-icon" title="Attach File" />
          <input
            type="text"
            placeholder="Type a message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && sendMessage()}
          />
          <BsMicFill className="icon mic-icon" title="Voice Message" />
          <button className="send-button" onClick={sendMessage}>
            <BsSend />
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default ChatWindow;
