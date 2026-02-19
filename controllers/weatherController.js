const axios = require("axios");

exports.getWeather = async (req, res) => {
  try {

    if (!req.session.user) {
      return res.redirect("/login");
    }

    const city = req.query.city || req.session.user.city;

    if (!city) {
      return res.render("weather/weather", {
        weather: null,
        error: "City not provided."
      });
    }

    const apiKey = process.env.OPENWEATHER_API_KEY;

    const weatherRes = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
    );

    const data = weatherRes.data;

    const weather = {
      city: data.name,
      temperature: Math.round(data.main.temp),
      feelsLike: Math.round(data.main.feels_like),
      humidity: data.main.humidity,
      pressure: data.main.pressure,
      wind: data.wind.speed,
      description: data.weather[0].description,
      condition: data.weather[0].main
    };

    res.render("weather/weather", { weather, error: null });

  } catch (error) {

    console.error("Weather API Error:", error.message);

    res.render("weather/weather", {
      weather: null,
      error: "City not found. Please check spelling and try again."
    });
  }
};