import { SchedulerTable } from "@/components/scheduler-table";
import { sampleSchedule } from "@/lib/sample-data";

export default function SchedulerPage() {
  return (
    <main className="stack">
      <div className="hero">
        <div>
          <h1>Scheduler</h1>
          <p>Use this page as the starting point for irrigation, fertilizer, and chemical events.</p>
        </div>
      </div>

      <SchedulerTable items={sampleSchedule} workspace="farmer" role="admin" />
      <SchedulerTable items={sampleSchedule} workspace="research" role="admin" />
    </main>
  );
}
