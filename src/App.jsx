import { useState } from 'react';
import SearchWeather from './components/SearchWeather';
import WeatherCard from './components/WeatherCard';
import './App.css'

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [loader, setLoader] = useState(false);
  const [error, setError] = useState(null);

  return (
    <div className="weather-container">
      <h1>Weather App</h1>
      <SearchWeather setWeatherData={setWeatherData} setLoader={setLoader} setError={setError} />
      {loader && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {weatherData ? <WeatherCard weatherData={weatherData} /> :
        (<div className="weather-card empty-weather">
          <div className="empty-icon">🌍</div>
          <h2>How's the weather today?</h2>
          <p>Search for a city to explore its weather.</p>
        </div>)}
    </div>
  )
}

export default App
