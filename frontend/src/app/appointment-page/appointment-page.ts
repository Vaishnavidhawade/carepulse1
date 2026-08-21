import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Component, OnInit } from '@angular/core';

import { AppointmentService } from '../appointment/appointment.service';
import { PatientService } from '../patient/patient.service';
import { DoctorService } from '../doctor/doctor.service';

@Component({
  selector: 'app-appointment-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './appointment-page.html',
  styleUrl: './appointment-page.css'
})
export class AppointmentComponent implements OnInit {

  appointments: any[] = [];
  patients: any[] = [];
  doctors: any[] = [];

  appointment = {
    appointmentDate: '',
    appointmentTime: '',
    status: 'BOOKED',
    patient: null as any,
    doctor: null as any
  };

  constructor(
    private appointmentService: AppointmentService,
    private patientService: PatientService,
    private doctorService: DoctorService
  ) {}

  ngOnInit(): void {
    this.loadAppointments();
    this.loadPatients();
    this.loadDoctors();
  }

  // LOAD APPOINTMENTS
  loadAppointments(): void {
    this.appointmentService.getAppointments().subscribe({
      next: (data: any[]) => {
        console.log('Appointments:', data);
        this.appointments = data;
      },
      error: (error: any) => {
        console.error('Error loading appointments:', error);
      }
    });
  }

  // LOAD PATIENTS
  loadPatients(): void {
    this.patientService.getPatients().subscribe({
      next: (data: any[]) => {
        console.log('Patients:', data);
        this.patients = data;
      },
      error: (error: any) => {
        console.error('Error loading patients:', error);
      }
    });
  }

  // LOAD DOCTORS
  loadDoctors(): void {
    this.doctorService.getDoctors().subscribe({
      next: (data: any[]) => {
        console.log('Doctors:', data);
        this.doctors = data;
      },
      error: (error: any) => {
        console.error('Error loading doctors:', error);
      }
    });
  }

  // BOOK APPOINTMENT
  addAppointment(): void {

    if (
      !this.appointment.appointmentDate ||
      !this.appointment.appointmentTime ||
      !this.appointment.patient ||
      !this.appointment.doctor
    ) {
      alert('Please fill all appointment details');
      return;
    }

    this.appointmentService
      .addAppointment(this.appointment)
      .subscribe({

        next: (data: any) => {

          console.log('Appointment added:', data);

          this.appointments.push(data);

          this.appointment = {
            appointmentDate: '',
            appointmentTime: '',
            status: 'BOOKED',
            patient: null,
            doctor: null
          };

          alert('Appointment booked successfully!');
        },

        error: (error: any) => {
          console.error('Error adding appointment:', error);
          alert('Error booking appointment');
        }
      });
  }

  // EDIT
  editAppointment(appointment: any): void {

    const newStatus = prompt(
      'Enter status:',
      appointment.status
    );

    if (newStatus) {

      const updatedAppointment = {
        appointmentDate: appointment.appointmentDate,
        appointmentTime: appointment.appointmentTime,
        status: newStatus,
        patient: appointment.patient,
        doctor: appointment.doctor
      };

      this.appointmentService
        .updateAppointment(
          appointment.id,
          updatedAppointment
        )
        .subscribe({

          next: () => {
            this.loadAppointments();
          },

          error: (error: any) => {
            console.error(
              'Error updating appointment:',
              error
            );
          }
        });
    }
  }

  // DELETE
  deleteAppointment(id: number): void {

    if (
      confirm(
        'Are you sure you want to delete this appointment?'
      )
    ) {

      this.appointmentService
        .deleteAppointment(id)
        .subscribe({

          next: () => {

            this.appointments =
              this.appointments.filter(
                appointment =>
                  appointment.id !== id
              );
          },

          error: (error: any) => {
            console.error(
              'Error deleting appointment:',
              error
            );
          }
        });
    }
  }
}