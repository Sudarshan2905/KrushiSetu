const axios = require('axios');

const getWeather = async (city) => {
  try {
    const API_KEY = process.env.OPENWEATHER_API_KEY;

    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );

    const data = response.data;

    return {
      temperature: Math.round(data.main.temp),
      feelsLike: Math.round(data.main.feels_like),
      humidity: data.main.humidity,
      pressure: data.main.pressure,
      wind: data.wind.speed,
      condition: data.weather[0].main,
      description: data.weather[0].description,
      icon: data.weather[0].icon || "01d",
      city: data.name
    };

  } catch (error) {
    console.error("Weather API Error:", error.message);
    return null;
  }
};

module.exports = { getWeather };