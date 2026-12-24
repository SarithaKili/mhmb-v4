import React, { useState, useEffect, useContext } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeartbeat } from "@fortawesome/free-solid-svg-icons";
import axios from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import Layout from "./Layout";
import "./HeartRate.css";

const HeartRate = () => {
  const { user } = useContext(AuthContext);
  const [latestHeartRate, setLatestHeartRate] = useState(null);
  const [historyData, setHistoryData] = useState([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  // Demo mode flag (align with PrivateRoute.js)
  const demoMode = true;

  // Mock data for demo if API fails
  const mockLatest = { heartrate: 72, timestamp: new Date().toISOString() };
  const mockHistory = Array.from({ length: 10 }, (_, i) => ({
    timestamp: new Date(Date.now() - i * 3600000).toISOString(),
    heartrate: 70 + Math.floor(Math.random() * 20),
  }));

  useEffect(() => {
    const fetchHeartRateData = async () => {
      setIsLoading(true);
      setError("");

      // Determine username and headers
      const username = demoMode || !user ? "testuserA" : user.username;
      const headers = user?.token && !demoMode ? { Authorization: `Bearer ${user.token}` } : {};

      if (!demoMode && (!user || user.role?.toLowerCase() !== "patient")) {
        setError("Please log in as a patient to view heart rate data.");
        setIsLoading(false);
        return;
      }

      try {
        // Fetch latest heart rate
        const latestResponse = await axios.get(
          `http://13.51.161.232:8000/user/${username}/heartrate/latest`,
          { headers }
        );
        setLatestHeartRate(latestResponse.data);

        // Fetch historical heart rate
        const historyResponse = await axios.get(
          `http://13.51.161.232:8000/user/${username}/heartrate/history`,
          { headers }
        );

        // Format data for Recharts
        const formattedData = historyResponse.data.map((entry) => ({
          timestamp: new Date(entry.timestamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          heartrate: entry.heartrate,
        }));
        setHistoryData(formattedData);
      } catch (err) {
        console.error("Error fetching heart rate data:", err.response?.data || err.message);
        setError("Failed to load heart rate data. Using mock data for demo.");
        // Use mock data in demo mode or on error
        setLatestHeartRate(mockLatest);
        setHistoryData(
          mockHistory.map((entry) => ({
            timestamp: new Date(entry.timestamp).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            }),
            heartrate: entry.heartrate,
          }))
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchHeartRateData();
  }, [user]);

  return (
    <Layout title="Heart Rate Monitor">
      <div className="heart-rate-page">
        <div className="heart-rate-container">
          <div className="heart-rate-header">
            <h2>Current Heart Rate</h2>
            {isLoading ? (
              <p>Loading...</p>
            ) : error ? (
              <p className="error-message">{error}</p>
            ) : latestHeartRate ? (
              <div className="current-heart-rate">
                <FontAwesomeIcon icon={faHeartbeat} className="heart-icon" />
                <span className="heart-rate-text">{latestHeartRate.heartrate} BPM</span>
              </div>
            ) : (
              <p>No data available.</p>
            )}
          </div>

          <div className="heart-rate-graph">
            <h3>Heart Rate Trends</h3>
            {isLoading ? (
              <p>Loading graph...</p>
            ) : error ? (
              <p className="error-message">{error}</p>
            ) : historyData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={historyData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                  <XAxis dataKey="timestamp" stroke="#304674" />
                  <YAxis
                    label={{ value: "Heart Rate (BPM)", angle: -90, position: "insideLeft", fill: "#304674" }}
                    stroke="#304674"
                  />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#B2CBDE", border: "none", color: "#304674" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="heartrate"
                    stroke="#85AFEC"
                    activeDot={{ r: 8 }}
                    name="Heart Rate"
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <p>No historical data available.</p>
            )}
          </div>

          <div className="heart-rate-footer">
            <p>
              Data sourced from medical sensors. Last updated:{" "}
              {latestHeartRate
                ? new Date(latestHeartRate.timestamp).toLocaleString()
                : "N/A"}
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default HeartRate;