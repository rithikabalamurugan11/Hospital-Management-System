package com.hospital.backend;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/bills")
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
public class BillController {

    private final BillRepository billRepository;

    public BillController(BillRepository billRepository) {
        this.billRepository = billRepository;
    }

    // ==============================
    // GET ALL BILLS
    // ==============================

    @GetMapping
    public List<Bill> getAllBills() {
        return billRepository.findAll();
    }

    // ==============================
    // GET BILL BY ID
    // ==============================

    @GetMapping("/{id}")
    public ResponseEntity<?> getBillById(@PathVariable Long id) {

        return billRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElseGet(() ->
                        ResponseEntity.notFound().build()
                );
    }

    // ==============================
    // CREATE BILL
    // ==============================

    @PostMapping
    public ResponseEntity<?> createBill(@RequestBody Bill bill) {

        // Calculate total automatically
        double consultationFee =
                bill.getConsultationFee() != null
                        ? bill.getConsultationFee()
                        : 0;

        double medicineCharges =
                bill.getMedicineCharges() != null
                        ? bill.getMedicineCharges()
                        : 0;

        double testCharges =
                bill.getTestCharges() != null
                        ? bill.getTestCharges()
                        : 0;

        double otherCharges =
                bill.getOtherCharges() != null
                        ? bill.getOtherCharges()
                        : 0;

        double total =
                consultationFee
                        + medicineCharges
                        + testCharges
                        + otherCharges;

        bill.setTotal(total);

        // Default payment status
        if (bill.getPaymentStatus() == null ||
                bill.getPaymentStatus().trim().isEmpty()) {

            bill.setPaymentStatus("Pending");
        }

        Bill savedBill = billRepository.save(bill);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(savedBill);
    }

    // ==============================
    // UPDATE BILL
    // ==============================

    @PutMapping("/{id}")
    public ResponseEntity<?> updateBill(
            @PathVariable Long id,
            @RequestBody Bill updatedBill) {

        return billRepository.findById(id)
                .map(existingBill -> {

                    existingBill.setPatient(
                            updatedBill.getPatient()
                    );

                    existingBill.setPatientId(
                            updatedBill.getPatientId()
                    );

                    existingBill.setDoctor(
                            updatedBill.getDoctor()
                    );

                    existingBill.setDoctorId(
                            updatedBill.getDoctorId()
                    );

                    existingBill.setConsultationFee(
                            updatedBill.getConsultationFee()
                    );

                    existingBill.setMedicineCharges(
                            updatedBill.getMedicineCharges()
                    );

                    existingBill.setTestCharges(
                            updatedBill.getTestCharges()
                    );

                    existingBill.setOtherCharges(
                            updatedBill.getOtherCharges()
                    );

                    // Calculate total
                    double consultation =
                            updatedBill.getConsultationFee() != null
                                    ? updatedBill.getConsultationFee()
                                    : 0;

                    double medicine =
                            updatedBill.getMedicineCharges() != null
                                    ? updatedBill.getMedicineCharges()
                                    : 0;

                    double tests =
                            updatedBill.getTestCharges() != null
                                    ? updatedBill.getTestCharges()
                                    : 0;

                    double other =
                            updatedBill.getOtherCharges() != null
                                    ? updatedBill.getOtherCharges()
                                    : 0;

                    existingBill.setTotal(
                            consultation + medicine + tests + other
                    );

                    existingBill.setPaymentStatus(
                            updatedBill.getPaymentStatus()
                    );

                    Bill savedBill =
                            billRepository.save(existingBill);

                    return ResponseEntity.ok(savedBill);
                })
                .orElseGet(() ->
                        ResponseEntity.notFound().build()
                );
    }

    // ==============================
    // DELETE BILL
    // ==============================

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteBill(
            @PathVariable Long id) {

        if (!billRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        billRepository.deleteById(id);

        return ResponseEntity.ok(
                Map.of(
                        "message",
                        "Bill deleted successfully"
                )
        );
    }
}