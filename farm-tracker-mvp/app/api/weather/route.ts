import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const lat = searchParams.get("lat") ?? "30.3006";
  const lng = searchParams.get("lng") ?? "-82.9843";

  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(lat)}` +
    `&longitude=${encodeURIComponent(lng)}` +
    `&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m` +
    `&daily=temperature_2m_max,temperature_2m_min,precipitation_sum` +
    `&temperature_unit=fahrenheit&wind_speed_unit=mph&precipitation_unit=inch&timezone=auto`;

  try {
    const response = await fetch(url, {
      next: { revalidate: 1800 }
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "Weather provider request failed" },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Weather route error", error);
    return NextResponse.json({ error: "Unexpected weather route error" }, { status: 500 });
  }
}
