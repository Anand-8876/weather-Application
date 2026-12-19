import axios from 'axios';

// Server-side proxy for WeatherAPI so the API key never reaches the browser.
// Set WEATHER_API_KEY in .env.local (local) or in the hosting provider's env settings.
export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.WEATHER_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'WEATHER_API_KEY is not configured' });
  }

  const q = typeof req.query.q === 'string' ? req.query.q.trim().slice(0, 100) : '';
  if (!q) {
    return res.status(400).json({ error: 'Query parameter "q" is required' });
  }

  try {
    const { data } = await axios.get('https://api.weatherapi.com/v1/forecast.json', {
      params: { key: apiKey, q, days: 5, aqi: 'no', alerts: 'no' },
      timeout: 8000,
    });
    res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=300');
    return res.status(200).json(data);
  } catch (err) {
    const status = err.response?.status === 400 ? 404 : 502;
    return res.status(status).json({ error: status === 404 ? 'City not found' : 'Weather service error' });
  }
}
