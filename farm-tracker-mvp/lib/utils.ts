import { Coordinate } from "@/types";

export function polygonAreaAcres(vertices: Coordinate[]): number {
  if (vertices.length < 3) return 0;

  const avgLat = vertices.reduce((sum, v) => sum + v.lat, 0) / vertices.length;
  const latFactor = 111_320;
  const lngFactor = 111_320 * Math.cos((avgLat * Math.PI) / 180);

  const pts = vertices.map((v) => ({
    x: v.lng * lngFactor,
    y: v.lat * latFactor
  }));

  let area = 0;
  for (let i = 0; i < pts.length; i += 1) {
    const j = (i + 1) % pts.length;
    area += pts[i].x * pts[j].y - pts[j].x * pts[i].y;
  }

  const squareMeters = Math.abs(area / 2);
  return squareMeters / 4046.8564224;
}
