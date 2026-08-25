package com.hospital.backend;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/medical-records")
@CrossOrigin(origins = "http://localhost:5173")
public class MedicalRecordController {

    @Autowired
    private MedicalRecordRepository medicalRecordRepository;

    // Get all medical records
    @GetMapping
    public List<MedicalRecord> getAllMedicalRecords() {
        return medicalRecordRepository.findAll();
    }

    // Get medical record by ID
    @GetMapping("/{id}")
    public Optional<MedicalRecord> getMedicalRecordById(
            @PathVariable Long id) {

        return medicalRecordRepository.findById(id);
    }

    // Add medical record
    @PostMapping
    public MedicalRecord createMedicalRecord(
            @RequestBody MedicalRecord medicalRecord) {

        return medicalRecordRepository.save(medicalRecord);
    }

    // Update medical record
    @PutMapping("/{id}")
    public MedicalRecord updateMedicalRecord(
            @PathVariable Long id,
            @RequestBody MedicalRecord updatedRecord) {

        return medicalRecordRepository.findById(id)
                .map(record -> {

                    record.setPatient(updatedRecord.getPatient());
                    record.setPatientId(updatedRecord.getPatientId());
                    record.setDoctor(updatedRecord.getDoctor());
                    record.setDoctorId(updatedRecord.getDoctorId());
                    record.setDiagnosis(updatedRecord.getDiagnosis());
                    record.setSymptoms(updatedRecord.getSymptoms());
                    record.setTreatment(updatedRecord.getTreatment());
                    record.setPrescription(updatedRecord.getPrescription());
                    record.setDate(updatedRecord.getDate());
                    record.setNotes(updatedRecord.getNotes());

                    return medicalRecordRepository.save(record);
                })
                .orElseThrow(() ->
                        new RuntimeException(
                                "Medical record not found with id: " + id
                        ));
    }

    // Delete medical record
    @DeleteMapping("/{id}")
    public void deleteMedicalRecord(
            @PathVariable Long id) {

        medicalRecordRepository.deleteById(id);
    }
}