import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Dashboard from "./pages/dashboard/Dashboard";
import Patients from "./pages/patients/Patients";
import AddPatient from "./pages/patients/AddPatient";
import Doctors from "./pages/doctors/Doctors";
import AddDoctor from "./pages/doctors/AddDoctor";
import Appointment from "./pages/appointments/Appointments";
import AddAppointment from "./pages/appointments/AddAppointment";
import Billing from "./pages/billing/Billing";
import AddBill from "./pages/billing/AddBill";
import MedicalRecords from "./pages/medical-records/MedicalRecords";
import AddMedicalRecord from "./pages/medical-records/AddMedicalRecord";
import EditMedicalRecord from "./pages/medical-records/EditMedicalRecord";
import ViewMedicalRecord from "./pages/medical-records/ViewMedicalRecord";
import Settings from "./pages/settings/Settings";
import PatientView from "./pages/patients/PatientView";
import EditPatient from "./pages/patients/EditPatient";
import DoctorView from "./pages/doctors/DoctorView";
import EditDoctor from "./pages/doctors/EditDoctor";
import AppointmentView from "./pages/appointments/AppointmentView";
import EditAppointment from "./pages/appointments/EditAppointment";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Main Hospital Management System */}
        <Route element={<MainLayout />}>

          {/* Dashboard */}
          <Route path="/dashboard" element={<Dashboard />} />

          {/* Patients */}
          <Route path="/patients" element={<Patients />} />
          <Route path="/patients/add" element={<AddPatient />} />

          {/* Doctors */}
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/doctors/add" element={<AddDoctor />} />

          {/* Appointments */}
          <Route path="/appointments" element={<Appointment />} />

        </Route>

        {/* Redirect home page to dashboard */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/appointments/add" element={<AddAppointment />} />
        <Route path="/billing" element={<Billing />} />
        <Route path="/billing/add" element={<AddBill />} />
        <Route path="/medical-records" element={<MedicalRecords />} />
        <Route path="/medical-records/add" element={<AddMedicalRecord />} />
        <Route path="/medical-records/edit/:id" element={<EditMedicalRecord />} />
        <Route path="/medical-records/view/:id" element={<ViewMedicalRecord />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/patients/view/:id" element={<PatientView />} />
        <Route path="/patients/edit/:id" element={<EditPatient />} />
        <Route path="/doctors/view/:id" element={<DoctorView />} />
        <Route path="/doctors/edit/:id" element={<EditDoctor />} />
        <Route path="/appointments/view/:id" element={<AppointmentView />} />
        <Route path="/appointments/edit/:id" element={<EditAppointment />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;