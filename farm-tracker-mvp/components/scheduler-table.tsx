import { ScheduleItem, Workspace, Role } from "@/types";

type Props = {
  items: ScheduleItem[];
  workspace: Workspace;
  role: Role;
};

export function SchedulerTable({ items, workspace, role }: Props) {
  const filtered = items.filter((item) => item.workspace === workspace);

  return (
    <div className="card">
      <h2>Schedule</h2>
      <p className="muted">
        {role === "admin"
          ? "Admins can add applications and schedule events."
          : role === "agent"
            ? "Agents can review or propose tasks."
            : "Users can review assigned work and completion status."}
      </p>
      <table className="table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Farm</th>
            <th>Field</th>
            <th>Task</th>
            <th>Type</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((item) => (
            <tr key={item.id}>
              <td>{item.date}</td>
              <td>{item.farmName}</td>
              <td>{item.fieldName}</td>
              <td>
                <strong>{item.title}</strong>
                <div className="muted">{item.notes}</div>
              </td>
              <td>{item.operationType}</td>
              <td>
                <span className="badge">{item.status}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
