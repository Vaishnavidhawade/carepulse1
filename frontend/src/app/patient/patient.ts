import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Component, OnInit } from '@angular/core';
import { PatientService } from './patient.service';

@Component({
  selector: 'app-patient',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './patient.html',
  styleUrl: './patient.css'
})
export class PatientComponent implements OnInit {

  patients: any[] = [];

  patient = {
    name: '',
    email: '',
    phone: '',
    gender: ''
  };

  constructor(private patientService: PatientService) {}

  ngOnInit(): void {
    this.loadPatients();
  }

  // READ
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

  // CREATE
  addPatient(): void {

    this.patientService.addPatient(this.patient).subscribe({
      next: (data: any) => {

        console.log('Patient added:', data);

        this.patients.push(data);

        this.patient = {
          name: '',
          email: '',
          phone: '',
          gender: ''
        };
      },

      error: (error: any) => {
        console.error('Error adding patient:', error);
      }
    });
  }

  // UPDATE
  editPatient(p: any): void {

    const updatedName = prompt(
      'Enter patient name:',
      p.name
    );

    const updatedEmail = prompt(
      'Enter email:',
      p.email
    );

    const updatedPhone = prompt(
      'Enter phone:',
      p.phone
    );

    const updatedGender = prompt(
      'Enter gender:',
      p.gender
    );

    if (
      updatedName &&
      updatedEmail &&
      updatedPhone &&
      updatedGender
    ) {

      const updatedPatient = {
        name: updatedName,
        email: updatedEmail,
        phone: updatedPhone,
        gender: updatedGender
      };

      this.patientService
        .updatePatient(p.id, updatedPatient)
        .subscribe({

          next: (data: any) => {

            console.log('Patient updated:', data);

            this.loadPatients();
          },

          error: (error: any) => {

            console.error(
              'Error updating patient:',
              error
            );

          }

        });
    }
  }

  // DELETE
  deletePatient(id: number): void {

    if (
      confirm(
        'Are you sure you want to delete this patient?'
      )
    ) {

      this.patientService
        .deletePatient(id)
        .subscribe({

          next: () => {

            console.log(
              'Patient deleted:',
              id
            );

            this.patients =
              this.patients.filter(
                p => p.id !== id
              );
          },

          error: (error: any) => {

            console.error(
              'Error deleting patient:',
              error
            );

          }

        });
    }
  }
}