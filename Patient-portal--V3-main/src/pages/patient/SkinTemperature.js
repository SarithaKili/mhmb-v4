import React, { useState, useEffect, useContext } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faThermometerHalf } from "@fortawesome/free-solid-svg-icons";
import axios from "../../api/axios";
import { AuthContext } from "../../context/AuthContext";
import Layout from "../../components/Layout";
import { useNavigate } from "react-router-dom";
import "./SkinTemperature.css";

const SkinTemperature = () => {
  const { user, setUser } = useContext(AuthContext); // Include setUser to clear invalid user
  const navigate = useNavigate(); // For redirecting to login
  const [latestTemp, setLatestTemp] = useState(null);
  const [historyData, setHistoryData] = useState([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const fetchData = async () => {
    // Guard clause: Ensure user and token are available
    if (!user || !user.username || !user.token) {
      setError("User not authenticated. Please log in again.");
      setIsLoading(false);
      navigate("/login"); // Redirect to login if user is not set
      return;
    }

    setIsLoading(true);
    setError("");

    const username = user.username;
    const headers = { Authorization: `Bearer ${user.token}` };

    try {
      const latestResponse = await axios.get(
        `http://13.51.161.232:8000/user/${username}/body_temp/latest`,
        { headers }
      );
      setLatestTemp(latestResponse.data[0] || null);

      const historyResponse = await axios.get(
        `http://13.51.161.232:8000/user/${username}/body_temp/history`,
        { headers }
      );
      const formattedData = historyResponse.data.map((entry) => ({
        timestamp: new Date(entry.timestamp).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        body_temp: entry.body_temperature,
      }));
      setHistoryData(formattedData);
    } catch (err) {
      console.error("Fetch error:", err);
      if (err.response?.status === 401) {
        // Handle token expiration or invalidation
        setError("Session expired or invalid credentials. Please log in again.");
        setUser(null); // Clear user from context
        navigate("/login"); // Redirect to login
      } else if (err.response?.status === 404) {
        setError(`No device data found for ${username}. Ensure the device is linked and sending data.`);
      } else {
        setError(
          `Failed to fetch data: ${err.response?.data?.detail || err.message}.`
        );
      }
      setLatestTemp(null);
      setHistoryData([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData(); // Initial fetch

    // WebSocket setup (optional, retained from previous version)
    if (!user || !user.username) return;

    const ws = new WebSocket(`ws://15.206.89.167:8000/user/${user.username}/ws`);
    ws.onopen = () => {
      console.log("WebSocket connected");
    };
    ws.onmessage = (event) => {
      const message = JSON.parse(event.data);
      const newData = message.data;
      if (newData.body_temperature) {
        const formattedEntry = {
          timestamp: new Date(newData.timestamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          body_temp: newData.body_temperature,
        };
        setHistoryData((prev) => [...prev, formattedEntry]);
        setLatestTemp(newData);
      }
    };
    ws.onerror = (error) => {
      console.error("WebSocket error:", error);
    };
    ws.onclose = () => {
      console.log("WebSocket disconnected");
    };

    return () => {
      ws.close(); // Cleanup on unmount
    };
  }, [user, navigate, setUser]);

  return (
    <Layout title="Skin Temperature Monitor">
      <div className="skin-temperature-page">
        <div className="skin-temperature-container">
          <div className="skin-temperature-header">
            <h2>Current Skin Temperature</h2>
            {isLoading ? (
              <p>Loading...</p>
            ) : error ? (
              <p className="error-message">{error}</p>
            ) : latestTemp ? (
              <div className="current-skin-temperature">
                <FontAwesomeIcon icon={faThermometerHalf} className="temp-icon" />
                <span className="skin-temp-text">{latestTemp.body_temperature} °C</span>
              </div>
            ) : (
              <p>No data available.</p>
            )}
          </div>

          <div className="skin-temp-graph">
            <h3>Skin Temperature Trends</h3>
            {isLoading ? (
              <p>Loading graph...</p>
            ) : historyData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart
                  data={historyData}
                  margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                  <XAxis dataKey="timestamp" stroke="#304674" />
                  <YAxis
                    label={{
                      value: "Temperature (°C)",
                      angle: -90,
                      position: "insideLeft",
                      fill: "#304674",
                    }}
                    stroke="#304674"
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#B2CBDE",
                      border: "none",
                      color: "#304674",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="body_temp"
                    stroke="#85AFEC"
                    activeDot={{ r: 8 }}
                    name="Skin Temperature"
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <p>No historical data available.</p>
            )}
          </div>

          <div className="skin-temp-footer">
            <p>
              Data sourced from medical sensors. Last updated:{" "}
              {latestTemp ? new Date(latestTemp.timestamp).toLocaleString() : "N/A"}
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default SkinTemperature;