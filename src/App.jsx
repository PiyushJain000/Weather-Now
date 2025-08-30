import { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import Loader from "./components/Loader";
import useWeather from "./hooks/useWeather";
import "bootstrap/dist/css/bootstrap.min.css";

export default function App() {
  const [city, setCity] = useState("Pune");
  const { data, loading, error } = useWeather(city);

  return (
    <div className="min-vh-100 d-flex flex-column align-items-center justify-content-start p-4 bg-light">
      {/* Title */}
      <h1 className="display-4 fw-bold text-primary mb-4 text-center shadow-sm">
        🌤 Weather Now
      </h1>

      {/* Search */}
      <div className="w-100" style={{ maxWidth: "500px" }}>
        <SearchBar onSearch={setCity} />
      </div>

      {/* Loader */}
      {loading && (
        <div className="d-flex justify-content-center align-items-center mt-4">
          <Loader />
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="alert alert-danger mt-4 text-center w-100" style={{ maxWidth: "500px" }}>
          ❌ {error.message}
        </div>
      )}

      {/* Weather Data */}
      {data && (
        <div className="card shadow mt-4 w-100" style={{ maxWidth: "600px" }}>
          <div className="card-body text-center">
            <WeatherCard weather={data} />
          </div>
        </div>
      )}
    </div>
  );
}
