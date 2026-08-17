import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AddBill.css";

function AddBill() {
  const navigate = useNavigate();

  // Get registered patients
  const patients =
    JSON.parse(localStorage.getItem("patients")) || [];

  // Get registered doctors
  const doctors =
    JSON.parse(localStorage.getItem("doctors")) || [];

  const [formData, setFormData] = useState({
    patientId: "",
    doctorId: "",
    medicineCharges: "",
    testCharges: "",
    otherCharges: "",
    paymentStatus: "Pending",
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Find selected doctor
  const selectedDoctor = doctors.find(
    (doctor) => doctor.id === formData.doctorId
  );

  // Consultation fee
  const consultationFee = selectedDoctor
    ? Number(selectedDoctor.fee)
    : 0;

  // Convert charges to numbers
  const medicineCharges =
    Number(formData.medicineCharges) || 0;

  const testCharges =
    Number(formData.testCharges) || 0;

  const otherCharges =
    Number(formData.otherCharges) || 0;

  // Calculate total
  const total =
    consultationFee +
    medicineCharges +
    testCharges +
    otherCharges;

  // Submit bill
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.patientId || !formData.doctorId) {
      alert("Please select a patient and doctor.");
      return;
    }

    const selectedPatient = patients.find(
      (patient) => patient.id === formData.patientId
    );

    if (!selectedPatient) {
      alert("Please select a valid patient.");
      return;
    }

    if (!selectedDoctor) {
      alert("Please select a valid doctor.");
      return;
    }

    // Get existing bills
    const savedBills =
      JSON.parse(localStorage.getItem("bills")) || [];

    // Create new bill
    const newBill = {
      id: `B${String(savedBills.length + 1).padStart(
        3,
        "0"
      )}`,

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

    // Save bill
    const updatedBills = [
      ...savedBills,
      newBill,
    ];

    localStorage.setItem(
      "bills",
      JSON.stringify(updatedBills)
    );

    alert("Bill created successfully!");

    navigate("/billing");
  };

  return (
    <div className="add-bill-page">

      {/* Header */}
      <div className="add-bill-header">

        <div>
          <h2>Create New Bill</h2>

          <p>
            Create a bill for a patient
          </p>
        </div>

      </div>

      {/* Form Card */}
      <div className="add-bill-card">

        <form onSubmit={handleSubmit}>

          {/* Patient and Doctor */}
          <div className="form-row">

            {/* Patient */}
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

            {/* Doctor */}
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

          {/* Consultation Fee */}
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

          {/* Additional Charges */}
          <div className="form-row">

            {/* Medicine */}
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

            {/* Tests */}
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

          {/* Other Charges */}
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

          {/* Total */}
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

          {/* Payment Status */}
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

          {/* Buttons */}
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