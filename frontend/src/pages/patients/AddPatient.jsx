import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AddPatient.css";

function AddPatient() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    dob: "",
    gender: "",
    bloodGroup: "",
    phone: "",
    email: "",
    address: "",
    emergencyContact: "",
  });

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Create new patient
    const newPatient = {
      id: `P${Date.now().toString().slice(-4)}`,
      name: formData.fullName,
      age:
        new Date().getFullYear() -
        new Date(formData.dob).getFullYear(),
      gender: formData.gender,
      phone: formData.phone,
      bloodGroup: formData.bloodGroup,
      status: "Active",
    };

    // Get existing patients
    const existingPatients =
      JSON.parse(localStorage.getItem("patients")) || [];

    // Add new patient to existing patients
    const updatedPatients = [
      ...existingPatients,
      newPatient,
    ];

    // Save patients
    localStorage.setItem(
      "patients",
      JSON.stringify(updatedPatients)
    );

    // Show success message
    alert("Patient registered successfully!");

    // Go back to Patients page
    navigate("/patients");
  };

  return (
    <div className="add-patient-page">

      {/* Page Header */}
      <div className="add-patient-header">

        <div>
          <h2>Add Patient</h2>
          <p>Register a new patient</p>
        </div>

        <button
          type="button"
          className="back-btn"
          onClick={() => navigate("/patients")}
        >
          ← Back
        </button>

      </div>

      {/* Patient Form */}
      <form
        className="patient-form"
        onSubmit={handleSubmit}
      >

        <div className="form-section">

          <h3>Patient Information</h3>

          <div className="form-grid">

            {/* Patient ID */}
            <div className="form-group">
              <label>Patient ID</label>

              <input
                type="text"
                value="Auto-generated"
                disabled
              />
            </div>

            {/* Full Name */}
            <div className="form-group">
              <label>Full Name *</label>

              <input
                type="text"
                name="fullName"
                placeholder="Enter full name"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            {/* Date of Birth */}
            <div className="form-group">
              <label>Date of Birth *</label>

              <input
                type="date"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
                required
              />
            </div>

            {/* Gender */}
            <div className="form-group">
              <label>Gender *</label>

              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
              >
                <option value="">
                  Select Gender
                </option>

                <option value="Male">
                  Male
                </option>

                <option value="Female">
                  Female
                </option>

                <option value="Other">
                  Other
                </option>

              </select>
            </div>

            {/* Blood Group */}
            <div className="form-group">
              <label>Blood Group *</label>

              <select
                name="bloodGroup"
                value={formData.bloodGroup}
                onChange={handleChange}
                required
              >
                <option value="">
                  Select Blood Group
                </option>

                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>

              </select>
            </div>

            {/* Phone */}
            <div className="form-group">
              <label>Phone Number *</label>

              <input
                type="tel"
                name="phone"
                placeholder="Enter phone number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            {/* Email */}
            <div className="form-group">
              <label>Email</label>

              <input
                type="email"
                name="email"
                placeholder="Enter email address"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            {/* Emergency Contact */}
            <div className="form-group">
              <label>Emergency Contact *</label>

              <input
                type="tel"
                name="emergencyContact"
                placeholder="Emergency contact number"
                value={formData.emergencyContact}
                onChange={handleChange}
                required
              />
            </div>

            {/* Address */}
            <div className="form-group full-width">
              <label>Address *</label>

              <textarea
                name="address"
                rows="4"
                placeholder="Enter patient address"
                value={formData.address}
                onChange={handleChange}
                required
              />

            </div>

          </div>

        </div>

        {/* Buttons */}
        <div className="form-actions">

          <button
            type="button"
            className="cancel-btn"
            onClick={() => navigate("/patients")}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="save-btn"
          >
            Save Patient
          </button>

        </div>

      </form>

    </div>
  );
}

export default AddPatient;