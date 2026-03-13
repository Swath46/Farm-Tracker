"use client";

import { useMemo, useState } from "react";
import { sampleFields, sampleSchedule } from "@/lib/sample-data";
import { KpiCard } from "@/components/kpi-card";
import { WorkspaceToggle } from "@/components/workspace-toggle";
import { RoleToggle } from "@/components/role-toggle";
import { SchedulerTable } from "@/components/scheduler-table";
import { WeatherCard } from "@/components/weather-card";
import { FarmForm } from "@/components/farm-form";
import { MapEditor } from "@/components/map-editor";
import { FieldBoundary, Role, Workspace } from "@/types";

export default function HomePage() {
  const [workspace, setWorkspace] = useState<Workspace>("farmer");
  const [role, setRole] = useState<Role>("admin");
  const [draftBoundary, setDraftBoundary] = useState<FieldBoundary | undefined>(undefined);

  const workspaceFields = useMemo(
    () => sampleFields.filter((field) => field.workspace === workspace),
    [workspace]
  );

  return (
    <main className="stack">
      <div className="hero">
        <div>
          <h1>Farm and Research Tracker</h1>
          <p>
            Free-first starter app with separate farmer and research workspaces, each supporting
            admins, agents, and users.
          </p>
        </div>
        <div className="stack">
          <WorkspaceToggle workspace={workspace} setWorkspace={setWorkspace} />
          <RoleToggle role={role} setRole={setRole} />
        </div>
      </div>

      <div className="kpis">
        <KpiCard label="Workspace" value={workspace} />
        <KpiCard label="Role" value={role} />
        <KpiCard label="Saved sample fields" value={String(workspaceFields.length)} />
        <KpiCard label="Planned sample events" value={String(sampleSchedule.filter((s) => s.workspace === workspace).length)} />
      </div>

      <div className="grid cols-2">
        <MapEditor workspace={workspace} onBoundaryChange={setDraftBoundary} />
        <div className="stack">
          <FarmForm latestBoundary={draftBoundary} workspace={workspace} role={role} />
          <WeatherCard />
        </div>
      </div>

      <SchedulerTable items={sampleSchedule} workspace={workspace} role={role} />

      <div className="card">
        <h2>Sample records</h2>
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Workspace</th>
              <th>Crop / Trial</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {workspaceFields.map((field) => (
              <tr key={field.id}>
                <td>{field.name}</td>
                <td>{field.workspace}</td>
                <td>{field.cropOrTrial}</td>
                <td>{field.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
