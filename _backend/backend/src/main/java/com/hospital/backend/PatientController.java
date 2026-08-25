package com.hospital.backend;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/patients")
@CrossOrigin(origins = "*")
public class PatientController {

    private final PatientRepository patientRepository;

    public PatientController(PatientRepository patientRepository) {
        this.patientRepository = patientRepository;
    }

    // =========================
    // GET ALL PATIENTS
    // =========================
    @GetMapping
    public List<Patient> getAllPatients() {
        return patientRepository.findAll();
    }

    // =========================
    // GET PATIENT BY ID
    // =========================
    @GetMapping("/{id}")
    public Patient getPatientById(@PathVariable Long id) {
        return patientRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Patient not found"));
    }

    // =========================
    // ADD PATIENT
    // =========================
    @PostMapping
    public Patient addPatient(@RequestBody Patient patient) {

        patient.setStatus("Active");
        patient.setAgeFromDob();

        return patientRepository.save(patient);
    }

    // =========================
    // UPDATE PATIENT
    // =========================
    @PutMapping("/{id}")
    public Patient updatePatient(
            @PathVariable Long id,
            @RequestBody Patient patientDetails) {

        Patient patient = patientRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Patient not found"));

        patient.setName(patientDetails.getName());
        patient.setDob(patientDetails.getDob());
        patient.setGender(patientDetails.getGender());
        patient.setBloodGroup(patientDetails.getBloodGroup());
        patient.setPhone(patientDetails.getPhone());
        patient.setEmail(patientDetails.getEmail());
        patient.setAddress(patientDetails.getAddress());
        patient.setEmergencyContact(
                patientDetails.getEmergencyContact()
        );

        patient.setAgeFromDob();

        return patientRepository.save(patient);
    }

    // =========================
    // DELETE PATIENT
    // =========================
    @DeleteMapping("/{id}")
    public String deletePatient(@PathVariable Long id) {

        Patient patient = patientRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Patient not found"));

        patientRepository.delete(patient);

        return "Patient deleted successfully";
    }
}