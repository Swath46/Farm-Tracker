"use client";

import { useMemo, useState } from "react";
import { FieldBoundary, Role, Workspace } from "@/types";
import { polygonAreaAcres } from "@/lib/utils";

type Props = {
  latestBoundary?: FieldBoundary;
  workspace: Workspace;
  role: Role;
};

export function FarmForm({ latestBoundary, workspace, role }: Props) {
  const [farmName, setFarmName] = useState("Jones Farms");
  const [fieldName, setFieldName] = useState(latestBoundary?.name ?? "");
  const [cropOrTrial, setCropOrTrial] = useState(latestBoundary?.cropOrTrial ?? "");
  const [notes, setNotes] = useState(latestBoundary?.notes ?? "");

  const acres = useMemo(() => {
    if (!latestBoundary) return 0;
    return polygonAreaAcres(latestBoundary.vertices);
  }, [latestBoundary]);

  return (
    <div className="card stack">
      <div>
        <h2>Create or update a field record</h2>
        <p className="muted">
          {workspace === "farmer"
            ? "Farmer workspace stores one crop per field for a season."
            : "Research workspace stores trials, plot arrays, and protocol notes."}
        </p>
      </div>

      <div className="form-grid">
        <div className="field">
          <label>Farm name</label>
          <input value={farmName} onChange={(e) => setFarmName(e.target.value)} />
        </div>
        <div className="field">
          <label>Field name</label>
          <input value={fieldName} onChange={(e) => setFieldName(e.target.value)} />
        </div>
        <div className="field">
          <label>{workspace === "farmer" ? "Crop" : "Trial name"}</label>
          <input value={cropOrTrial} onChange={(e) => setCropOrTrial(e.target.value)} />
        </div>
        <div className="field">
          <label>Current role</label>
          <input value={role} readOnly />
        </div>
      </div>

      <div className="field">
        <label>Notes</label>
        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} />
      </div>

      <div className="actions">
        <button type="button" className="btn primary">
          Save field record
        </button>
        <span className="badge">Approx. acres: {acres.toFixed(2)}</span>
        <span className="badge">
          Boundary points: {latestBoundary?.vertices.length ?? 0}
        </span>
      </div>
    </div>
  );
}
