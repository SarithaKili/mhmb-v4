import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import UserTypeSelection from "./components/UserTypeSelection";
import PatientLogin from "./pages/patient/Login";
import PatientSignup from "./pages/patient/SignUp";
import Dashboard from "./components/dashboard";
import HeartRate from "./components/HeartRate";
import SpO2 from "../src/pages/patient/SpO2";
import BloodPressure from "../src/pages/patient/BloodPressure";
import SkinTemperature from "../src/pages/patient/SkinTemperature";
import Mobility from "../src/pages/patient/Mobility";
import ECG from "../src/pages/patient/ECG";
import Layout from "./components/Layout";
import PrivateRoute from "./components/ProtectedRoute";
import Weather from "../src/pages/patient/Weather";
import Settings from "../src/pages/patient/Settings";
import Notifications from "../src/pages/patient/Notifications";
import ChatWindow from "../src/pages/patient/ChatWindow";

const App = () => {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<PatientLogin />} />
          <Route path="/user/login" element={<PatientLogin />} />
          <Route path="/user/signup" element={<PatientSignup />} />
          <Route
            path="/user"
            element={
              <PrivateRoute>
                <Layout title="Dashboard" />
              </PrivateRoute>
            }
          >
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="heart-rate" element={<HeartRate />} />
            <Route path="spo2" element={<SpO2 />} />
            <Route path="blood-pressure" element={<BloodPressure />} />
            <Route path="skin-temp" element={<SkinTemperature />} />
            <Route path="mobility" element={<Mobility />} />
            <Route path="ecg" element={<ECG />} />
            <Route path="weather" element={<Weather />} />
            <Route path="settings" element={<Settings />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="chatwindow" element={<ChatWindow />} />
          </Route>
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
};

export default App;
