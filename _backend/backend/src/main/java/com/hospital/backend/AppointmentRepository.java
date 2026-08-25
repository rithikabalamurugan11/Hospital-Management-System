package com.hospital.backend;

import org.springframework.data.jpa.repository.JpaRepository;

public interface AppointmentRepository
        extends JpaRepository<Appointment, Long> {

    boolean existsByDoctorIdAndDateAndTimeAndStatusNot(
            String doctorId,
            String date,
            String time,
            String status
    );

    boolean existsByPatientIdAndDateAndTimeAndStatusNot(
            String patientId,
            String date,
            String time,
            String status
    );
}