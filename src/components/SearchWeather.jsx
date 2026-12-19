import { useState } from 'react';
import axios from 'axios';

const SearchWeather = (({ setWeatherData, setLoader, setError }) => {
    const [city, setCity] = useState('');

    const handleInputChange = (event) => {
        setCity(event.target.value);
    }

    const getWeatherDetails = (event) => {
        event.preventDefault();
        setLoader(true);
        setError(null);
        setWeatherData(null);
        const apiKey = 'e5c9a80a7c9e9aea6695847bfeb6497f';
        const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;
        const weatherData = axios.get(apiUrl);
        weatherData.then((response) => {
            setWeatherData(response.data);
        })
        .catch((error) => {
            console.error('Error fetching weather data:', error);
            setError('Failed to fetch weather data. Please try again.');
        }).finally(() => {
            setLoader(false);
        });
    };

    return (
        <form className="search-box" onSubmit={getWeatherDetails}>
            <input
                type="text"
                placeholder="Enter city name..."
                aria-label="City name"
                required
                value={city}
                onChange={handleInputChange}
            />
            <button type="submit">Search</button>
        </form>
    );
});

export default SearchWeather;