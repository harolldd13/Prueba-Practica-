import { Injectable } from '@angular/core';
import { IPatient } from '../interfaces/patient';
import { Observable, of } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class PatientService {

  constructor( 
    private http: HttpClient
  ) { }
//  #region almacenar los pacientes en memoria
  private patients: IPatient[] = [];

//#region lista de pacientes
  getPatients(): Observable<IPatient[]> {
    return of(this.patients);
  }
// #region agregar paciente
  addPatient(patient: IPatient): Observable<IPatient> {
    this.patients.push(patient);
    return of(patient);
  }
  
}
