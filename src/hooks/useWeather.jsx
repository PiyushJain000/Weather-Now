import { useEffect, useState } from "react";

export default function useWeather(city) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!city) return;

    const controller = new AbortController();
    const fetchWeather = async () => {
      try {
        setLoading(true);
        setError(null);

        // Step 1: Geocoding API (get lat/lon)
        const geoRes = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`,
          { signal: controller.signal }
        );
        const geo = await geoRes.json();
        if (!geo.results || geo.results.length === 0) {
          throw new Error("City not found");
        }

        const { latitude, longitude, name, country } = geo.results[0];

        // Step 2: Weather API
        const weatherRes = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`,
          { signal: controller.signal }
        );
        const weather = await weatherRes.json();

        const current = weather.current_weather;

        setData({
          city: `${name}, ${country}`,
          temp: current.temperature,
          feelsLike: current.temperature, // Open-Meteo doesn't give feels-like directly
          humidity: weather.hourly?.relativehumidity_2m?.[0] || "N/A",
          wind: current.windspeed,
          time: new Date(current.time).toLocaleString(),
          unit: "C",
        });
      } catch (err) {
        if (err.name !== "AbortError") setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
    return () => controller.abort();
  }, [city]);

  return { data, loading, error };
}
