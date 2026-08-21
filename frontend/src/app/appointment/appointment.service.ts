import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {

  private apiUrl = 'http://localhost:8090/api/appointments';

  constructor(private http: HttpClient) {}

  // GET - View all appointments
  getAppointments(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // POST - Book appointment
  addAppointment(appointment: any): Observable<any> {
    return this.http.post<any>(
      this.apiUrl,
      appointment
    );
  }

  // PUT - Update appointment
  updateAppointment(
    id: number,
    appointment: any
  ): Observable<any> {
    return this.http.put<any>(
      `${this.apiUrl}/${id}`,
      appointment
    );
  }

  // DELETE - Delete appointment
  deleteAppointment(id: number): Observable<any> {
    return this.http.delete(
      `${this.apiUrl}/${id}`,
      {
        responseType: 'text'
      }
    );
  }
}