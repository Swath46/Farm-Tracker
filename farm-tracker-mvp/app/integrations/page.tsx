export default function IntegrationsPage() {
  return (
    <main className="stack">
      <div className="hero">
        <div>
          <h1>Integrations</h1>
          <p>Use this page for Outlook, storage, and weather settings.</p>
        </div>
      </div>

      <div className="grid cols-2">
        <div className="card stack">
          <div>
            <h2>Outlook calendar sync</h2>
            <p className="muted">
              The UI is scaffolded. The next step is Microsoft Graph OAuth and event sync routes.
            </p>
          </div>
          <div className="field">
            <label>Tenant ID</label>
            <input placeholder="microsoft-tenant-id" />
          </div>
          <div className="field">
            <label>Client ID</label>
            <input placeholder="microsoft-client-id" />
          </div>
          <div className="field">
            <label>Redirect URI</label>
            <input placeholder="https://your-app.vercel.app/api/auth/callback/microsoft" />
          </div>
          <div className="actions">
            <button className="btn primary" type="button">
              Connect Outlook
            </button>
          </div>
        </div>

        <div className="card stack">
          <div>
            <h2>Mapping settings</h2>
            <p className="muted">
              Keep the map provider abstracted so you can swap tiles later without changing the rest
              of the app.
            </p>
          </div>
          <div className="field">
            <label>Tile URL</label>
            <input value="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" readOnly />
          </div>
          <div className="field">
            <label>Boundary format</label>
            <input value="GeoJSON Polygon" readOnly />
          </div>
          <div className="field">
            <label>Storage target</label>
            <input value="Next step: PostgreSQL + PostGIS" readOnly />
          </div>
        </div>
      </div>
    </main>
  );
}
