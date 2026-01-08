// src/actions/weatherActions.jsx

export const FETCH_WEATHER_REQUEST = "FETCH_WEATHER_REQUEST";
export const FETCH_WEATHER_SUCCESS = "FETCH_WEATHER_SUCCESS";
export const FETCH_WEATHER_FAILURE = "FETCH_WEATHER_FAILURE";

export const fetchWeatherRequest = () => ({ type: FETCH_WEATHER_REQUEST });
export const fetchWeatherSuccess = (payload) => ({ type: FETCH_WEATHER_SUCCESS, payload });
export const fetchWeatherFailure = (error) => ({ type: FETCH_WEATHER_FAILURE, payload: error });

export const fetchWeatherByCity = (city) => {
  return async (dispatch) => {
    const q = (city || "").trim();
    if (!q) {
      dispatch(fetchWeatherFailure("Please enter a city name."));
      return;
    }

    dispatch(fetchWeatherRequest());

    try {
      // 1) Geocode city -> latitude/longitude
      const geoUrl =
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=1&language=en&format=json`;
      const geoRes = await fetch(geoUrl);
      if (!geoRes.ok) throw new Error(`Geocoding failed: ${geoRes.status} ${geoRes.statusText}`);

      const geoData = await geoRes.json();
      const place = geoData?.results?.[0];
      if (!place) throw new Error("City not found. Try a different name.");

      const { latitude, longitude, name, country } = place;

      // 2) Fetch forecast using lat/lon (current + a few hourly values)
      const weatherUrl =
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}` +
        `&current=temperature_2m,relative_humidity_2m,wind_speed_10m` +
        `&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m` +
        `&timezone=auto`;

      const wRes = await fetch(weatherUrl);
      if (!wRes.ok) throw new Error(`Weather request failed: ${wRes.status} ${wRes.statusText}`);

      const wData = await wRes.json();
      const current = wData?.current;
      if (!current) throw new Error("Weather data unavailable for this location.");

      dispatch(
        fetchWeatherSuccess({
          location: `${name}${country ? `, ${country}` : ""}`,
          latitude,
          longitude,
          current: {
            time: current.time,
            temperature_2m: current.temperature_2m,
            relative_humidity_2m: current.relative_humidity_2m,
            wind_speed_10m: current.wind_speed_10m,
          },
          // optional: keep hourly for preview
          hourly: wData?.hourly || null,
        })
      );
    } catch (err) {
      dispatch(fetchWeatherFailure(err?.message || "Something went wrong."));
    }
  };
};
