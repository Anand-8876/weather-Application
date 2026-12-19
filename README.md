# Weather App

A Next.js weather dashboard: search any city to see current conditions, a 5-day forecast, and a temperature trend chart.

## Features

- Current weather: temperature, condition, humidity and wind
- 5-day forecast cards
- Temperature trend line chart (Recharts)
- Animated UI (Framer Motion) with Mantine components
- **API key kept server-side:** the browser calls `/api/weather`, a Next.js API route that adds the WeatherAPI key and caches responses for 10 minutes

## Run locally

1. Get a free API key from [weatherapi.com](https://www.weatherapi.com/).
2. Create `.env.local`:
   ```
   WEATHER_API_KEY=your_key_here
   ```
3. Run:
   ```bash
   npm install
   npm run dev   # http://localhost:3000
   ```

## Stack

Next.js, React, Mantine, Framer Motion, Recharts, Axios, WeatherAPI

## Structure

```
src/
  pages/
    index.js        UI and data fetching
    api/weather.js  server-side proxy to WeatherAPI
  components/
    SearchBar.js  WeatherCard.js  ForecastCard.js  WeatherChart.js
```
