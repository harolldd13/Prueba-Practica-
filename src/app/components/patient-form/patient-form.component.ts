import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IPatient } from 'src/app/shared/interfaces/patient';
import { PatientService } from 'src/app/shared/service/patient.service';

@Component({
  selector: 'app-patient-form',
  templateUrl: './patient-form.component.html',
  styleUrls: ['./patient-form.component.css']
})
export class PatientFormComponent implements OnInit {
  patienteForm!: FormGroup;
  patientCreated!: IPatient | null;
  pacientes: IPatient[] = [];
  TypeDocument = ['Cedula','Cedula de Extranjeria','Tarjeta de Identidad','Registro Civil','Pasaporte', 'Otro'];

  constructor(
    private fb: FormBuilder,
    private patientService: PatientService
  ) { }

  ngOnInit(): void {
    this.patienteForms();
    this.loadPatients(); 
  }

  // #region Formulario
  public patienteForms() {
    this.patienteForm = this.fb.group({
      names: ['', Validators.required],
      surnames: ['', Validators.required],
      typeDocument: ['', Validators.required],
      document: ['', [Validators.required, Validators.minLength(5)]],
      birthDate: ['', Validators.required],
      email: ['', Validators.email]
    });
  }

  // #region Guardar formulario
  public saveForm() {
    if (this.patienteForm.valid) {
      const f = this.patienteForm.value;
      const paciente: IPatient = {
        id: Date.now(),
        names: f.names,
        surnames: f.surnames,
        typeDocument: f.typeDocument,
        document: f.document,
        birthDate: f.birthDate,
        email: f.email
      };

      this.patientService.addPatient(paciente).subscribe((p: IPatient) => {
        this.patientCreated = p;
        this.loadPatients(); 
        this.patienteForm.reset();
      });
    } else {
      this.patienteForm.markAllAsTouched();
    }
  }

  // #region Validación
  public errorInfo(campo: string): boolean {
    const control = this.patienteForm.get(campo);
    return control ? control.invalid && control.touched : false;
  }

  // #region Cargar pacientes
  private loadPatients() {
    this.patientService.getPatients().subscribe((list: IPatient[]) => {
      this.pacientes = list;
    });
  }
}
