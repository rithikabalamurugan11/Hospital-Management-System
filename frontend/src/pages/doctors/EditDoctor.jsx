import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import "./Doctors.css";

function EditDoctor() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    id: "",
    name: "",
    specialization: "",
    qualification: "",
    phone: "",
    email: "",
    experience: "",
    fee: "",
    status: "Active",
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Load doctor from Spring Boot / MySQL
  useEffect(() => {
    fetchDoctor();
  }, [id]);

  const fetchDoctor = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8080/api/doctors/${id}`
      );

      setFormData(response.data);
    } catch (error) {
      console.error("Error loading doctor:", error);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  // Save changes to MySQL
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.specialization ||
      !formData.qualification ||
      !formData.phone ||
      !formData.email ||
      !formData.experience ||
      !formData.fee
    ) {
      alert("Please fill all required fields.");
      return;
    }

    try {
      await axios.put(
        `http://localhost:8080/api/doctors/${id}`,
        {
          ...formData,
          experience: Number(formData.experience),
          fee: Number(formData.fee),
        }
      );

      alert("Doctor details updated successfully!");

      navigate("/doctors");
    } catch (error) {
      console.error("Error updating doctor:", error);
      alert("Failed to update doctor. Please try again.");
    }
  };

  // Loading
  if (loading) {
    return (
      <div className="doctors-page">
        <div className="doctors-header">
          <div>
            <h2>Loading Doctor...</h2>
            <p>Please wait while doctor details are loaded.</p>
          </div>
        </div>
      </div>
    );
  }

  // Doctor not found
  if (error) {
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
          <h2>Edit Doctor</h2>

          <p>
            Update doctor information
          </p>
        </div>

      </div>

      {/* Edit Form */}
      <div className="doctors-card">

        <form
          onSubmit={handleSubmit}
          className="doctor-edit-form"
        >

          {/* Doctor ID */}
          <div className="form-group">

            <label>
              Doctor ID
            </label>

            <input
              type="text"
              value={`D${String(formData.id).padStart(3, "0")}`}
              disabled
            />

          </div>

          {/* Doctor Name */}
          <div className="form-group">

            <label>
              Doctor Name *
            </label>

            <input
              type="text"
              name="name"
              value={formData.name || ""}
              onChange={handleChange}
              placeholder="Enter doctor name"
            />

          </div>

          {/* Specialization */}
          <div className="form-group">

            <label>
              Specialization *
            </label>

            <input
              type="text"
              name="specialization"
              value={formData.specialization || ""}
              onChange={handleChange}
              placeholder="Enter specialization"
            />

          </div>

          {/* Qualification */}
          <div className="form-group">

            <label>
              Qualification *
            </label>

            <input
              type="text"
              name="qualification"
              value={formData.qualification || ""}
              onChange={handleChange}
              placeholder="Example: MBBS, MD"
            />

          </div>

          {/* Phone */}
          <div className="form-group">

            <label>
              Phone *
            </label>

            <input
              type="tel"
              name="phone"
              value={formData.phone || ""}
              onChange={handleChange}
              placeholder="Enter phone number"
            />

          </div>

          {/* Email */}
          <div className="form-group">

            <label>
              Email *
            </label>

            <input
              type="email"
              name="email"
              value={formData.email || ""}
              onChange={handleChange}
              placeholder="Enter email"
            />

          </div>

          {/* Experience */}
          <div className="form-group">

            <label>
              Experience (Years) *
            </label>

            <input
              type="number"
              name="experience"
              value={formData.experience ?? ""}
              onChange={handleChange}
              placeholder="Enter experience"
              min="0"
            />

          </div>

          {/* Consultation Fee */}
          <div className="form-group">

            <label>
              Consultation Fee *
            </label>

            <input
              type="number"
              name="fee"
              value={formData.fee ?? ""}
              onChange={handleChange}
              placeholder="Enter consultation fee"
              min="0"
            />

          </div>

          {/* Status */}
          <div className="form-group">

            <label>
              Status
            </label>

            <select
              name="status"
              value={formData.status || "Active"}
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
          <div className="doctor-edit-actions">

            <button
              type="button"
              className="back-btn"
              onClick={() => navigate("/doctors")}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="add-doctor-btn"
            >
              Save Changes
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default EditDoctor;