require("dotenv").config();
const axios = require("axios");

const API_KEY = process.env.OPENWEATHER_API_KEY;
const CITY = "Jakarta";

async function getWeatherForecast() {
  try {
    const response = await axios.get(
      "https://api.openweathermap.org/data/2.5/forecast",
      {
        params: {
          q: CITY,
          appid: API_KEY,
          units: "metric",
        },
      },
    );

    const forecasts = response.data.list;

    const dailyForecast = {};

    forecasts.forEach((item) => {
      const date = item.dt_txt.split(" ")[0];

      if (!dailyForecast[date]) {
        dailyForecast[date] = item.main.temp;
      }
    });

    console.log("Weather Forecast:");

    Object.entries(dailyForecast)
      .slice(0, 5)
      .forEach(([date, temp]) => {
        const formattedDate = new Date(date).toLocaleDateString("en-US", {
          weekday: "short",
          day: "2-digit",
          month: "short",
          year: "numeric",
        });

        console.log(`${formattedDate}: ${temp.toFixed(2)}°C`);
      });
  } catch (error) {
    console.error(
      "Failed to fetch weather data:",
      error.response?.data || error.message,
    );
  }
}

getWeatherForecast();
