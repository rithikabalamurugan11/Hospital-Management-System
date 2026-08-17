import "./Settings.css";

function Settings() {
  return (
    <div className="settings-page">

      <div className="settings-header">
        <div>
          <h2>Settings</h2>
          <p>Manage your hospital system settings</p>
        </div>
      </div>

      <div className="settings-card">

        {/* Hospital Information */}
        <div className="settings-section">

          <h3>Hospital Information</h3>

          <p>
            Basic information about your hospital
          </p>

          <div className="settings-form">

            <div className="form-group">

              <label>Hospital Name</label>

              <input
                type="text"
                value="MedCare Hospital"
                readOnly
              />

            </div>

            <div className="form-group">

              <label>Administrator</label>

              <input
                type="text"
                value="Admin"
                readOnly
              />

            </div>

          </div>

        </div>

        {/* System Information */}
        <div className="settings-section">

          <h3>System Information</h3>

          <p>
            Hospital Management System details
          </p>

          <div className="system-info">

            <div>
              <strong>System</strong>

              <span>
                Hospital Management System
              </span>
            </div>

            <div>
              <strong>Version</strong>

              <span>
                1.0.0
              </span>
            </div>

            <div>
              <strong>Status</strong>

              <span className="active-status">
                Active
              </span>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Settings;