import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Billing.css";

function Billing() {
  const navigate = useNavigate();

  const [bills, setBills] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ==========================================
  // FETCH BILLS FROM SPRING BOOT
  // ==========================================

  const fetchBills = async () => {
    try {
      setLoading(true);
      setError("");

      console.log("Fetching bills from backend...");

      const response = await axios.get(
        "http://localhost:8080/api/bills"
      );

      console.log("Bills received:", response.data);

      setBills(response.data);
    } catch (err) {
      console.error("Error fetching bills:", err);

      setError(
        "Unable to load bills. Please make sure Spring Boot is running."
      );
    } finally {
      setLoading(false);
    }
  };

  // Fetch bills when page opens
  useEffect(() => {
    fetchBills();
  }, []);

  // ==========================================
  // SEARCH
  // ==========================================

  const filteredBills = bills.filter((bill) => {
    const patient = String(bill.patient || "").toLowerCase();
    const doctor = String(bill.doctor || "").toLowerCase();
    const id = String(bill.id || "").toLowerCase();

    return (
      patient.includes(search.toLowerCase()) ||
      doctor.includes(search.toLowerCase()) ||
      id.includes(search.toLowerCase())
    );
  });

  // ==========================================
  // MARK AS PAID
  // ==========================================

  const handleMarkPaid = async (id) => {
    const bill = bills.find(
      (item) => item.id === id
    );

    if (!bill) return;

    try {
      await axios.put(
        `http://localhost:8080/api/bills/${id}`,
        {
          ...bill,
          paymentStatus: "Paid",
        }
      );

      alert("Payment marked as Paid.");

      fetchBills();
    } catch (err) {
      console.error(
        "Error updating payment:",
        err
      );

      alert("Unable to update payment.");
    }
  };

  // ==========================================
  // DELETE BILL
  // ==========================================

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this bill?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await axios.delete(
        `http://localhost:8080/api/bills/${id}`
      );

      alert("Bill deleted successfully.");

      fetchBills();
    } catch (err) {
      console.error(
        "Error deleting bill:",
        err
      );

      alert("Unable to delete bill.");
    }
  };

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="billing-page">

        <div className="billing-header">
          <div>
            <h2>Billing & Payments</h2>
            <p>
              Manage patient bills and payments
            </p>
          </div>
        </div>

        <div
          style={{
            padding: "40px",
            textAlign: "center",
            fontSize: "18px",
          }}
        >
          Fetching bills...
        </div>

      </div>
    );
  }

  // ==========================================
  // PAGE
  // ==========================================

  return (
    <div className="billing-page">

      {/* HEADER */}

      <div className="billing-header">

        <div>
          <h2>Billing & Payments</h2>

          <p>
            Manage patient bills and payments
          </p>
        </div>

        <button
          className="add-bill-btn"
          onClick={() =>
            navigate("/billing/add")
          }
        >
          + Create Bill
        </button>

      </div>

      {/* ERROR */}

      {error && (
        <div
          style={{
            background: "#fee2e2",
            color: "#b91c1c",
            padding: "15px",
            marginBottom: "20px",
            borderRadius: "8px",
            fontWeight: "600",
          }}
        >
          {error}
        </div>
      )}

      {/* TOOLBAR */}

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

          <strong>
            {bills.length}
          </strong>

        </div>

      </div>

      {/* BILLING TABLE */}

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

              {filteredBills.length === 0 ? (

                <tr>

                  <td
                    colSpan="10"
                    className="no-bills"
                  >
                    No bills found.
                  </td>

                </tr>

              ) : (

                filteredBills.map((bill) => (

                  <tr key={bill.id}>

                    {/* BILL ID */}

                    <td>
                      <strong className="bill-id">
                        B
                        {String(
                          bill.id
                        ).padStart(3, "0")}
                      </strong>
                    </td>

                    {/* PATIENT */}

                    <td>

                      <div className="bill-person">

                        <div className="bill-avatar">
                          {String(
                            bill.patient || "?"
                          ).charAt(0)}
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

                    {/* DOCTOR */}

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

                    {/* CONSULTATION */}

                    <td>
                      ₹{bill.consultationFee || 0}
                    </td>

                    {/* MEDICINE */}

                    <td>
                      ₹{bill.medicineCharges || 0}
                    </td>

                    {/* TESTS */}

                    <td>
                      ₹{bill.testCharges || 0}
                    </td>

                    {/* OTHER */}

                    <td>
                      ₹{bill.otherCharges || 0}
                    </td>

                    {/* TOTAL */}

                    <td>

                      <strong className="bill-total">
                        ₹{bill.total || 0}
                      </strong>

                    </td>

                    {/* STATUS */}

                    <td>

                      <span
                        className={
                          bill.paymentStatus ===
                          "Paid"
                            ? "paid-status"
                            : "pending-status"
                        }
                      >
                        {bill.paymentStatus}
                      </span>

                    </td>

                    {/* ACTIONS */}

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
                            handleDelete(
                              bill.id
                            )
                          }
                        >
                          🗑️
                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default Billing;