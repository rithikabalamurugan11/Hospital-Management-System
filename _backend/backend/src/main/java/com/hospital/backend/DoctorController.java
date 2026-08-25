package com.hospital.backend;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/doctors")
@CrossOrigin(origins = "*")
public class DoctorController {

    private final DoctorRepository doctorRepository;

    public DoctorController(DoctorRepository doctorRepository) {
        this.doctorRepository = doctorRepository;
    }

    // =========================
    // GET ALL DOCTORS
    // =========================
    @GetMapping
    public List<Doctor> getAllDoctors() {
        return doctorRepository.findAll();
    }

    // =========================
    // GET DOCTOR BY ID
    // =========================
    @GetMapping("/{id}")
    public Doctor getDoctorById(@PathVariable Long id) {
        return doctorRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Doctor not found"));
    }

    // =========================
    // ADD DOCTOR
    // =========================
    @PostMapping
    public Doctor addDoctor(@RequestBody Doctor doctor) {

        doctor.setStatus("Active");

        return doctorRepository.save(doctor);
    }

    // =========================
    // UPDATE DOCTOR
    // =========================
    @PutMapping("/{id}")
    public Doctor updateDoctor(
            @PathVariable Long id,
            @RequestBody Doctor doctorDetails) {

        Doctor doctor = doctorRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Doctor not found"));

        doctor.setName(doctorDetails.getName());
        doctor.setSpecialization(doctorDetails.getSpecialization());
        doctor.setPhone(doctorDetails.getPhone());
        doctor.setEmail(doctorDetails.getEmail());
        doctor.setGender(doctorDetails.getGender());
        doctor.setExperience(doctorDetails.getExperience());
        doctor.setQualification(doctorDetails.getQualification());

        return doctorRepository.save(doctor);
    }

    // =========================
    // DELETE DOCTOR
    // =========================
    @DeleteMapping("/{id}")
    public String deleteDoctor(@PathVariable Long id) {

        Doctor doctor = doctorRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Doctor not found"));

        doctorRepository.delete(doctor);

        return "Doctor deleted successfully";
    }
}
