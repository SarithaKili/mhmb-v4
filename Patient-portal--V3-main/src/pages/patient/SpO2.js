import React, { useState, useEffect, useContext } from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLungs } from "@fortawesome/free-solid-svg-icons";
import axios from "../../api/axios";
import { AuthContext } from "../../context/AuthContext";
import Layout from "../../components/Layout";
import "./SpO2.css";

const SpO2 = () => {
  const { user } = useContext(AuthContext);
  const [latestSpO2, setLatestSpO2] = useState(null);
  const [historyData, setHistoryData] = useState([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const demoMode = false; // Disable demo mode to fetch real data

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      setError("");

      // Validate user
      if (!demoMode && (!user || user.role?.toLowerCase() !== "patient")) {
        setError("Please log in as a patient to view SpO2 data.");
        setIsLoading(false);
        return;
      }

      const username = user?.username;
      const headers = user?.token ? { Authorization: `Bearer ${user.token}` } : {};

      try {
        // Fetch latest SpO2
        const latestResponse = await axios.get(
          `http://13.51.161.232:8000/user/${username}/spo2/latest`,
          { headers }
        );
        setLatestSpO2(latestResponse.data);

        // Fetch historical SpO2
        const historyResponse = await axios.get(
          `http://13.51.161.232:8000/user/${username}/spo2/history`,
          { headers }
        );

        // Format for chart
        const formattedData = historyResponse.data.map((entry) => ({
          timestamp: new Date(entry.timestamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          spo2: entry.spo2,
        }));
        setHistoryData(formattedData);
      } catch (err) {
        console.error("Error fetching SpO2 data:", err.response?.data || err.message);
        setError("Failed to fetch SpO2 data from the server.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [user]);

  return (
    <Layout title="SpO2 Monitor">
      <div className="spo2-page">
        <div className="spo2-container">
          <div className="spo2-header">
            <h2>Current SpO2</h2>
            {isLoading ? (
              <p>Loading...</p>
            ) : error ? (
              <p className="error-message">{error}</p>
            ) : latestSpO2 ? (
              <div className="current-spo2">
                <FontAwesomeIcon icon={faLungs} className="spo2-icon" />
                <span className="spo2-text">{latestSpO2.spo2} %</span>
              </div>
            ) : (
              <p>No data available.</p>
            )}
          </div>

          <div className="spo2-graph">
            <h3>SpO2 Trends</h3>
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
                    label={{
                      value: "SpO2 (%)",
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
                    dataKey="spo2"
                    stroke="#85AFEC"
                    activeDot={{ r: 8 }}
                    name="SpO2"
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <p>No historical data available.</p>
            )}
          </div>

          <div className="spo2-footer">
            <p>
              Data sourced from medical sensors. Last updated:{" "}
              {latestSpO2 ? new Date(latestSpO2.timestamp).toLocaleString() : "N/A"}
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default SpO2;
