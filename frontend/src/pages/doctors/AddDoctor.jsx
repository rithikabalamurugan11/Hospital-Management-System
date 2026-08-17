import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AddDoctor.css";

function AddDoctor() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    specialization: "",
    qualification: "",
    phone: "",
    email: "",
    experience: "",
    fee: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newDoctor = {
      id: `D${Date.now().toString().slice(-4)}`,
      name: formData.name,
      specialization: formData.specialization,
      qualification: formData.qualification,
      phone: formData.phone,
      email: formData.email,
      experience: Number(formData.experience),
      fee: Number(formData.fee),
      status: "Active",
    };

    const existingDoctors =
      JSON.parse(localStorage.getItem("doctors")) || [];

    const updatedDoctors = [
      ...existingDoctors,
      newDoctor,
    ];

    localStorage.setItem(
      "doctors",
      JSON.stringify(updatedDoctors)
    );

    alert("Doctor added successfully!");

    navigate("/doctors");
  };

  return (
    <div className="add-doctor-page">

      <div className="add-doctor-header">
        <div>
          <h2>Add Doctor</h2>
          <p>Register a new doctor</p>
        </div>

        <button
          type="button"
          className="back-btn"
          onClick={() => navigate("/doctors")}
        >
          ← Back
        </button>
      </div>

      <form
        className="doctor-form"
        onSubmit={handleSubmit}
      >

        <div className="form-section">

          <h3>Doctor Information</h3>

          <div className="form-grid">

            {/* Doctor ID */}
            <div className="form-group">
              <label>Doctor ID</label>

              <input
                type="text"
                value="Auto-generated"
                disabled
              />
            </div>

            {/* Doctor Name */}
            <div className="form-group">
              <label>Doctor Name *</label>

              <input
                type="text"
                name="name"
                placeholder="Enter doctor name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            {/* Specialization */}
            <div className="form-group">
              <label>Specialization *</label>

              <select
                name="specialization"
                value={formData.specialization}
                onChange={handleChange}
                required
              >
                <option value="">
                  Select Specialization
                </option>

                <option value="Cardiologist">
                  Cardiologist
                </option>

                <option value="Neurologist">
                  Neurologist
                </option>

                <option value="Dermatologist">
                  Dermatologist
                </option>

                <option value="Pediatrician">
                  Pediatrician
                </option>

                <option value="Orthopedic">
                  Orthopedic
                </option>

                <option value="Gynecologist">
                  Gynecologist
                </option>

                <option value="General Physician">
                  General Physician
                </option>

                <option value="ENT Specialist">
                  ENT Specialist
                </option>

                <option value="Ophthalmologist">
                  Ophthalmologist
                </option>

                <option value="Dentist">
                  Dentist
                </option>
              </select>
            </div>

            {/* Qualification */}
            <div className="form-group">
              <label>Qualification *</label>

              <input
                type="text"
                name="qualification"
                placeholder="Example: MBBS, MD"
                value={formData.qualification}
                onChange={handleChange}
                required
              />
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
              <label>Email *</label>

              <input
                type="email"
                name="email"
                placeholder="Enter email address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            {/* Experience */}
            <div className="form-group">
              <label>Experience (Years) *</label>

              <input
                type="number"
                name="experience"
                placeholder="Example: 5"
                min="0"
                value={formData.experience}
                onChange={handleChange}
                required
              />
            </div>

            {/* Fee */}
            <div className="form-group">
              <label>Consultation Fee (₹) *</label>

              <input
                type="number"
                name="fee"
                placeholder="Example: 500"
                min="0"
                value={formData.fee}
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
            onClick={() => navigate("/doctors")}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="save-btn"
          >
            Save Doctor
          </button>

        </div>

      </form>

    </div>
  );
}

export default AddDoctor;