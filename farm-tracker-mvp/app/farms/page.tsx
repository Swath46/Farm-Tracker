import { sampleFields } from "@/lib/sample-data";
import { polygonAreaAcres } from "@/lib/utils";

export default function FarmsPage() {
  return (
    <main className="stack">
      <div className="hero">
        <div>
          <h1>Farms and fields</h1>
          <p>Starter record list for both workspaces.</p>
        </div>
      </div>

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Field</th>
              <th>Workspace</th>
              <th>Crop / Trial</th>
              <th>Approx. acres</th>
              <th>Vertices</th>
            </tr>
          </thead>
          <tbody>
            {sampleFields.map((field) => (
              <tr key={field.id}>
                <td>{field.name}</td>
                <td>{field.workspace}</td>
                <td>{field.cropOrTrial}</td>
                <td>{polygonAreaAcres(field.vertices).toFixed(2)}</td>
                <td>{field.vertices.length}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
