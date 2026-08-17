import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./Patients.css";

function EditPatient() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [patients, setPatients] = useState(() => {
    return JSON.parse(
      localStorage.getItem("patients")
    ) || [];
  });

  const patient = patients.find(
    (item) => item.id === id
  );

  const [formData, setFormData] = useState(
    patient || {
      id: "",
      name: "",
      age: "",
      gender: "",
      phone: "",
      bloodGroup: "",
      status: "Active",
    }
  );

  // If patient doesn't exist
  if (!patient) {
    return (
      <div className="patients-page">

        <div className="patients-header">
          <div>
            <h2>Patient Not Found</h2>
            <p>
              The requested patient does not exist.
            </p>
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

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Save changes
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.age ||
      !formData.gender ||
      !formData.phone ||
      !formData.bloodGroup
    ) {
      alert("Please fill all required fields.");
      return;
    }

    const updatedPatients = patients.map(
      (item) =>
        item.id === id
          ? {
              ...item,
              ...formData,
            }
          : item
    );

    setPatients(updatedPatients);

    localStorage.setItem(
      "patients",
      JSON.stringify(updatedPatients)
    );

    alert("Patient details updated successfully!");

    navigate("/patients");
  };

  return (
    <div className="patients-page">

      {/* Header */}
      <div className="patients-header">

        <div>
          <h2>Edit Patient</h2>
          <p>
            Update patient information
          </p>
        </div>

      </div>

      {/* Edit Form */}
      <div className="patients-card">

        <form
          onSubmit={handleSubmit}
          className="patient-edit-form"
        >

          {/* Patient ID */}
          <div className="form-group">

            <label>
              Patient ID
            </label>

            <input
              type="text"
              value={formData.id}
              disabled
            />

          </div>

          {/* Patient Name */}
          <div className="form-group">

            <label>
              Patient Name *
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter patient name"
            />

          </div>

          {/* Age */}
          <div className="form-group">

            <label>
              Age *
            </label>

            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              placeholder="Enter age"
            />

          </div>

          {/* Gender */}
          <div className="form-group">

            <label>
              Gender *
            </label>

            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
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

          {/* Phone */}
          <div className="form-group">

            <label>
              Phone *
            </label>

            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter phone number"
            />

          </div>

          {/* Blood Group */}
          <div className="form-group">

            <label>
              Blood Group *
            </label>

            <select
              name="bloodGroup"
              value={formData.bloodGroup}
              onChange={handleChange}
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

          {/* Status */}
          <div className="form-group">

            <label>
              Status
            </label>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >

              <option value="Active">
                Active
              </option>

              <option value="Inactive">
                Inactive
              </option>

            </select>

          </div>

          {/* Buttons */}
          <div className="patient-edit-actions">

            <button
              type="button"
              className="back-btn"
              onClick={() =>
                navigate("/patients")
              }
            >
              Cancel
            </button>

            <button
              type="submit"
              className="add-patient-btn"
            >
              Save Changes
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default EditPatient;