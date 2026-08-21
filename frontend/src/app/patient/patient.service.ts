import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PatientService {

  private apiUrl = 'http://localhost:8090/api/patients';

  constructor(private http: HttpClient) {}

  getPatients(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  addPatient(patient: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, patient);
  }
  deletePatient(id: number): Observable<any> {
  return this.http.delete(`${this.apiUrl}/${id}`);
}
updatePatient(id: number, patient: any): Observable<any> {
  return this.http.put(`${this.apiUrl}/${id}`, patient);
}
}