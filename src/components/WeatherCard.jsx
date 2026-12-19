const WeatherCard = (({ weatherData }) => {
    const iconCode = weatherData?.weather?.[0]?.icon;
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    return (
        <div className="weather-card">
            <h2 className="city-name">{weatherData.name}</h2>
            <div className="weather-icon">
                <img
                    src={iconUrl}
                    alt={weatherData?.weather?.[0]?.description}
                />
            </div>
            <h1 className="temperature">{Math.round(weatherData.main.temp - 273.15)}°C</h1>
            <p className="weather-description">{weatherData.weather[0].description}</p>

            <div className="weather-details">
                <div className="detail-box">
                    <div className="detail-icon">💧</div>
                    <h3>{weatherData.main.humidity}%</h3>
                    <p>Humidity</p>
                </div>

                <div className="detail-box">
                    <div className="detail-icon">🌬️</div>
                    <h3>{weatherData.wind.speed} km/h</h3>
                    <p>Wind Speed</p>
                </div>

                <div className="detail-box">
                    <div className="detail-icon">🌡️</div>
                    <h3>{Math.round(weatherData.main.feels_like - 273.15)}°C</h3>
                    <p>Feels Like</p>
                </div>
            </div>
        </div>
    );
});

export default WeatherCard;