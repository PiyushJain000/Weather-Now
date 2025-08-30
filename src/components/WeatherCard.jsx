export default function WeatherCard({ weather }) {
  return (
    <div className="card text-center fade-in w-80">
  <h2 className="text-xl font-semibold">{weather.city}</h2>
  <p className="text-gray-500">{weather.time}</p>
  <div className="text-5xl font-bold my-4">
    {weather.temp}°{weather.unit}
  </div>
  <p>Feels like: {weather.feelsLike}°{weather.unit}</p>
  <p>Humidity: {weather.humidity}%</p>
  <p>Wind: {weather.wind} km/h</p>
</div>


  );
}
