import { WeatherCard } from "@/components/weather-card";

export default function WeatherPage() {
  return (
    <main className="stack">
      <div className="hero">
        <div>
          <h1>Weather center</h1>
          <p>Field-level forecast scaffold using Open-Meteo.</p>
        </div>
      </div>

      <WeatherCard />
    </main>
  );
}
