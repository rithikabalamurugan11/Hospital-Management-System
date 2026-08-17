import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Billing.css";

function Billing() {
  const navigate = useNavigate();

  const defaultBills = [
    {
      id: "B001",
      patient: "Rithika B",
      patientId: "P001",
      doctor: "Dr. Priya Sharma",
      doctorId: "D001",
      consultationFee: 800,
      medicineCharges: 300,
      testCharges: 500,
      otherCharges: 0,
      total: 1600,
      paymentStatus: "Paid",
    },
    {
      id: "B002",
      patient: "Arun Kumar",
      patientId: "P002",
      doctor: "Dr. Arun Kumar",
      doctorId: "D002",
      consultationFee: 700,
      medicineCharges: 200,
      testCharges: 0,
      otherCharges: 100,
      total: 1000,
      paymentStatus: "Pending",
    },
  ];

  const [bills, setBills] = useState(() => {
    const savedBills = localStorage.getItem("bills");

    if (savedBills) {
      return JSON.parse(savedBills);
    }

    localStorage.setItem(
      "bills",
      JSON.stringify(defaultBills)
    );

    return defaultBills;
  });

  const [search, setSearch] = useState("");

  const filteredBills = bills.filter(
    (bill) =>
      bill.patient
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      bill.doctor
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      bill.id
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  const handleMarkPaid = (id) => {
    const updatedBills = bills.map((bill) =>
      bill.id === id
        ? {
            ...bill,
            paymentStatus: "Paid",
          }
        : bill
    );

    setBills(updatedBills);

    localStorage.setItem(
      "bills",
      JSON.stringify(updatedBills)
    );

    alert("Payment marked as Paid.");
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this bill?"
    );

    if (!confirmDelete) {
      return;
    }

    const updatedBills = bills.filter(
      (bill) => bill.id !== id
    );

    setBills(updatedBills);

    localStorage.setItem(
      "bills",
      JSON.stringify(updatedBills)
    );
  };

  return (
    <div className="billing-page">

      {/* Header */}
      <div className="billing-header">

        <div>
          <h2>Billing & Payments</h2>
          <p>Manage patient bills and payments</p>
        </div>

        <button
          className="add-bill-btn"
          onClick={() => navigate("/billing/add")}
        >
          + Create Bill
        </button>

      </div>

      {/* Toolbar */}
      <div className="billing-toolbar">

        <div className="search-box">

          <span>🔍</span>

          <input
            type="text"
            placeholder="Search by patient, doctor or bill ID..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

        </div>

        <div className="bill-count">
          Total Bills:{" "}
          <strong>{bills.length}</strong>
        </div>

      </div>

      {/* Billing Table */}
      <div className="billing-card">

        <div className="table-wrapper">

          <table className="billing-table">

            <thead>
              <tr>
                <th>Bill ID</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Consultation</th>
                <th>Medicine</th>
                <th>Tests</th>
                <th>Other</th>
                <th>Total</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {filteredBills.length > 0 ? (

                filteredBills.map((bill) => (

                  <tr key={bill.id}>

                    {/* Bill ID */}
                    <td>
                      <strong className="bill-id">
                        {bill.id}
                      </strong>
                    </td>

                    {/* Patient */}
                    <td>
                      <div className="bill-person">

                        <div className="bill-avatar">
                          {bill.patient.charAt(0)}
                        </div>

                        <div>
                          <strong>
                            {bill.patient}
                          </strong>

                          <small>
                            {bill.patientId}
                          </small>
                        </div>

                      </div>
                    </td>

                    {/* Doctor */}
                    <td>
                      <div>
                        <strong>
                          {bill.doctor}
                        </strong>

                        <small>
                          {bill.doctorId}
                        </small>
                      </div>
                    </td>

                    {/* Consultation */}
                    <td>
                      ₹{bill.consultationFee}
                    </td>

                    {/* Medicine */}
                    <td>
                      ₹{bill.medicineCharges}
                    </td>

                    {/* Tests */}
                    <td>
                      ₹{bill.testCharges}
                    </td>

                    {/* Other */}
                    <td>
                      ₹{bill.otherCharges}
                    </td>

                    {/* Total */}
                    <td>
                      <strong className="bill-total">
                        ₹{bill.total}
                      </strong>
                    </td>

                    {/* Status */}
                    <td>

                      <span
                        className={
                          bill.paymentStatus === "Paid"
                            ? "paid-status"
                            : "pending-status"
                        }
                      >
                        {bill.paymentStatus}
                      </span>

                    </td>

                    {/* Actions */}
                    <td>

                      <div className="bill-actions">

                        {bill.paymentStatus ===
                          "Pending" && (
                          <button
                            className="pay-btn"
                            onClick={() =>
                              handleMarkPaid(
                                bill.id
                              )
                            }
                          >
                            Mark Paid
                          </button>
                        )}

                        <button
                          className="delete-bill-btn"
                          onClick={() =>
                            handleDelete(bill.id)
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
                    colSpan="10"
                    className="no-bills"
                  >
                    No bills found.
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

export default Billing;