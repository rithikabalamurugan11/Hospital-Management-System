import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [bills, setBills] = useState([]);

  // Load latest data from localStorage
  const loadDashboardData = () => {
    const savedPatients =
      JSON.parse(localStorage.getItem("patients")) || [];

    const savedDoctors =
      JSON.parse(localStorage.getItem("doctors")) || [];

    const savedAppointments =
      JSON.parse(localStorage.getItem("appointments")) || [];

    const savedBills =
      JSON.parse(localStorage.getItem("bills")) || [];

    setPatients(savedPatients);
    setDoctors(savedDoctors);
    setAppointments(savedAppointments);
    setBills(savedBills);
  };

  // Load data when Dashboard opens
  useEffect(() => {
    loadDashboardData();
  }, []);

  // Reload data whenever user comes back to Dashboard
  useEffect(() => {
    const handleFocus = () => {
      loadDashboardData();
    };

    window.addEventListener("focus", handleFocus);

    return () => {
      window.removeEventListener("focus", handleFocus);
    };
  }, []);

  // Today's date
  const today = new Date();

  const todayDate = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, "0")}-${String(
    today.getDate()
  ).padStart(2, "0")}`;

  // Today's appointments
  const todayAppointments = appointments.filter(
    (appointment) =>
      appointment.date === todayDate &&
      appointment.status !== "Cancelled"
  );

  // Total revenue from paid bills
  const totalRevenue = bills
    .filter(
      (bill) => bill.paymentStatus === "Paid"
    )
    .reduce(
      (total, bill) =>
        total + Number(bill.total || 0),
      0
    );

  // Pending amount
  const pendingAmount = bills
    .filter(
      (bill) => bill.paymentStatus === "Pending"
    )
    .reduce(
      (total, bill) =>
        total + Number(bill.total || 0),
      0
    );

  // Currency format
  const formatCurrency = (amount) => {
    return `₹${amount.toLocaleString("en-IN")}`;
  };

  // Month names
  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  // Appointment statistics
  const appointmentData = monthNames.map(
    (month, index) => {
      const count = appointments.filter(
        (appointment) => {
          if (!appointment.date) {
            return false;
          }

          const appointmentDate =
            new Date(appointment.date);

          return (
            appointmentDate.getMonth() === index &&
            appointmentDate.getFullYear() ===
              today.getFullYear()
          );
        }
      ).length;

      return {
        month,
        appointments: count,
      };
    }
  );

  // Recent appointments
  const recentAppointments = [...appointments]
    .reverse()
    .slice(0, 5);

  // Recent patients
  const recentPatients = [...patients]
    .reverse()
    .slice(0, 5);

  // Doctors
  const recentDoctors = doctors.slice(0, 5);

  // Paid bills
  const paidBills = bills.filter(
    (bill) =>
      bill.paymentStatus === "Paid"
  );

  return (
    <div className="dashboard">

      {/* =========================
          PAGE HEADING
      ========================= */}

      <div className="dashboard-heading">

        <div>
          <h2>Dashboard</h2>

          <p>
            Overview of your hospital activities
          </p>
        </div>

        <button
          className="primary-btn"
          onClick={() =>
            navigate("/appointments/add")
          }
        >
          + New Appointment
        </button>

      </div>

      {/* =========================
          STATISTICS CARDS
      ========================= */}

      <div className="stats-grid">

        {/* Total Patients */}
        <div className="stat-card">

          <div className="stat-top">

            <div className="stat-icon">
              👤
            </div>

          </div>

          <h3>{patients.length}</h3>

          <p>Total Patients</p>

        </div>

        {/* Total Doctors */}
        <div className="stat-card">

          <div className="stat-top">

            <div className="stat-icon">
              👨‍⚕️
            </div>

          </div>

          <h3>{doctors.length}</h3>

          <p>Total Doctors</p>

        </div>

        {/* Total Appointments */}
        <div className="stat-card">

          <div className="stat-top">

            <div className="stat-icon">
              📅
            </div>

          </div>

          <h3>{appointments.length}</h3>

          <p>Total Appointments</p>

        </div>

        {/* Total Revenue */}
        <div className="stat-card">

          <div className="stat-top">

            <div className="stat-icon">
              💰
            </div>

          </div>

          <h3>
            {formatCurrency(totalRevenue)}
          </h3>

          <p>Total Revenue</p>

        </div>

      </div>

      {/* =========================
          TODAY'S APPOINTMENTS
      ========================= */}

      <div className="dashboard-card today-card">

        <div className="card-header">

          <div>
            <h3>
              Today's Appointments
            </h3>

            <p>
              Appointments scheduled for today
            </p>
          </div>

          <strong className="today-count">
            {todayAppointments.length}
          </strong>

        </div>

        {todayAppointments.length > 0 ? (

          <div className="today-appointments">

            {todayAppointments.map(
              (appointment) => (

                <div
                  className="today-appointment"
                  key={appointment.id}
                >

                  <div className="appointment-info">

                    <div className="patient-avatar">
                      {appointment.patient
                        ? appointment.patient.charAt(0)
                        : "P"}
                    </div>

                    <div>

                      <strong>
                        {appointment.patient}
                      </strong>

                      <small>
                        {appointment.doctor}
                      </small>

                    </div>

                  </div>

                  <div className="appointment-time">

                    <strong>
                      {appointment.time}
                    </strong>

                    <small>
                      {appointment.reason}
                    </small>

                  </div>

                  <span
                    className={`status ${
                      appointment.status
                        .toLowerCase()
                        .replace(" ", "-")
                    }`}
                  >
                    {appointment.status}
                  </span>

                </div>

              )
            )}

          </div>

        ) : (

          <div className="empty-message">
            No appointments scheduled for today.
          </div>

        )}

      </div>

      {/* =========================
          CHART + QUICK ACTIONS
      ========================= */}

      <div className="dashboard-grid">

        {/* Appointment Chart */}

        <div className="dashboard-card chart-card">

          <div className="card-header">

            <div>

              <h3>
                Appointment Statistics
              </h3>

              <p>
                Monthly appointment overview
              </p>

            </div>

          </div>

          <div className="chart-container">

            <ResponsiveContainer
              width="100%"
              height={300}
            >

              <BarChart
                data={appointmentData}
              >

                <CartesianGrid
                  strokeDasharray="3 3"
                />

                <XAxis
                  dataKey="month"
                />

                <YAxis
                  allowDecimals={false}
                />

                <Tooltip />

                <Bar
                  dataKey="appointments"
                  fill="#0f766e"
                  radius={[
                    5,
                    5,
                    0,
                    0,
                  ]}
                />

              </BarChart>

            </ResponsiveContainer>

          </div>

        </div>

        {/* Quick Actions */}

        <div className="dashboard-card">

          <div className="card-header">

            <div>

              <h3>
                Quick Actions
              </h3>

              <p>
                Frequently used actions
              </p>

            </div>

          </div>

          <div className="quick-actions">

            <button
              onClick={() =>
                navigate("/patients/add")
              }
            >

              <span>👤</span>

              <div>

                <strong>
                  Add Patient
                </strong>

                <small>
                  Register a new patient
                </small>

              </div>

            </button>

            <button
              onClick={() =>
                navigate("/doctors/add")
              }
            >

              <span>👨‍⚕️</span>

              <div>

                <strong>
                  Add Doctor
                </strong>

                <small>
                  Register a new doctor
                </small>

              </div>

            </button>

            <button
              onClick={() =>
                navigate("/appointments/add")
              }
            >

              <span>📅</span>

              <div>

                <strong>
                  Book Appointment
                </strong>

                <small>
                  Schedule an appointment
                </small>

              </div>

            </button>

            <button
              onClick={() =>
                navigate("/billing/add")
              }
            >

              <span>💰</span>

              <div>

                <strong>
                  Create Bill
                </strong>

                <small>
                  Create a patient bill
                </small>

              </div>

            </button>

          </div>

        </div>

      </div>

      {/* =========================
          RECENT APPOINTMENTS
      ========================= */}

      <div className="dashboard-card appointments-card">

        <div className="card-header">

          <div>

            <h3>
              Recent Appointments
            </h3>

            <p>
              Latest hospital appointments
            </p>

          </div>

          <button
            className="view-all-btn"
            onClick={() =>
              navigate("/appointments")
            }
          >
            View All
          </button>

        </div>

        <div className="table-container">

          <table>

            <thead>

              <tr>

                <th>
                  Patient
                </th>

                <th>
                  Doctor
                </th>

                <th>
                  Date
                </th>

                <th>
                  Time
                </th>

                <th>
                  Status
                </th>

              </tr>

            </thead>

            <tbody>

              {recentAppointments.length > 0 ? (

                recentAppointments.map(
                  (appointment) => (

                    <tr
                      key={appointment.id}
                    >

                      <td>

                        <div className="patient-name">

                          <div className="patient-avatar">

                            {appointment.patient
                              ? appointment.patient.charAt(0)
                              : "P"}

                          </div>

                          {appointment.patient}

                        </div>

                      </td>

                      <td>
                        {appointment.doctor}
                      </td>

                      <td>
                        {appointment.date}
                      </td>

                      <td>
                        {appointment.time}
                      </td>

                      <td>

                        <span
                          className={`status ${
                            appointment.status
                              .toLowerCase()
                              .replace(
                                " ",
                                "-"
                              )
                          }`}
                        >

                          {appointment.status}

                        </span>

                      </td>

                    </tr>

                  )
                )

              ) : (

                <tr>

                  <td
                    colSpan="5"
                    className="empty-table"
                  >
                    No appointments found.
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

      {/* =========================
          RECENT PATIENTS + DOCTORS
      ========================= */}

      <div className="dashboard-grid">

        {/* Recent Patients */}

        <div className="dashboard-card">

          <div className="card-header">

            <div>

              <h3>
                Recent Patients
              </h3>

              <p>
                Recently registered patients
              </p>

            </div>

            <button
              className="view-all-btn"
              onClick={() =>
                navigate("/patients")
              }
            >
              View All
            </button>

          </div>

          <div className="dashboard-list">

            {recentPatients.length > 0 ? (

              recentPatients.map(
                (patient) => (

                  <div
                    className="dashboard-list-item"
                    key={patient.id}
                  >

                    <div className="list-person">

                      <div className="patient-avatar">

                        {patient.name
                          ? patient.name.charAt(0)
                          : "P"}

                      </div>

                      <div>

                        <strong>
                          {patient.name}
                        </strong>

                        <small>
                          {patient.id} •{" "}
                          {patient.gender}
                        </small>

                      </div>

                    </div>

                    <span className="active-status">
                      {patient.status}
                    </span>

                  </div>

                )
              )

            ) : (

              <div className="empty-message">
                No patients found.
              </div>

            )}

          </div>

        </div>

        {/* Doctors */}

        <div className="dashboard-card">

          <div className="card-header">

            <div>

              <h3>
                Doctors
              </h3>

              <p>
                Hospital doctors
              </p>

            </div>

            <button
              className="view-all-btn"
              onClick={() =>
                navigate("/doctors")
              }
            >
              View All
            </button>

          </div>

          <div className="dashboard-list">

            {recentDoctors.length > 0 ? (

              recentDoctors.map(
                (doctor) => (

                  <div
                    className="dashboard-list-item"
                    key={doctor.id}
                  >

                    <div className="list-person">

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
                          {doctor.specialization}
                        </small>

                      </div>

                    </div>

                    <span className="doctor-status">
                      {doctor.status}
                    </span>

                  </div>

                )
              )

            ) : (

              <div className="empty-message">
                No doctors found.
              </div>

            )}

          </div>

        </div>

      </div>

      {/* =========================
          BILLING SUMMARY
      ========================= */}

      <div className="dashboard-card">

        <div className="card-header">

          <div>

            <h3>
              Billing & Payment Summary
            </h3>

            <p>
              Overview of hospital payments
            </p>

          </div>

          <button
            className="view-all-btn"
            onClick={() =>
              navigate("/billing")
            }
          >
            View All
          </button>

        </div>

        <div className="billing-summary-grid">

          {/* Revenue */}

          <div className="billing-summary-item">

            <span className="summary-icon">
              💰
            </span>

            <div>

              <small>
                Total Revenue
              </small>

              <strong>
                {formatCurrency(
                  totalRevenue
                )}
              </strong>

            </div>

          </div>

          {/* Total Bills */}

          <div className="billing-summary-item">

            <span className="summary-icon">
              🧾
            </span>

            <div>

              <small>
                Total Bills
              </small>

              <strong>
                {bills.length}
              </strong>

            </div>

          </div>

          {/* Paid Bills */}

          <div className="billing-summary-item">

            <span className="summary-icon">
              ✅
            </span>

            <div>

              <small>
                Paid Bills
              </small>

              <strong>
                {paidBills.length}
              </strong>

            </div>

          </div>

          {/* Pending */}

          <div className="billing-summary-item">

            <span className="summary-icon">
              ⏳
            </span>

            <div>

              <small>
                Pending Amount
              </small>

              <strong>
                {formatCurrency(
                  pendingAmount
                )}
              </strong>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;