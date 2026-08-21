import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Component, OnInit } from '@angular/core';
import { DoctorService } from './doctor.service';

@Component({
  selector: 'app-doctor',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './doctor.html',
  styleUrl: './doctor.css'
})
export class DoctorComponent implements OnInit {

  doctors: any[] = [];

  doctor = {
    name: '',
    specialization: '',
    email: '',
    phone: ''
  };

  constructor(private doctorService: DoctorService) {}

  ngOnInit(): void {
    this.loadDoctors();
  }

  // READ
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

  // CREATE
  addDoctor(): void {
    this.doctorService.addDoctor(this.doctor).subscribe({
      next: (data: any) => {

        console.log('Doctor added:', data);

        this.doctors.push(data);

        this.doctor = {
          name: '',
          specialization: '',
          email: '',
          phone: ''
        };
      },

      error: (error: any) => {
        console.error('Error adding doctor:', error);
      }
    });
  }

  // UPDATE
  editDoctor(d: any): void {

    const updatedName = prompt(
      'Enter doctor name:',
      d.name
    );

    const updatedSpecialization = prompt(
      'Enter specialization:',
      d.specialization
    );

    const updatedEmail = prompt(
      'Enter email:',
      d.email
    );

    const updatedPhone = prompt(
      'Enter phone:',
      d.phone
    );

    if (
      updatedName &&
      updatedSpecialization &&
      updatedEmail &&
      updatedPhone
    ) {

      const updatedDoctor = {
        name: updatedName,
        specialization: updatedSpecialization,
        email: updatedEmail,
        phone: updatedPhone
      };

      this.doctorService
        .updateDoctor(d.id, updatedDoctor)
        .subscribe({

          next: (data: any) => {

            console.log('Doctor updated:', data);

            this.loadDoctors();
          },

          error: (error: any) => {

            console.error(
              'Error updating doctor:',
              error
            );

          }

        });
    }
  }

  // DELETE
  deleteDoctor(id: number): void {

    if (
      confirm(
        'Are you sure you want to delete this doctor?'
      )
    ) {

      this.doctorService
        .deleteDoctor(id)
        .subscribe({

          next: () => {

            console.log(
              'Doctor deleted:',
              id
            );

            this.doctors =
              this.doctors.filter(
                d => d.id !== id
              );
          },

          error: (error: any) => {

            console.error(
              'Error deleting doctor:',
              error
            );

          }

        });
    }
  }
}