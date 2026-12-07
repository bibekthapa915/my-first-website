
import React, { useState } from "react";
import {
  Cloud,
  Sun,
  Wind,
  Droplets,
  Search,
  MapPin,
  ThermometerSun,
} from "lucide-react";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = "b29524509cb8f2cbdbf761c0b924af04";

  const getWeather = async (e) => {
    e.preventDefault();

    if (!city.trim()) {
      setError("Please enter a city name.");
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        throw new Error("City not found or API key is invalid.");
      }

      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <nav className="navbar">
        <h2><Sun size={28} /> WeatherNow</h2>
        <span>Live Weather Forecast</span>
      </nav>

      <main className="container">
        <h1>Weather Forecast</h1>
        <p>Discover the weather conditions in your city.</p>

        <form onSubmit={getWeather} className="search-box">
          <MapPin />
          <input
            type="text"
            placeholder="Enter city name..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />

          <button type="submit">
            <Search size={18} /> Search
          </button>
        </form>

        {loading && <p>Loading weather...</p>}

        {error && <p className="error">{error}</p>}

        {weather && (
          <section className="weather-card">
            <h2>
              {weather.name}, {weather.sys.country}
            </h2>

            <div className="temperature">
              <Sun size={65} />
              <h1>{Math.round(weather.main.temp)}°C</h1>
            </div>

            <h3>{weather.weather[0].description}</h3>

            <div className="weather-details">
              <div>
                <ThermometerSun />
                <p>Feels Like</p>
                <strong>
                  {Math.round(weather.main.feels_like)}°C
                </strong>
              </div>

              <div>
                <Droplets />
                <p>Humidity</p>
                <strong>{weather.main.humidity}%</strong>
              </div>

              <div>
                <Wind />
                <p>Wind Speed</p>
                <strong>{weather.wind.speed} m/s</strong>
              </div>
            </div>
          </section>
        )}

        {!weather && !loading && !error && (
          <div className="welcome">
            <Cloud size={70} />
            <h2>Check Your Local Weather</h2>
            <p>
              Enter a city name to see current weather information.
            </p>
          </div>
        )}
      </main>

      <footer>
        <p>© 2026 WeatherNow | Weather Forecast Application</p>
      </footer>
    </div>
  );
}

export default App;
