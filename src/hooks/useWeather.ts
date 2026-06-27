import { useEffect, useState } from "react";

const API_KEY = import.meta.env.VITE_OWM_API_KEY;

export interface WeatherData {
  city: string;
  country: string;
  temp: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  description: string;
  icon: string;
}

export interface WeatherError {
  message: string;
  description: string;
}

interface State {
  data: WeatherData | null;
  loading: boolean;
  error: WeatherError | null;
}

export function useWeather(city: string) {
  const [state, setState] = useState<State>({
    data: null,
    loading: false,
    error: null,
  });

  useEffect(() => {
    if (!city) return;

    setState({ data: null, loading: true, error: null });

    const controller = new AbortController();

    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`,
      { signal: controller.signal },
    )
      .then((res) => {
        console.log("res:", res);
        if (res.status === 404)
          throw {
            message: "City not found",
            description: `"${city}" didn't match any known location. Check the spelling or try a nearby city.`,
          };
        if (res.status === 401)
          throw {
            message: "Invalid API key",
            description:
              "The OpenWeatherMap API key is missing or incorrect. Check your .env file.",
          };
        if (!res.ok)
          throw {
            message: "Request failed",
            description: `Server responded with status ${res.status}. Try again later.`,
          };
        return res.json();
      })
      .then((json) => {
        setState({
          loading: false,
          error: null,
          data: {
            city: json.name,
            country: json.sys.country,
            temp: Math.round(json.main.temp),
            feelsLike: Math.round(json.main.feels_like),
            humidity: json.main.humidity,
            windSpeed: json.wind.speed,
            description: json.weather[0].description,
            icon: json.weather[0].icon,
          },
        });
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        setState({
          data: null,
          loading: false,
          error: err.message
            ? {
                message: "Network error",
                description:
                  "Could not reach the weather service. Check your internet connection.",
              }
            : err,
        });
      });

    return () => controller.abort();
  }, [city]);

  return state;
}
