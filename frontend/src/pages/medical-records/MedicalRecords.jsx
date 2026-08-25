import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./MedicalRecords.css";

function MedicalRecords() {
  const navigate = useNavigate();

  const [medicalRecords, setMedicalRecords] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // Load medical records from Spring Boot / MySQL
  useEffect(() => {
    fetchMedicalRecords();
  }, []);

  const fetchMedicalRecords = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8080/api/medical-records"
      );

      setMedicalRecords(response.data);
    } catch (error) {
      console.error("Error loading medical records:", error);

      alert(
        "Unable to load medical records. Please make sure the backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  // Search
  const filteredRecords = medicalRecords.filter((record) => {
    const searchText = search.toLowerCase();

    return (
      (record.patient || "")
        .toLowerCase()
        .includes(searchText) ||
      String(record.patientId || "")
        .toLowerCase()
        .includes(searchText) ||
      (record.doctor || "")
        .toLowerCase()
        .includes(searchText) ||
      (record.diagnosis || "")
        .toLowerCase()
        .includes(searchText) ||
      String(record.id || "")
        .toLowerCase()
        .includes(searchText)
    );
  });

  // Delete
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this medical record?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await axios.delete(
        `http://localhost:8080/api/medical-records/${id}`
      );

      setMedicalRecords((previousRecords) =>
        previousRecords.filter(
          (record) => record.id !== id
        )
      );

      alert("Medical record deleted successfully!");
    } catch (error) {
      console.error(
        "Error deleting medical record:",
        error
      );

      alert("Failed to delete medical record.");
    }
  };

  // View
  const handleView = (id) => {
    navigate(`/medical-records/view/${id}`);
  };

  // Edit
  const handleEdit = (id) => {
    navigate(`/medical-records/edit/${id}`);
  };

  // Format Medical Record ID
  const formatRecordId = (id) => {
    return `MR${String(id).padStart(3, "0")}`;
  };

  return (
    <div className="medical-records-page">

      {/* Header */}
      <div className="medical-records-header">

        <div>
          <h2>Medical Records</h2>

          <p>
            Manage patient medical records
          </p>
        </div>

        <button
          className="add-medical-record-btn"
          onClick={() =>
            navigate("/medical-records/add")
          }
        >
          + Add Medical Record
        </button>

      </div>

      {/* Search Toolbar */}
      <div className="medical-records-toolbar">

        <div className="search-box">

          <span>🔍</span>

          <input
            type="text"
            placeholder="Search by patient, doctor, diagnosis or record ID..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

        </div>

        <div className="medical-record-count">
          Total Records:{" "}
          <strong>
            {medicalRecords.length}
          </strong>
        </div>

      </div>

      {/* Table */}
      <div className="medical-records-card">

        <div className="table-wrapper">

          <table className="medical-records-table">

            <thead>
              <tr>
                <th>Record ID</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Diagnosis</th>
                <th>Date</th>
                <th>Treatment</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {/* Loading */}
              {loading ? (

                <tr>
                  <td
                    colSpan="7"
                    className="no-medical-records"
                  >
                    Loading medical records...
                  </td>
                </tr>

              ) : filteredRecords.length > 0 ? (

                filteredRecords.map((record) => (

                  <tr key={record.id}>

                    {/* Record ID */}
                    <td>
                      <strong className="medical-record-id">
                        {formatRecordId(record.id)}
                      </strong>
                    </td>

                    {/* Patient */}
                    <td>

                      <div className="medical-person">

                        <div className="medical-person-avatar patient-medical-avatar">
                          {(record.patient || "?").charAt(0)}
                        </div>

                        <div>

                          <strong>
                            {record.patient}
                          </strong>

                          <small>
                            P
                            {String(
                              record.patientId
                            ).padStart(3, "0")}
                          </small>

                        </div>

                      </div>

                    </td>

                    {/* Doctor */}
                    <td>

                      <div className="medical-doctor">

                        <strong>
                          {record.doctor}
                        </strong>

                        <small>
                          D
                          {String(
                            record.doctorId
                          ).padStart(3, "0")}
                        </small>

                      </div>

                    </td>

                    {/* Diagnosis */}
                    <td>
                      <strong>
                        {record.diagnosis}
                      </strong>
                    </td>

                    {/* Date */}
                    <td>
                      {record.date}
                    </td>

                    {/* Treatment */}
                    <td>
                      <span className="treatment-text">
                        {record.treatment}
                      </span>
                    </td>

                    {/* Actions */}
                    <td>

                      <div className="action-buttons">

                        <button
                          type="button"
                          className="view-btn"
                          title="View medical record"
                          onClick={() =>
                            handleView(record.id)
                          }
                        >
                          👁️
                        </button>

                        <button
                          type="button"
                          className="edit-btn"
                          title="Edit medical record"
                          onClick={() =>
                            handleEdit(record.id)
                          }
                        >
                          ✏️
                        </button>

                        <button
                          type="button"
                          className="delete-btn"
                          title="Delete medical record"
                          onClick={() =>
                            handleDelete(record.id)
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
                    colSpan="7"
                    className="no-medical-records"
                  >
                    No medical records found.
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

export default MedicalRecords;