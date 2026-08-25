import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Doctors.css";

function Doctors() {
  const navigate = useNavigate();

  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // ===============================
  // LOAD DOCTORS FROM BACKEND
  // ===============================

  const fetchDoctors = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        "http://localhost:8080/api/doctors"
      );

      setDoctors(response.data);

    } catch (error) {
      console.error("Error fetching doctors:", error);

      alert(
        "Unable to load doctors. Please make sure the Spring Boot backend is running."
      );

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  // ===============================
  // SEARCH DOCTORS
  // ===============================

  const filteredDoctors = doctors.filter((doctor) => {

    const searchText = search.toLowerCase();

    return (
      (doctor.name || "")
        .toLowerCase()
        .includes(searchText) ||

      String(doctor.id || "")
        .toLowerCase()
        .includes(searchText) ||

      (doctor.specialization || "")
        .toLowerCase()
        .includes(searchText)
    );
  });

  // ===============================
  // DELETE DOCTOR
  // ===============================

  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this doctor?"
    );

    if (!confirmDelete) {
      return;
    }

    try {

      await axios.delete(
        `http://localhost:8080/api/doctors/${id}`
      );

      alert("Doctor deleted successfully!");

      fetchDoctors();

    } catch (error) {

      console.error(
        "Error deleting doctor:",
        error
      );

      alert("Failed to delete doctor.");

    }
  };

  // ===============================
  // VIEW DOCTOR
  // ===============================

  const handleView = (id) => {
    navigate(`/doctors/view/${id}`);
  };

  // ===============================
  // EDIT DOCTOR
  // ===============================

  const handleEdit = (id) => {
    navigate(`/doctors/edit/${id}`);
  };

  return (
    <div className="doctors-page">

      {/* ================= HEADER ================= */}

      <div className="doctors-header">

        <div>

          <h2>Doctors</h2>

          <p>
            Manage hospital doctors
          </p>

        </div>

        <button
          className="add-doctor-btn"
          onClick={() =>
            navigate("/doctors/add")
          }
        >
          + Add Doctor
        </button>

      </div>

      {/* ================= SEARCH ================= */}

      <div className="doctors-toolbar">

        <div className="search-box">

          <span>🔍</span>

          <input
            type="text"
            placeholder="Search by name, ID or specialization..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

        </div>

        <div className="doctor-count">

          Total Doctors:{" "}

          <strong>
            {doctors.length}
          </strong>

        </div>

      </div>

      {/* ================= DOCTOR TABLE ================= */}

      <div className="doctors-card">

        <div className="table-wrapper">

          <table className="doctors-table">

            <thead>

              <tr>

                <th>Doctor ID</th>

                <th>Doctor</th>

                <th>Specialization</th>

                <th>Qualification</th>

                <th>Experience</th>

                <th>Phone</th>

                <th>Fee</th>

                <th>Status</th>

                <th>Actions</th>

              </tr>

            </thead>

            <tbody>

              {loading ? (

                <tr>

                  <td
                    colSpan="9"
                    className="no-doctors"
                  >
                    Loading doctors...
                  </td>

                </tr>

              ) : filteredDoctors.length > 0 ? (

                filteredDoctors.map((doctor) => (

                  <tr key={doctor.id}>

                    {/* Doctor ID */}

                    <td>

                      <strong className="doctor-id">

                        {doctor.id}

                      </strong>

                    </td>

                    {/* Doctor */}

                    <td>

                      <div className="doctor-cell">

                        <div className="doctor-avatar">

                          {doctor.name
                            ? doctor.name.charAt(0)
                            : "D"}

                        </div>

                        <div>

                          <strong>

                            {doctor.name}

                          </strong>

                          <small>

                            {doctor.email}

                          </small>

                        </div>

                      </div>

                    </td>

                    {/* Specialization */}

                    <td>

                      {doctor.specialization}

                    </td>

                    {/* Qualification */}

                    <td>

                      {doctor.qualification}

                    </td>

                    {/* Experience */}

                    <td>

                      {doctor.experience} years

                    </td>

                    {/* Phone */}

                    <td>

                      {doctor.phone}

                    </td>

                    {/* Fee */}

                    <td>

                      ₹{doctor.fee}

                    </td>

                    {/* Status */}

                    <td>

                      <span className="doctor-status">

                        {doctor.status}

                      </span>

                    </td>

                    {/* Actions */}

                    <td>

                      <div className="action-buttons">

                        {/* View */}

                        <button
                          className="view-btn"
                          title="View doctor"
                          onClick={() =>
                            handleView(doctor.id)
                          }
                        >
                          👁️
                        </button>

                        {/* Edit */}

                        <button
                          className="edit-btn"
                          title="Edit doctor"
                          onClick={() =>
                            handleEdit(doctor.id)
                          }
                        >
                          ✏️
                        </button>

                        {/* Delete */}

                        <button
                          className="delete-btn"
                          title="Delete doctor"
                          onClick={() =>
                            handleDelete(doctor.id)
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
                    colSpan="9"
                    className="no-doctors"
                  >
                    No doctors found.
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

export default Doctors;