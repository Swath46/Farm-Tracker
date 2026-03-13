"use client";

import { useState } from "react";
import { WeatherSummary } from "@/types";

export function WeatherCard() {
  const [lat, setLat] = useState("30.3006");
  const [lng, setLng] = useState("-82.9843");
  const [data, setData] = useState<WeatherSummary | null>(null);
  const [status, setStatus] = useState("Idle");

  async function fetchWeather() {
    setStatus("Loading...");
    setData(null);

    try {
      const res = await fetch(`/api/weather?lat=${lat}&lng=${lng}`);
      if (!res.ok) throw new Error("Failed to fetch weather");
      const json = (await res.json()) as WeatherSummary;
      setData(json);
      setStatus("Loaded");
    } catch (error) {
      console.error(error);
      setStatus("Failed");
    }
  }

  return (
    <div className="card stack">
      <div>
        <h2>Weather</h2>
        <p className="muted">
          Pull current conditions and a 7-day outlook for a field centroid.
        </p>
      </div>
      <div className="form-grid">
        <div className="field">
          <label>Latitude</label>
          <input value={lat} onChange={(e) => setLat(e.target.value)} />
        </div>
        <div className="field">
          <label>Longitude</label>
          <input value={lng} onChange={(e) => setLng(e.target.value)} />
        </div>
      </div>
      <div className="actions">
        <button className="btn primary" type="button" onClick={fetchWeather}>
          Load weather
        </button>
        <span className="badge">{status}</span>
      </div>
      {data ? (
        <div className="stack">
          <div className="grid cols-3">
            <div className="card">
              <h3>Current temp</h3>
              <div className="value">{data.current?.temperature_2m ?? "--"}°</div>
            </div>
            <div className="card">
              <h3>Humidity</h3>
              <div className="value">{data.current?.relative_humidity_2m ?? "--"}%</div>
            </div>
            <div className="card">
              <h3>Wind</h3>
              <div className="value">{data.current?.wind_speed_10m ?? "--"} mph</div>
            </div>
          </div>

          <table className="table">
            <thead>
              <tr>
                <th>Day</th>
                <th>Low</th>
                <th>High</th>
                <th>Rain</th>
              </tr>
            </thead>
            <tbody>
              {data.daily?.time.map((day, index) => (
                <tr key={day}>
                  <td>{day}</td>
                  <td>{data.daily?.temperature_2m_min?.[index] ?? "--"}°</td>
                  <td>{data.daily?.temperature_2m_max?.[index] ?? "--"}°</td>
                  <td>{data.daily?.precipitation_sum?.[index] ?? "--"} in</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  );
}
