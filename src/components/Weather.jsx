// src/components/Weather.jsx

import React, { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchWeatherByCity } from "../actions/weatherActions";

export default function Weather() {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector((s) => s.weatherState);

  const [city, setCity] = useState("");

  const previewHours = useMemo(() => {
    // Show next 6 hourly points (optional)
    if (!data?.hourly?.time || !data?.hourly?.temperature_2m) return [];
    const times = data.hourly.time.slice(0, 6);
    const temps = data.hourly.temperature_2m.slice(0, 6);
    return times.map((t, i) => ({ time: t, temp: temps[i] }));
  }, [data]);

  const onSearch = (e) => {
    e.preventDefault();
    dispatch(fetchWeatherByCity(city));
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Weather App (Redux Thunk)</h2>

      <form onSubmit={onSearch} style={styles.form}>
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city (e.g., Kuala Lumpur)"
          style={styles.input}
        />
        <button type="submit" style={styles.button} disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {loading && <p style={styles.info}>Loading weather...</p>}

      {error && (
        <div style={styles.errorBox}>
          <p style={styles.errorText}>Error: {error}</p>
        </div>
      )}

      {!loading && !error && data && (
        <div style={styles.card}>
          <p style={styles.location}>{data.location}</p>
          <p style={styles.small}>Lat/Lon: {data.latitude}, {data.longitude}</p>
          <hr style={styles.hr} />
          <p style={styles.big}>
            {data.current.temperature_2m}°C
          </p>
          <p style={styles.small}>Humidity: {data.current.relative_humidity_2m}%</p>
          <p style={styles.small}>Wind: {data.current.wind_speed_10m} km/h</p>
          <p style={styles.small}>Time: {data.current.time}</p>

          {previewHours.length > 0 && (
            <>
              <hr style={styles.hr} />
              <p style={styles.sectionTitle}>Next Hours (Preview)</p>
              <ul style={styles.list}>
                {previewHours.map((h) => (
                  <li key={h.time} style={styles.listItem}>
                    <span>{h.time}</span>
                    <span>{h.temp}°C</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: 720,
    margin: "40px auto",
    padding: 20,
    border: "1px solid #ddd",
    borderRadius: 12,
    fontFamily: "Arial, sans-serif",
  },
  title: { textAlign: "center", marginBottom: 16 },
  form: { display: "flex", gap: 10, marginBottom: 14 },
  input: {
    flex: 1,
    padding: "10px 12px",
    borderRadius: 10,
    border: "1px solid #ccc",
    fontSize: 14,
  },
  button: {
    padding: "10px 16px",
    borderRadius: 10,
    border: "none",
    cursor: "pointer",
    background: "#111",
    color: "#fff",
    fontSize: 14,
  },
  info: { marginTop: 10 },
  card: {
    marginTop: 12,
    padding: 16,
    borderRadius: 12,
    border: "1px solid #eee",
    background: "#fafafa",
  },
  location: { margin: 0, fontSize: 18, fontWeight: "bold" },
  big: { fontSize: 38, margin: "10px 0" },
  small: { margin: "6px 0", color: "#333" },
  hr: { border: "none", borderTop: "1px solid #e6e6e6", margin: "12px 0" },
  sectionTitle: { margin: "0 0 8px", fontWeight: "bold" },
  list: { listStyle: "none", padding: 0, margin: 0 },
  listItem: {
    display: "flex",
    justifyContent: "space-between",
    padding: "8px 0",
    borderTop: "1px dashed #e0e0e0",
  },
  errorBox: {
    padding: 12,
    borderRadius: 10,
    background: "#ffe8e8",
    border: "1px solid #ffbdbd",
    marginTop: 10,
  },
  errorText: { margin: 0, color: "#a40000" },
};
