package com.hospital.backend;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/appointments")
@CrossOrigin(
        origins = {
                "http://localhost:5173",
                "http://localhost:5174",
                "http://127.0.0.1:5173",
                "http://127.0.0.1:5174"
        },
        methods = {
                RequestMethod.GET,
                RequestMethod.POST,
                RequestMethod.PUT,
                RequestMethod.DELETE,
                RequestMethod.OPTIONS
        }
)
public class AppointmentController {

    private final AppointmentRepository appointmentRepository;

    public AppointmentController(
            AppointmentRepository appointmentRepository) {

        this.appointmentRepository = appointmentRepository;
    }

    // ==========================================
    // GET ALL APPOINTMENTS
    // ==========================================

    @GetMapping
    public List<Appointment> getAllAppointments() {

        return appointmentRepository.findAll();
    }

    // ==========================================
    // GET APPOINTMENT BY ID
    // ==========================================

    @GetMapping("/{id}")
    public ResponseEntity<?> getAppointmentById(
            @PathVariable Long id) {

        return appointmentRepository
                .findById(id)
                .map(ResponseEntity::ok)
                .orElseGet(() ->
                        ResponseEntity.notFound().build()
                );
    }

    // ==========================================
    // CREATE APPOINTMENT
    // ==========================================

    @PostMapping
    public ResponseEntity<?> createAppointment(
            @RequestBody Appointment appointment) {

        // Default status
        if (appointment.getStatus() == null ||
                appointment.getStatus().trim().isEmpty()) {

            appointment.setStatus("Scheduled");
        }

        // ==========================================
        // DOCTOR DOUBLE BOOKING CHECK
        // ==========================================

        boolean doctorBooked =
                appointmentRepository
                        .existsByDoctorIdAndDateAndTimeAndStatusNot(
                                appointment.getDoctorId(),
                                appointment.getDate(),
                                appointment.getTime(),
                                "Cancelled"
                        );

        if (doctorBooked) {

            Map<String, String> response =
                    new HashMap<>();

            response.put(
                    "message",
                    appointment.getDoctor()
                            + " already has an appointment at the selected date and time. Please choose another time."
            );

            return ResponseEntity
                    .status(HttpStatus.CONFLICT)
                    .body(response);
        }

        // ==========================================
        // PATIENT DOUBLE BOOKING CHECK
        // ==========================================

        boolean patientBooked =
                appointmentRepository
                        .existsByPatientIdAndDateAndTimeAndStatusNot(
                                appointment.getPatientId(),
                                appointment.getDate(),
                                appointment.getTime(),
                                "Cancelled"
                        );

        if (patientBooked) {

            Map<String, String> response =
                    new HashMap<>();

            response.put(
                    "message",
                    appointment.getPatient()
                            + " already has an appointment at the selected date and time. Please choose another time."
            );

            return ResponseEntity
                    .status(HttpStatus.CONFLICT)
                    .body(response);
        }

        // ==========================================
        // SAVE APPOINTMENT TO DATABASE
        // ==========================================

        Appointment savedAppointment =
                appointmentRepository.save(appointment);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(savedAppointment);
    }

    // ==========================================
    // UPDATE APPOINTMENT
    // ==========================================

    @PutMapping("/{id}")
    public ResponseEntity<?> updateAppointment(
            @PathVariable Long id,
            @RequestBody Appointment updatedAppointment) {

        return appointmentRepository
                .findById(id)
                .map(existingAppointment -> {

                    existingAppointment.setPatientId(
                            updatedAppointment.getPatientId()
                    );

                    existingAppointment.setPatient(
                            updatedAppointment.getPatient()
                    );

                    existingAppointment.setDoctorId(
                            updatedAppointment.getDoctorId()
                    );

                    existingAppointment.setDoctor(
                            updatedAppointment.getDoctor()
                    );

                    existingAppointment.setDate(
                            updatedAppointment.getDate()
                    );

                    existingAppointment.setTime(
                            updatedAppointment.getTime()
                    );

                    existingAppointment.setReason(
                            updatedAppointment.getReason()
                    );

                    existingAppointment.setStatus(
                            updatedAppointment.getStatus()
                    );

                    Appointment savedAppointment =
                            appointmentRepository.save(
                                    existingAppointment
                            );

                    return ResponseEntity.ok(
                            savedAppointment
                    );
                })
                .orElseGet(() ->
                        ResponseEntity.notFound().build()
                );
    }

    // ==========================================
    // DELETE APPOINTMENT
    // ==========================================

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteAppointment(
            @PathVariable Long id) {

        if (!appointmentRepository.existsById(id)) {

            return ResponseEntity.notFound().build();
        }

        appointmentRepository.deleteById(id);

        return ResponseEntity.ok(
                Map.of(
                        "message",
                        "Appointment deleted successfully"
                )
        );
    }
}