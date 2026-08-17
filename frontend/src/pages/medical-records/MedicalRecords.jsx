import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./MedicalRecords.css";

function MedicalRecords() {
  const navigate = useNavigate();

  // Default medical records
  const defaultRecords = [
    {
      id: "MR001",
      patient: "Rithika B",
      patientId: "P001",
      doctor: "Dr. Priya Sharma",
      doctorId: "D001",
      diagnosis: "Regular Checkup",
      symptoms: "No major symptoms",
      treatment: "Routine health checkup",
      prescription: "Vitamin tablets",
      date: "2026-08-18",
      notes: "Patient is in good health.",
    },
    {
      id: "MR002",
      patient: "Arun Kumar",
      patientId: "P002",
      doctor: "Dr. Arun Kumar",
      doctorId: "D002",
      diagnosis: "Headache",
      symptoms: "Frequent headache and mild dizziness",
      treatment: "Medication and rest",
      prescription: "Paracetamol",
      date: "2026-08-18",
      notes: "Follow-up after one week.",
    },
  ];

  // Load medical records from localStorage
  const [medicalRecords, setMedicalRecords] =
    useState(() => {
      const savedRecords =
        localStorage.getItem("medicalRecords");

      if (savedRecords) {
        return JSON.parse(savedRecords);
      }

      localStorage.setItem(
        "medicalRecords",
        JSON.stringify(defaultRecords)
      );

      return defaultRecords;
    });

  // Search
  const [search, setSearch] = useState("");

  // Filter medical records
  const filteredRecords = medicalRecords.filter(
    (record) =>
      record.patient
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      record.patientId
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      record.doctor
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      record.diagnosis
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      record.id
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  // Delete medical record
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this medical record?"
    );

    if (!confirmDelete) {
      return;
    }

    const updatedRecords = medicalRecords.filter(
      (record) => record.id !== id
    );

    setMedicalRecords(updatedRecords);

    localStorage.setItem(
      "medicalRecords",
      JSON.stringify(updatedRecords)
    );

    alert("Medical record deleted successfully!");
  };

  return (
    <div className="medical-records-page">

      {/* Page Header */}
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

      {/* Medical Records Table */}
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

              {filteredRecords.length > 0 ? (

                filteredRecords.map(
                  (record) => (

                    <tr key={record.id}>

                      {/* Record ID */}
                      <td>

                        <strong className="medical-record-id">
                          {record.id}
                        </strong>

                      </td>

                      {/* Patient */}
                      <td>

                        <div className="medical-person">

                          <div className="medical-person-avatar patient-medical-avatar">
                            {record.patient.charAt(0)}
                          </div>

                          <div>

                            <strong>
                              {record.patient}
                            </strong>

                            <small>
                              {record.patientId}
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
                            {record.doctorId}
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

                          {/* View */}
                          <button
                            className="view-btn"
                            title="View medical record"
                            onClick={() =>
                              navigate(
                                `/medical-records/view/${record.id}`
                              )
                            }
                          >
                            👁️
                          </button>

                          {/* Edit */}
                          <button
                            className="edit-btn"
                            title="Edit medical record"
                            onClick={() =>
                              navigate(
                                `/medical-records/edit/${record.id}`
                              )
                            }
                          >
                            ✏️
                          </button>

                          {/* Delete */}
                          <button
                            className="delete-btn"
                            title="Delete medical record"
                            onClick={() =>
                              handleDelete(
                                record.id
                              )
                            }
                          >
                            🗑️
                          </button>

                        </div>

                      </td>

                    </tr>

                  )
                )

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