import { tool, type ToolRuntime } from "langchain";
import * as z from "zod";

const getWeather = tool(
  async (input) => {
    const { city } = input;

    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
        city
      )}&count=1`
    );
    const geoData = await geoRes.json();

    if (!geoData.results?.length) {
      return `Sorry, I couldn't find the location "${city}".`;
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
    );
    const weatherData = await weatherRes.json();
    const weather = weatherData.current_weather;

    return `
Weather in ${name}, ${country}:
🌡 Temperature: ${weather.temperature}°C
💨 Wind Speed: ${weather.windspeed} km/h
🧭 Wind Direction: ${weather.winddirection}°
☁️ Weather Code: ${weather.weathercode}
    `.trim();
  },
  {
    name: "get_weather_for_location",
    description: "Get the current weather for a given city using a free weather API",
    schema: z.object({
      city: z.string().describe("The city to get the weather for"),
    }),
  }
);

type AgentRuntime = ToolRuntime<unknown, { user_id: string }>;

const getUserLocation = tool(
  (_, config: AgentRuntime) => {
    const { user_id } = config.context;
    return user_id === "1" ? "delhi" : "SF";
  },
  {
    name: "get_user_location",
    description: "Retrieve user information based on user ID",
  }
);

// ✅ single export point
export { getWeather, getUserLocation };
