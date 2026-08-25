import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Patients.css";

function Patients() {
  const navigate = useNavigate();

  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // Load patients from Spring Boot / MySQL
  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8080/api/patients"
      );

      setPatients(response.data);
    } catch (error) {
      console.error("Error loading patients:", error);
      alert("Unable to load patients. Please make sure the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  // Search patients
  const filteredPatients = patients.filter(
    (patient) =>
      (patient.name || "")
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      String(patient.id || "")
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      (patient.phone || "").includes(search)
  );

  // Delete patient
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this patient?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `http://localhost:8080/api/patients/${id}`
      );

      setPatients(
        patients.filter((patient) => patient.id !== id)
      );

      alert("Patient deleted successfully!");
    } catch (error) {
      console.error("Error deleting patient:", error);
      alert("Failed to delete patient.");
    }
  };

  // View patient
  const handleView = (id) => {
    navigate(`/patients/view/${id}`);
  };

  // Edit patient
  const handleEdit = (id) => {
    navigate(`/patients/edit/${id}`);
  };

  return (
    <div className="patients-page">

      {/* Page Header */}
      <div className="patients-header">

        <div>
          <h2>Patients</h2>
          <p>Manage registered patients</p>
        </div>

        <button
          className="add-patient-btn"
          onClick={() => navigate("/patients/add")}
        >
          + Add Patient
        </button>

      </div>

      {/* Search and Filter */}
      <div className="patients-toolbar">

        <div className="search-box">

          <span>🔍</span>

          <input
            type="text"
            placeholder="Search by name, patient ID or phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

        <div className="patient-count">
          Total Patients:{" "}
          <strong>{patients.length}</strong>
        </div>

      </div>

      {/* Patient Table */}
      <div className="patients-card">

        <div className="table-wrapper">

          <table className="patients-table">

            <thead>
              <tr>
                <th>Patient ID</th>
                <th>Patient</th>
                <th>Age</th>
                <th>Gender</th>
                <th>Phone</th>
                <th>Blood Group</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {loading ? (

                <tr>
                  <td colSpan="8" className="no-patients">
                    Loading patients...
                  </td>
                </tr>

              ) : filteredPatients.length > 0 ? (

                filteredPatients.map((patient) => (

                  <tr key={patient.id}>

                    {/* Patient ID */}
                    <td>
                      <strong className="patient-id">
                        P{String(patient.id).padStart(3, "0")}
                      </strong>
                    </td>

                    {/* Patient Name */}
                    <td>
                      <div className="patient-cell">

                        <div className="patient-avatar">
                          {(patient.name || "?").charAt(0)}
                        </div>

                        <span>
                          {patient.name}
                        </span>

                      </div>
                    </td>

                    {/* Age */}
                    <td>
                      {patient.age}
                    </td>

                    {/* Gender */}
                    <td>
                      {patient.gender}
                    </td>

                    {/* Phone */}
                    <td>
                      {patient.phone}
                    </td>

                    {/* Blood Group */}
                    <td>
                      <span className="blood-group">
                        {patient.bloodGroup}
                      </span>
                    </td>

                    {/* Status */}
                    <td>
                      <span className="active-status">
                        {patient.status}
                      </span>
                    </td>

                    {/* Actions */}
                    <td>

                      <div className="action-buttons">

                        {/* View */}
                        <button
                          className="view-btn"
                          title="View patient"
                          onClick={() =>
                            handleView(patient.id)
                          }
                        >
                          👁️
                        </button>

                        {/* Edit */}
                        <button
                          className="edit-btn"
                          title="Edit patient"
                          onClick={() =>
                            handleEdit(patient.id)
                          }
                        >
                          ✏️
                        </button>

                        {/* Delete */}
                        <button
                          className="delete-btn"
                          title="Delete patient"
                          onClick={() =>
                            handleDelete(patient.id)
                          }
                        >
                          🗑️
                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>
                  <td
                    colSpan="8"
                    className="no-patients"
                  >
                    No patients found.
                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default Patients;