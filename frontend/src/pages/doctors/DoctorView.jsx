import { useNavigate, useParams } from "react-router-dom";
import "./Doctors.css";

function DoctorView() {
  const navigate = useNavigate();
  const { id } = useParams();

  // Get doctors from localStorage
  const doctors =
    JSON.parse(localStorage.getItem("doctors")) || [];

  // Find selected doctor
  const doctor = doctors.find(
    (item) => item.id === id
  );

  // Doctor not found
  if (!doctor) {
    return (
      <div className="doctors-page">

        <div className="doctors-header">

          <div>
            <h2>Doctor Not Found</h2>
            <p>
              The requested doctor does not exist.
            </p>
          </div>

        </div>

        <button
          className="add-doctor-btn"
          onClick={() => navigate("/doctors")}
        >
          ← Back to Doctors
        </button>

      </div>
    );
  }

  return (
    <div className="doctors-page">

      {/* Header */}
      <div className="doctors-header">

        <div>
          <h2>Doctor Details</h2>
          <p>
            View doctor information
          </p>
        </div>

        <button
          className="add-doctor-btn"
          onClick={() => navigate("/doctors")}
        >
          ← Back to Doctors
        </button>

      </div>

      {/* Doctor Details */}
      <div className="doctors-card">

        {/* Doctor Header */}
        <div className="doctor-details-header">

          <div className="doctor-details-avatar">
            {doctor.name.charAt(0)}
          </div>

          <div>

            <h2>{doctor.name}</h2>

            <p>
              {doctor.specialization}
            </p>

          </div>

        </div>

        {/* Details Grid */}
        <div className="doctor-details-grid">

          <div className="doctor-detail-item">
            <span>Doctor ID</span>
            <strong>{doctor.id}</strong>
          </div>

          <div className="doctor-detail-item">
            <span>Doctor Name</span>
            <strong>{doctor.name}</strong>
          </div>

          <div className="doctor-detail-item">
            <span>Specialization</span>
            <strong>
              {doctor.specialization}
            </strong>
          </div>

          <div className="doctor-detail-item">
            <span>Qualification</span>
            <strong>
              {doctor.qualification}
            </strong>
          </div>

          <div className="doctor-detail-item">
            <span>Experience</span>
            <strong>
              {doctor.experience} years
            </strong>
          </div>

          <div className="doctor-detail-item">
            <span>Phone</span>
            <strong>
              {doctor.phone}
            </strong>
          </div>

          <div className="doctor-detail-item">
            <span>Email</span>
            <strong>
              {doctor.email}
            </strong>
          </div>

          <div className="doctor-detail-item">
            <span>Consultation Fee</span>
            <strong>
              ₹{doctor.fee}
            </strong>
          </div>

          <div className="doctor-detail-item">
            <span>Status</span>
            <strong className="doctor-status">
              {doctor.status}
            </strong>
          </div>

        </div>

      </div>

    </div>
  );
}

export default DoctorView;