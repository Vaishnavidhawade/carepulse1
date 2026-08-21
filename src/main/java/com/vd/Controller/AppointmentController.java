package com.vd.Controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.vd.entity.Appointment;
import com.vd.repository.AppointmentRepository;

@RestController
@RequestMapping("/api/appointments")
@CrossOrigin(origins = "*")
public class AppointmentController {

    private AppointmentRepository appointmentRepository;

    public AppointmentController(
            AppointmentRepository appointmentRepository) {
        this.appointmentRepository = appointmentRepository;
    }

    // CREATE / BOOK
    @PostMapping
    public Appointment bookAppointment(
            @RequestBody Appointment appointment) {

        return appointmentRepository.save(appointment);
    }

    // READ ALL
    @GetMapping
    public List<Appointment> getAllAppointments() {

        return appointmentRepository.findAll();
    }

    // READ BY ID
    @GetMapping("/{id}")
    public Appointment getAppointmentById(
            @PathVariable Long id) {

        return appointmentRepository
                .findById(id)
                .orElse(null);
    }

    // UPDATE
    @PutMapping("/{id}")
    public Appointment updateAppointment(
            @PathVariable Long id,
            @RequestBody Appointment appointment) {

        Appointment existingAppointment =
                appointmentRepository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Appointment not found"));

        existingAppointment.setAppointmentDate(
                appointment.getAppointmentDate());

        existingAppointment.setAppointmentTime(
                appointment.getAppointmentTime());

        existingAppointment.setStatus(
                appointment.getStatus());

        existingAppointment.setDoctor(
                appointment.getDoctor());

        existingAppointment.setPatient(
                appointment.getPatient());

        return appointmentRepository.save(existingAppointment);
    }

    // DELETE
    @DeleteMapping("/{id}")
    public String deleteAppointment(
            @PathVariable Long id) {

        appointmentRepository.deleteById(id);

        return "Appointment deleted successfully";
    }
}