import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import "./Patients.css";

function PatientView() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Load patient from Spring Boot / MySQL
  useEffect(() => {
    fetchPatient();
  }, [id]);

  const fetchPatient = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8080/api/patients/${id}`
      );

      setPatient(response.data);
    } catch (error) {
      console.error("Error loading patient:", error);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  // Loading
  if (loading) {
    return (
      <div className="patients-page">
        <div className="patients-header">
          <div>
            <h2>Loading Patient...</h2>
            <p>Please wait while patient details are loaded.</p>
          </div>
        </div>
      </div>
    );
  }

  // Patient not found
  if (error || !patient) {
    return (
      <div className="patients-page">

        <div className="patients-header">
          <div>
            <h2>Patient Not Found</h2>
            <p>The requested patient does not exist.</p>
          </div>
        </div>

        <button
          className="add-patient-btn"
          onClick={() => navigate("/patients")}
        >
          ← Back to Patients
        </button>

      </div>
    );
  }

  return (
    <div className="patients-page">

      {/* Header */}
      <div className="patients-header">

        <div>
          <h2>Patient Details</h2>
          <p>View patient information</p>
        </div>

        <button
          className="add-patient-btn"
          onClick={() => navigate("/patients")}
        >
          ← Back to Patients
        </button>

      </div>

      {/* Patient Details Card */}
      <div className="patients-card patient-details-card">

        {/* Patient Header */}
        <div className="patient-details-header">

          <div className="patient-avatar patient-details-avatar">
            {(patient.name || "?").charAt(0)}
          </div>

          <div>
            <h2>{patient.name}</h2>

            <p>
              P{String(patient.id).padStart(3, "0")}
            </p>
          </div>

        </div>

        {/* Patient Information */}
        <div className="patient-details-grid">

          <div className="detail-item">
            <span>Patient ID</span>
            <strong>
              P{String(patient.id).padStart(3, "0")}
            </strong>
          </div>

          <div className="detail-item">
            <span>Patient Name</span>
            <strong>{patient.name}</strong>
          </div>

          <div className="detail-item">
            <span>Age</span>
            <strong>{patient.age}</strong>
          </div>

          <div className="detail-item">
            <span>Gender</span>
            <strong>{patient.gender}</strong>
          </div>

          <div className="detail-item">
            <span>Phone</span>
            <strong>{patient.phone}</strong>
          </div>

          <div className="detail-item">
            <span>Blood Group</span>
            <strong>{patient.bloodGroup}</strong>
          </div>

          <div className="detail-item">
            <span>Status</span>

            <strong className="active-status">
              {patient.status}
            </strong>
          </div>

        </div>

      </div>

    </div>
  );
}

export default PatientView;