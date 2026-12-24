import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faLock,
  faEye,
  faEyeSlash,
} from "@fortawesome/free-solid-svg-icons";
import { GoogleLogin } from "@react-oauth/google";
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setIsLoading(true);
    setError("");

    if (!username || !password) {
      setError("Please enter both username and password.");
      setIsLoading(false);
      return;
    }

    try {
      const formData = new URLSearchParams();
      formData.append("username", username);
      formData.append("password", password);

      const response = await fetch("http://13.51.161.232:8000/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formData.toString(),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.detail || "Login failed");
      }

      localStorage.setItem("authToken", data.access_token);
      localStorage.setItem("userType", "Patient");
      navigate("/user/dashboard");
    } catch (err) {
      console.error("Login error:", err);
      setError(err.message || "Login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async (credentialResponse) => {
    setIsLoading(true);
    setError("");

    if (!credentialResponse.credential) {
      setError("Google login failed.");
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch("http://13.51.161.232:8000/auth/google-signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ token: credentialResponse.credential }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.detail || "Google login failed");
      }

      localStorage.setItem("authToken", data.access_token);
      localStorage.setItem("userType", "Patient");
      navigate("/user/dashboard");
    } catch (err) {
      setError("Google login failed.");
      console.error("Google login error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2 className="login-title">Patient Login</h2>
        <p className="login-subtitle">Access your account</p>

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

        <button className="login-button" onClick={handleLogin} disabled={isLoading}>
          {isLoading ? "Logging in..." : "Login"}
        </button>

        <p className="or-text">OR</p>

        <div className="google-login">
          <GoogleLogin
            onSuccess={handleGoogleLogin}
            onError={(error) => {
              console.error("Google Login Error:", error);
              setError("Google login failed. Please try again.");
            }}
            theme="outline"
            size="large"
            text="signin_with"
            scope="email profile openid"
          />
        </div>

        <p className="signup-link">
          Don't have an account?{" "}
          <span onClick={() => navigate("/user/signup")}>Sign up</span>
        </p>
      </div>
    </div>
  );
};

export default Login;
