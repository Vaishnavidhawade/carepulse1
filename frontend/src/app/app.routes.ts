import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { PatientComponent } from './patient/patient';
import { DoctorComponent } from './doctor/doctor';
import { AppointmentComponent} from './appointment-page/appointment-page';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'patient', component: PatientComponent },
  { path: 'doctor', component: DoctorComponent },
  { path: 'appointment', component: AppointmentComponent}
];