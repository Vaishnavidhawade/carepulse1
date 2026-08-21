import { Component, OnInit } from '@angular/core';
import { AppointmentService } from './appointment.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-appointment',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './appointment.component.html'
})
export class AppointmentComponent implements OnInit {

  appointments: any[] = [];

  constructor(private appointmentService: AppointmentService) {}

  ngOnInit(): void {
    this.loadAppointments();
  }

  loadAppointments(): void {
    this.appointmentService.getAppointments().subscribe({
      next: (data) => {
        this.appointments = data;
        console.log(data);
      },
      error: (error) => {
        console.error('Error loading appointments:', error);
      }
    });
  }
}