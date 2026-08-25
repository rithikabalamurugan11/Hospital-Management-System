import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./AddBill.css";

function AddBill() {
  const navigate = useNavigate();

  // ==========================================
  // GET REGISTERED PATIENTS
  // ==========================================

  const patients =
    JSON.parse(localStorage.getItem("patients")) || [];

  // ==========================================
  // GET REGISTERED DOCTORS
  // ==========================================

  const doctors =
    JSON.parse(localStorage.getItem("doctors")) || [];

  // ==========================================
  // FORM DATA
  // ==========================================

  const [formData, setFormData] = useState({
    patientId: "",
    doctorId: "",
    medicineCharges: "",
    testCharges: "",
    otherCharges: "",
    paymentStatus: "Pending",
  });

  // ==========================================
  // HANDLE INPUT CHANGE
  // ==========================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ==========================================
  // FIND SELECTED DOCTOR
  // ==========================================

  const selectedDoctor = doctors.find(
    (doctor) => doctor.id === formData.doctorId
  );

  // ==========================================
  // CONSULTATION FEE
  // ==========================================

  const consultationFee = selectedDoctor
    ? Number(selectedDoctor.fee) || 0
    : 0;

  // ==========================================
  // OTHER CHARGES
  // ==========================================

  const medicineCharges =
    Number(formData.medicineCharges) || 0;

  const testCharges =
    Number(formData.testCharges) || 0;

  const otherCharges =
    Number(formData.otherCharges) || 0;

  // ==========================================
  // TOTAL AMOUNT
  // ==========================================

  const total =
    consultationFee +
    medicineCharges +
    testCharges +
    otherCharges;

  // ==========================================
  // CREATE BILL
  // ==========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Check patient and doctor
    if (!formData.patientId || !formData.doctorId) {
      alert("Please select a patient and doctor.");
      return;
    }

    // Find patient
    const selectedPatient = patients.find(
      (patient) => patient.id === formData.patientId
    );

    if (!selectedPatient) {
      alert("Please select a valid patient.");
      return;
    }

    // Check doctor
    if (!selectedDoctor) {
      alert("Please select a valid doctor.");
      return;
    }

    // ==========================================
    // BILL OBJECT
    // ==========================================

    const newBill = {
      patient: selectedPatient.name,
      patientId: selectedPatient.id,

      doctor: selectedDoctor.name,
      doctorId: selectedDoctor.id,

      consultationFee: consultationFee,
      medicineCharges: medicineCharges,
      testCharges: testCharges,
      otherCharges: otherCharges,

      total: total,

      paymentStatus: formData.paymentStatus,
    };

    // ==========================================
    // SEND BILL TO SPRING BOOT
    // ==========================================

    try {
      console.log(
        "Sending bill to backend:",
        newBill
      );

      const response = await axios.post(
        "http://localhost:8080/api/bills",
        newBill
      );

      console.log(
        "Bill saved successfully:",
        response.data
      );

      alert("Bill created successfully!");

      // Go to billing page
      navigate("/billing");

    } catch (error) {
      console.error(
        "Error creating bill:",
        error
      );

      if (error.response) {
        console.error(
          "Backend response:",
          error.response.data
        );
      }

      alert(
        "Unable to create bill. Please make sure Spring Boot is running."
      );
    }
  };

  // ==========================================
  // PAGE
  // ==========================================

  return (
    <div className="add-bill-page">

      {/* HEADER */}

      <div className="add-bill-header">

        <div>

          <h2>
            Create New Bill
          </h2>

          <p>
            Create a bill for a patient
          </p>

        </div>

      </div>

      {/* FORM CARD */}

      <div className="add-bill-card">

        <form onSubmit={handleSubmit}>

          {/* ==================================
              PATIENT AND DOCTOR
          ================================== */}

          <div className="form-row">

            {/* PATIENT */}

            <div className="form-group">

              <label>
                Patient *
              </label>

              <select
                name="patientId"
                value={formData.patientId}
                onChange={handleChange}
              >

                <option value="">
                  Select Patient
                </option>

                {patients.length > 0 ? (

                  patients.map((patient) => (

                    <option
                      key={patient.id}
                      value={patient.id}
                    >
                      {patient.name} ({patient.id})
                    </option>

                  ))

                ) : (

                  <option disabled>
                    No patients registered
                  </option>

                )}

              </select>

            </div>

            {/* DOCTOR */}

            <div className="form-group">

              <label>
                Doctor *
              </label>

              <select
                name="doctorId"
                value={formData.doctorId}
                onChange={handleChange}
              >

                <option value="">
                  Select Doctor
                </option>

                {doctors.length > 0 ? (

                  doctors.map((doctor) => (

                    <option
                      key={doctor.id}
                      value={doctor.id}
                    >
                      {doctor.name} -{" "}
                      {doctor.specialization}
                    </option>

                  ))

                ) : (

                  <option disabled>
                    No doctors registered
                  </option>

                )}

              </select>

            </div>

          </div>

          {/* ==================================
              CONSULTATION FEE
          ================================== */}

          <div className="form-group">

            <label>
              Consultation Fee
            </label>

            <input
              type="text"
              value={`₹${consultationFee}`}
              readOnly
              className="readonly-input"
            />

          </div>

          {/* ==================================
              MEDICINE AND TEST CHARGES
          ================================== */}

          <div className="form-row">

            {/* MEDICINE */}

            <div className="form-group">

              <label>
                Medicine Charges
              </label>

              <input
                type="number"
                name="medicineCharges"
                placeholder="Enter medicine charges"
                value={formData.medicineCharges}
                onChange={handleChange}
                min="0"
              />

            </div>

            {/* TEST */}

            <div className="form-group">

              <label>
                Test / Lab Charges
              </label>

              <input
                type="number"
                name="testCharges"
                placeholder="Enter test charges"
                value={formData.testCharges}
                onChange={handleChange}
                min="0"
              />

            </div>

          </div>

          {/* ==================================
              OTHER CHARGES
          ================================== */}

          <div className="form-group">

            <label>
              Other Charges
            </label>

            <input
              type="number"
              name="otherCharges"
              placeholder="Enter other charges"
              value={formData.otherCharges}
              onChange={handleChange}
              min="0"
            />

          </div>

          {/* ==================================
              BILL SUMMARY
          ================================== */}

          <div className="bill-summary">

            <div className="summary-row">

              <span>
                Consultation Fee
              </span>

              <strong>
                ₹{consultationFee}
              </strong>

            </div>

            <div className="summary-row">

              <span>
                Medicine Charges
              </span>

              <strong>
                ₹{medicineCharges}
              </strong>

            </div>

            <div className="summary-row">

              <span>
                Test / Lab Charges
              </span>

              <strong>
                ₹{testCharges}
              </strong>

            </div>

            <div className="summary-row">

              <span>
                Other Charges
              </span>

              <strong>
                ₹{otherCharges}
              </strong>

            </div>

            <div className="summary-total">

              <span>
                Total Amount
              </span>

              <strong>
                ₹{total}
              </strong>

            </div>

          </div>

          {/* ==================================
              PAYMENT STATUS
          ================================== */}

          <div className="form-group">

            <label>
              Payment Status *
            </label>

            <select
              name="paymentStatus"
              value={formData.paymentStatus}
              onChange={handleChange}
            >

              <option value="Pending">
                Pending
              </option>

              <option value="Paid">
                Paid
              </option>

            </select>

          </div>

          {/* ==================================
              BUTTONS
          ================================== */}

          <div className="form-actions">

            <button
              type="button"
              className="back-btn"
              onClick={() =>
                navigate("/billing")
              }
            >
              Cancel
            </button>

            <button
              type="submit"
              className="create-bill-btn"
            >
              Create Bill
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default AddBill;