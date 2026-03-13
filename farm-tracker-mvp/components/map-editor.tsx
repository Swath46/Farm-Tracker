"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Map as LeafletMap, Marker, Polygon } from "leaflet";
import { Coordinate, FieldBoundary, Workspace } from "@/types";
import { polygonAreaAcres } from "@/lib/utils";

type Props = {
  workspace: Workspace;
  onBoundaryChange?: (boundary?: FieldBoundary) => void;
};

export function MapEditor({ workspace, onBoundaryChange }: Props) {
  const mapRef = useRef<LeafletMap | null>(null);
  const polygonRef = useRef<Polygon | null>(null);
  const markersRef = useRef<Marker[]>([]);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const verticesRef = useRef<Coordinate[]>([]);

  const [vertices, setVertices] = useState<Coordinate[]>([]);
  const [fieldName, setFieldName] = useState(
    workspace === "farmer" ? "New field" : "New trial field"
  );
  const [cropOrTrial, setCropOrTrial] = useState(
    workspace === "farmer" ? "Corn" : "Trial 2026"
  );

  useEffect(() => {
    verticesRef.current = vertices;
  }, [vertices]);

  useEffect(() => {
    let disposed = false;

    async function init() {
      const L = await import("leaflet");
      await import("leaflet/dist/leaflet.css");

      if (!mapContainerRef.current || disposed || mapRef.current) return;

      const map = L.map(mapContainerRef.current).setView([30.3006, -82.9843], 13);
      mapRef.current = map;

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 19
      }).addTo(map);

      map.on("click", (event) => {
        const next = [
          ...verticesRef.current,
          { lat: event.latlng.lat, lng: event.latlng.lng }
        ];
        setVertices(next);
      });
    }

    init();

    return () => {
      disposed = true;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    async function syncLayers() {
      const L = await import("leaflet");
      if (!mapRef.current) return;

      markersRef.current.forEach((marker) => marker.remove());
      markersRef.current = [];

      if (polygonRef.current) {
        polygonRef.current.remove();
        polygonRef.current = null;
      }

      vertices.forEach((point, index) => {
        const marker = L.marker([point.lat, point.lng], {
          title: `Vertex ${index + 1}`
        }).addTo(mapRef.current!);
        markersRef.current.push(marker);
      });

      if (vertices.length >= 3) {
        polygonRef.current = L.polygon(vertices.map((v) => [v.lat, v.lng]), {
          weight: 2
        }).addTo(mapRef.current!);
      }

      const boundary: FieldBoundary | undefined =
        vertices.length >= 3
          ? {
              id: "draft-boundary",
              name: fieldName,
              workspace,
              cropOrTrial,
              vertices
            }
          : undefined;

      onBoundaryChange?.(boundary);
    }

    syncLayers();
  }, [vertices, fieldName, cropOrTrial, workspace, onBoundaryChange]);

  const acres = useMemo(() => polygonAreaAcres(vertices), [vertices]);

  const feature = {
    type: "Feature",
    properties: {
      name: fieldName,
      workspace,
      cropOrTrial
    },
    geometry: {
      type: "Polygon",
      coordinates: [
        vertices.length
          ? [...vertices.map((v) => [v.lng, v.lat]), [vertices[0].lng, vertices[0].lat]]
          : []
      ]
    }
  };

  return (
    <div className="card stack">
      <div>
        <h2>Field boundary map</h2>
        <p className="muted">
          Click the map to drop vertices. After three or more points, the boundary closes automatically.
        </p>
      </div>

      <div className="form-grid">
        <div className="field">
          <label>Field name</label>
          <input value={fieldName} onChange={(e) => setFieldName(e.target.value)} />
        </div>
        <div className="field">
          <label>{workspace === "farmer" ? "Crop" : "Trial name"}</label>
          <input value={cropOrTrial} onChange={(e) => setCropOrTrial(e.target.value)} />
        </div>
      </div>

      <div className="actions">
        <button className="btn" type="button" onClick={() => setVertices((prev) => prev.slice(0, -1))}>
          Undo last point
        </button>
        <button className="btn" type="button" onClick={() => setVertices([])}>
          Clear boundary
        </button>
        <span className="badge">Vertices: {vertices.length}</span>
        <span className="badge">Approx. acres: {acres.toFixed(2)}</span>
      </div>

      <div className="leaflet-shell">
        <div ref={mapContainerRef} style={{ height: 420, width: "100%" }} />
      </div>

      <div className="code">{JSON.stringify(feature, null, 2)}</div>
    </div>
  );
}
