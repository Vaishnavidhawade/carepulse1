import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppointmentService } from './appointment.service';

@Component({
  selector: 'app-appointment',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Appointment Management</h2>

    <table border="1">
      <thead>
        <tr>
          <th>ID</th>
          <th>Date & Time</th>
          <th>Patient</th>
          <th>Doctor</th>
          <th>Status</th>
        </tr>
      </thead>

      <tbody>
        <tr *ngFor="let appointment of appointments">
          <td>{{ appointment.id }}</td>
          <td>
            {{ appointment.appointmentDate }}
            {{ appointment.appointmentTime }}
          </td>
          <td>{{ appointment.patient?.name || 'Not Assigned' }}</td>
          <td>{{ appointment.doctor?.name || 'Not Assigned' }}</td>
          <td>{{ appointment.status }}</td>
        </tr>
      </tbody>
    </table>
  `
  
})
export class AppointmentComponent implements OnInit {

  appointments: any[] = [];

  constructor(private appointmentService: AppointmentService) {}

  ngOnInit(): void {
    this.appointmentService.getAppointments().subscribe({
      next: (data) => {
        console.log('Appointments:', data);
        this.appointments = data;
      },
      error: (error) => {
        console.error('Error loading appointments:', error);
      }
    });
  }
}