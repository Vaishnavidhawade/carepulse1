import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

import { PatientService } from '../patient/patient.service';
import { DoctorService } from '../doctor/doctor.service';
import { AppointmentService } from '../appointment/appointment.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent implements OnInit {

  patientCount = 0;
  doctorCount = 0;
  appointmentCount = 0;

  constructor(
    private patientService: PatientService,
    private doctorService: DoctorService,
    private appointmentService: AppointmentService
  ) {}

  ngOnInit(): void {

    this.patientService.getPatients().subscribe({
      next: (data: any[]) => {
        this.patientCount = data.length;
        console.log('Patient Count:', this.patientCount);
      },
      error: (error: any) => {
        console.error('Patient count error:', error);
      }
    });

    this.doctorService.getDoctors().subscribe({
      next: (data: any[]) => {
        this.doctorCount = data.length;
        console.log('Doctor Count:', this.doctorCount);
      },
      error: (error: any) => {
        console.error('Doctor count error:', error);
      }
    });

    this.appointmentService.getAppointments().subscribe({
      next: (data: any[]) => {
        this.appointmentCount = data.length;
        console.log('Appointment Count:', this.appointmentCount);
      },
      error: (error: any) => {
        console.error('Appointment count error:', error);
      }
    });
  }
}