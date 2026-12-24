import React, { useState, useEffect } from "react";
import Layout from "../../components/Layout";
import "./Weather.css";

const Weather = () => {
  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState("Kilinochchi");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const API_KEY = "f61f3cae880949f083435331252703"; //  API key from WeatherAPI.com

  useEffect(() => {
    fetchWeather(city);
  }, []);

  const fetchWeather = async (cityName) => {
    try {
      const response = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${cityName}`
      );
      const data = await response.json();
      setWeather(data);
    } catch (error) {
      console.error("Error fetching weather data:", error);
    }
  };

  return (
    <Layout>
      <div className="weather-container">
        {/* Header Section */}
        <header className="weather-header">
          <h1 className="weather-title">Weather</h1>

          {/* Search Container */}
          <div className="search-container">
            {searchOpen && (
              <input
                type="text"
                className="search-input"
                placeholder="Search city..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            )}
          
          </div>
        </header>

        {/* Search Box */}
        <div className="search-box">
          <input
            type="text"
            placeholder="Enter city name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button onClick={() => fetchWeather(city)}>Search</button>
        </div>

        {/* Weather Information */}
        {weather ? (
          <div className="weather-info">
            <h2>{weather.location.name}, {weather.location.country}</h2>
            <p>Temperature: {weather.current.temp_c}°C</p>
            <p>Condition: {weather.current.condition.text}</p>
            <p>Humidity: {weather.current.humidity}%</p>
            <p>Wind Speed: {weather.current.wind_kph} kph</p>
            <img src={weather.current.condition.icon} alt="Weather Icon" />
          </div>
        ) : (
          <p>Loading weather data...</p>
        )}
      </div>
    </Layout>
  );
};

export default Weather;
