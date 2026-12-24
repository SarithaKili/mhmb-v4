import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faLock,
  faEye,
  faEyeSlash,
  faMobile,
  faUserMd,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";
import { GoogleLogin } from "@react-oauth/google";
import axios from "axios";
import "./SignUp.css";

const API_BASE = "http://13.51.161.232:8000";

const SignUp = () => {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [deviceToken, setDeviceToken] = useState("");
  const [doctorUsername, setDoctorUsername] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const handleSignup = async () => {
    setIsLoading(true);
    setError("");

    if (!username || !email || !password || !confirmPassword || !deviceToken || !doctorUsername) {
      setError("All fields are required!");
      setIsLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      setIsLoading(false);
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      setIsLoading(false);
      return;
    }

    // Create form data for the request
    const formData = new URLSearchParams();
    formData.append("username", username.trim());
    formData.append("email", email.trim());
    formData.append("password", password);
    formData.append("role", "Patient"); // Add required role field
    formData.append("device_token", deviceToken.trim());
    formData.append("doctor_username", doctorUsername.trim());

    try {
      const response = await axios.post(
        `${API_BASE}/auth/signup`,
        formData,
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      );

      localStorage.setItem("authToken", response.data.access_token);
      localStorage.setItem("userType", "Patient");
      navigate("/user/dashboard");
    } catch (err) {
      console.error("Signup Error:", err);
      const detail = err.response?.data?.detail;
      if (Array.isArray(detail)) {
        const messages = detail.map((item) => item.msg).join(" | ");
        setError(messages);
      } else if (typeof detail === "string") {
        setError(detail);
      } else {
        setError("Signup failed.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignUp = async (credentialResponse) => {
    setIsLoading(true);
    setError("");

    if (!credentialResponse.credential) {
      setError("Google Sign-Up failed: No credential received.");
      setIsLoading(false);
      return;
    }

    try {
      // Create form data for the request
      const formData = new URLSearchParams();
      formData.append("token", credentialResponse.credential);
      formData.append("role", "Patient"); // Required field
      formData.append("device_token", deviceToken.trim()); // Optional, but required for Patient
      formData.append("doctor_username", doctorUsername.trim()); // Optional, but required for Patient

      // Step 1: Signup
      const signupRes = await axios.post(
        `${API_BASE}/auth/google-signup`,
        formData,
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      );

      // Step 2: Signin to get token
      const signinFormData = new URLSearchParams();
      signinFormData.append("token", credentialResponse.credential);
      const signinRes = await axios.post(
        `${API_BASE}/auth/google-signin`,
        signinFormData,
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      );

      localStorage.setItem("authToken", signinRes.data.access_token);
      localStorage.setItem("userType", "Patient");
      navigate("/user/dashboard");
    } catch (error) {
      console.error("Google signup error:", error);
      const detail = error.response?.data?.detail;
      if (Array.isArray(detail)) {
        const messages = detail.map((item) => item.msg).join(" | ");
        setError(messages);
      } else if (typeof detail === "string") {
        setError(detail);
      } else {
        setError("Google Sign-Up failed.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-box">
        <h2 className="signup-title">Patient Signup</h2>
        <p className="signup-subtitle">Create your account</p>

        {error && <p className="error-message">{error}</p>}

        <div className="input-container">
          <FontAwesomeIcon icon={faUser} className="input-icon" />
          <input
            type="text"
            placeholder="Username"
            className="input-field"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            disabled={isLoading}
          />
        </div>

        <div className="input-container">
          <FontAwesomeIcon icon={faEnvelope} className="input-icon" />
          <input
            type="email"
            placeholder="Email"
            className="input-field"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isLoading}
          />
        </div>

        <div className="input-container">
          <FontAwesomeIcon icon={faMobile} className="input-icon" />
          <input
            type="text"
            placeholder="Device Token"
            className="input-field"
            value={deviceToken}
            onChange={(e) => setDeviceToken(e.target.value)}
            disabled={isLoading}
          />
        </div>

        <div className="input-container">
          <FontAwesomeIcon icon={faUserMd} className="input-icon" />
          <input
            type="text"
            placeholder="Doctor Username"
            className="input-field"
            value={doctorUsername}
            onChange={(e) => setDoctorUsername(e.target.value)}
            disabled={isLoading}
          />
        </div>

        <div className="input-container">
          <FontAwesomeIcon icon={faLock} className="input-icon" />
          <input
            type={isPasswordVisible ? "text" : "password"}
            placeholder="Password"
            className="input-field"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={isLoading}
          />
          <FontAwesomeIcon
            icon={isPasswordVisible ? faEyeSlash : faEye}
            className="visibility-icon"
            onClick={() => setIsPasswordVisible(!isPasswordVisible)}
          />
        </div>

        <div className="input-container">
          <FontAwesomeIcon icon={faLock} className="input-icon" />
          <input
            type={isPasswordVisible ? "text" : "password"}
            placeholder="Confirm Password"
            className="input-field"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            disabled={isLoading}
          />
        </div>

        <button
          className="signup-button"
          onClick={handleSignup}
          disabled={isLoading}
        >
          {isLoading ? "Signing up..." : "Sign Up"}
        </button>

        <p className="or-text">OR</p>

        <div className="google-signup">
          <GoogleLogin
            onSuccess={handleGoogleSignUp}
            onError={(error) => {
              console.error("Google Sign-Up error:", error);
              setError("Google Sign-Up failed. Please try again.");
            }}
            theme="outline"
            size="large"
            text="signup_with"
            scope="email profile openid"
          />
        </div>

        <p className="login-link">
          Already have an account?{" "}
          <span onClick={() => navigate("/user/login")}>Login</span>
        </p>
      </div>
    </div>
  );
};

export default SignUp;