import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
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

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    const patientData = {
      name: formData.fullName,
      dob: formData.dob,
      gender: formData.gender,
      bloodGroup: formData.bloodGroup,
      phone: formData.phone,
      email: formData.email,
      address: formData.address,
      emergencyContact: formData.emergencyContact,
    };

    try {
      console.log("Sending patient:", patientData);

      const response = await axios.post(
        "http://localhost:8080/api/patients",
        patientData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      console.log("Patient saved successfully:", response.data);

      alert("Patient registered successfully!");

      navigate("/patients");

    } catch (error) {
      console.error("FULL ERROR:", error);

      if (error.response) {
        console.error("Backend response:", error.response.data);
        console.error("Status:", error.response.status);

        alert(
          `Failed to register patient.\nServer error: ${error.response.status}`
        );
      } else if (error.request) {
        console.error("No response from backend:", error.request);

        alert(
          "Cannot connect to backend.\nPlease make sure Spring Boot is running on port 8080."
        );
      } else {
        console.error("Request error:", error.message);

        alert("Error: " + error.message);
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-patient-page">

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

      <form
        className="patient-form"
        onSubmit={handleSubmit}
      >

        <div className="form-section">

          <h3>Patient Information</h3>

          <div className="form-grid">

            <div className="form-group">
              <label>Patient ID</label>

              <input
                type="text"
                value="Auto-generated"
                disabled
              />
            </div>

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

            <div className="form-group">
              <label>Gender *</label>

              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label>Blood Group *</label>

              <select
                name="bloodGroup"
                value={formData.bloodGroup}
                onChange={handleChange}
                required
              >
                <option value="">Select Blood Group</option>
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
            disabled={loading}
          >
            {loading ? "Saving..." : "Save Patient"}
          </button>

        </div>

      </form>

    </div>
  );
}

export default AddPatient;