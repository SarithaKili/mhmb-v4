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
import { faTachometerAlt } from "@fortawesome/free-solid-svg-icons";
import axios from "../../api/axios";
import { AuthContext } from "../../context/AuthContext";
import Layout from "../../components/Layout";
import "./BloodPressure.css";

const BloodPressure = () => {
  const { user } = useContext(AuthContext);
  const [latestSystolic, setLatestSystolic] = useState(null);
  const [latestDiastolic, setLatestDiastolic] = useState(null);
  const [historyData, setHistoryData] = useState([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      setError("");

      if (!user || user.role?.toLowerCase() !== "patient") {
        setError("Please log in as a patient to view blood pressure data.");
        setIsLoading(false);
        return;
      }

      const username = user.username;
      const headers = user.token ? { Authorization: `Bearer ${user.token}` } : {};

      try {
        // Fetch latest data
        const [systolicLatest, diastolicLatest] = await Promise.all([
          axios.get(`http://13.51.161.232:8000/user/${username}/bp_systolic/latest`, { headers }),
          axios.get(`http://13.51.161.232:8000/user/${username}/bp_diastolic/latest`, { headers }),
        ]);

        setLatestSystolic(systolicLatest.data);
        setLatestDiastolic(diastolicLatest.data);

        // Fetch historical data
        const [systolicHistory, diastolicHistory] = await Promise.all([
          axios.get(`http://13.51.161.232:8000/user/${username}/bp_systolic/history`, { headers }),
          axios.get(`http://13.51.161.232:8000/user/${username}/bp_diastolic/history`, { headers }),
        ]);

        // Format data for the chart
        const combinedHistory = systolicHistory.data.map((systolicEntry, index) => ({
          timestamp: new Date(systolicEntry.timestamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          bp_systolic: systolicEntry.bp_systolic,
          bp_diastolic: diastolicHistory.data[index]?.bp_diastolic || 0,
        }));

        setHistoryData(combinedHistory);
      } catch (err) {
        console.error("Error fetching blood pressure data:", err);
        setError("Failed to fetch blood pressure data.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [user]);

  return (
    <Layout title="Blood Pressure Monitor">
      <div className="blood-pressure-page">
        <div className="blood-pressure-container">
          <div className="blood-pressure-header">
            <h2>Current Blood Pressure</h2>
            {isLoading ? (
              <p>Loading...</p>
            ) : error ? (
              <p className="error-message">{error}</p>
            ) : latestSystolic && latestDiastolic ? (
              <div className="current-blood-pressure">
                <FontAwesomeIcon icon={faTachometerAlt} className="bp-icon" />
                <span className="bp-text">
                  {latestSystolic.bp_systolic}/{latestDiastolic.bp_diastolic} mmHg
                </span>
              </div>
            ) : (
              <p>No data available.</p>
            )}
          </div>

          <div className="bp-graph">
            <h3>Blood Pressure Trends</h3>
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
                      value: "Blood Pressure (mmHg)",
                      angle: -90,
                      position: "insideLeft",
                      fill: "#304674",
                    }}
                    stroke="#304674"
                  />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#B2CBDE", border: "none", color: "#304674" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="bp_systolic"
                    stroke="#85AFEC"
                    activeDot={{ r: 8 }}
                    name="Systolic"
                  />
                  <Line
                    type="monotone"
                    dataKey="bp_diastolic"
                    stroke="#EC8585"
                    activeDot={{ r: 8 }}
                    name="Diastolic"
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <p>No historical data available.</p>
            )}
          </div>

          <div className="bp-footer">
            <p>
              Data sourced from medical sensors. Last updated:{" "}
              {latestSystolic ? new Date(latestSystolic.timestamp).toLocaleString() : "N/A"}
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default BloodPressure;
