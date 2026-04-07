import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DoctorService } from '../../../shared/services/doctor.service';
import { DepartamentoService } from '../../../shared/services/departamento.service';
import { HospitalService } from '../../../shared/services/hospital.service';
import { Doctor } from '../../../shared/models/doctor.model';
import { Departamento } from '../../../shared/models/departamento.model';
import { Hospital } from '../../../shared/models/hospital.model';
import { DiaSemana } from '../../../shared/models/enums';

@Component({
    selector: 'app-doctores',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './doctores.component.html',
    styleUrls: ['./doctores.component.css']
})
export class DoctoresComponent implements OnInit {
    doctores: Doctor[] = [];
    departamentos: Departamento[] = [];
    hospitales: Hospital[] = [];
    doctorSeleccionado: Doctor = {
        idDoctor: 0,
        nombreDoctor: '',
        apellidoDoctor: '',
        cedulaDoctor: '',
        especialidadDoctor: '',
        telefonoDoctor: '',
        emailDoctor: '',
        horaInicio: '08:00',
        horaFin: '16:00',
        horasPorDia: 8,
        diasLaborales: [DiaSemana.LUNES, DiaSemana.MARTES, DiaSemana.MIERCOLES, DiaSemana.JUEVES, DiaSemana.VIERNES],
        duracionCitaMinutos: 30,
        hospital: { idHospital: 0, nombreHospital: '', direccionHospital: '', telefonoHospital: '', emailHospital: '', tipoHospital: '' },
        departamento: { idDepartamento: 0, nombreDepartamento: '', ubicacionDepartamento: '', telefonoDepartamento: '', especialidad: '', hospital: { idHospital: 0, nombreHospital: '', direccionHospital: '', telefonoHospital: '', emailHospital: '', tipoHospital: '' } }
    };
    diasSemana = Object.values(DiaSemana);
    editando: boolean = false;
    mensajeError: string = '';
    mensajeExito: string = '';
    loading: boolean = false;

    constructor(
        private doctorService: DoctorService,
        private departamentoService: DepartamentoService,
        private hospitalService: HospitalService
    ) { }

    ngOnInit(): void {
        this.cargarDoctores();
        this.cargarDepartamentos();
        this.cargarHospitales();
    }

    cargarDoctores(): void {
        this.loading = true;
        this.doctorService.findAll().subscribe({
            next: (data) => {
                this.doctores = data;
                this.loading = false;
            },
            error: () => {
                this.mensajeError = 'Error al cargar doctores';
                this.loading = false;
            }
        });
    }

    cargarDepartamentos(): void {
        this.departamentoService.findAll().subscribe({
            next: (data) => {
                this.departamentos = data;
            },
            error: () => {
                console.error('Error al cargar departamentos');
            }
        });
    }

    cargarHospitales(): void {
        this.hospitalService.findAll().subscribe({
            next: (data) => {
                this.hospitales = data;
            },
            error: () => {
                console.error('Error al cargar hospitales');
            }
        });
    }

    toggleDia(dia: DiaSemana): void {
        if (this.doctorSeleccionado.diasLaborales.includes(dia)) {
            this.doctorSeleccionado.diasLaborales = this.doctorSeleccionado.diasLaborales.filter(d => d !== dia);
        } else {
            this.doctorSeleccionado.diasLaborales.push(dia);
        }
    }

    estaSeleccionado(dia: DiaSemana): boolean {
        return this.doctorSeleccionado.diasLaborales.includes(dia);
    }

    guardar(): void {
        if (!this.validar()) return;

        this.loading = true;

        if (this.editando && this.doctorSeleccionado.idDoctor) {
            this.doctorService.update(this.doctorSeleccionado.idDoctor, this.doctorSeleccionado).subscribe({
                next: () => {
                    this.mensajeExito = 'Doctor actualizado exitosamente';
                    this.cargarDoctores();
                    this.limpiar();
                    this.loading = false;
                    setTimeout(() => this.mensajeExito = '', 3000);
                },
                error: () => {
                    this.mensajeError = 'Error al actualizar doctor';
                    this.loading = false;
                }
            });
        } else {
            this.doctorService.create(this.doctorSeleccionado).subscribe({
                next: () => {
                    this.mensajeExito = 'Doctor creado exitosamente';
                    this.cargarDoctores();
                    this.limpiar();
                    this.loading = false;
                    setTimeout(() => this.mensajeExito = '', 3000);
                },
                error: () => {
                    this.mensajeError = 'Error al crear doctor';
                    this.loading = false;
                }
            });
        }
    }

    editar(doctor: Doctor): void {
        this.editando = true;
        this.doctorSeleccionado = { ...doctor };
    }

    eliminar(id: number): void {
        if (confirm('¿Está seguro de eliminar este doctor?')) {
            this.doctorService.delete(id).subscribe({
                next: () => {
                    this.mensajeExito = 'Doctor eliminado exitosamente';
                    this.cargarDoctores();
                    setTimeout(() => this.mensajeExito = '', 3000);
                },
                error: () => {
                    this.mensajeError = 'Error al eliminar doctor';
                }
            });
        }
    }

    validar(): boolean {
        if (!this.doctorSeleccionado.nombreDoctor.trim()) {
            this.mensajeError = 'El nombre es obligatorio';
            return false;
        }
        if (!this.doctorSeleccionado.apellidoDoctor.trim()) {
            this.mensajeError = 'El apellido es obligatorio';
            return false;
        }
        if (!this.doctorSeleccionado.cedulaDoctor.trim()) {
            this.mensajeError = 'La cédula es obligatoria';
            return false;
        }
        if (!this.doctorSeleccionado.especialidadDoctor.trim()) {
            this.mensajeError = 'La especialidad es obligatoria';
            return false;
        }
        if (!this.doctorSeleccionado.emailDoctor.trim()) {
            this.mensajeError = 'El email es obligatorio';
            return false;
        }
        if (!this.doctorSeleccionado.hospital?.idHospital) {
            this.mensajeError = 'Debe seleccionar un hospital';
            return false;
        }
        if (!this.doctorSeleccionado.departamento?.idDepartamento) {
            this.mensajeError = 'Debe seleccionar un departamento';
            return false;
        }
        return true;
    }

    limpiar(): void {
        this.doctorSeleccionado = {
            idDoctor: 0,
            nombreDoctor: '',
            apellidoDoctor: '',
            cedulaDoctor: '',
            especialidadDoctor: '',
            telefonoDoctor: '',
            emailDoctor: '',
            horaInicio: '08:00',
            horaFin: '16:00',
            horasPorDia: 8,
            diasLaborales: [DiaSemana.LUNES, DiaSemana.MARTES, DiaSemana.MIERCOLES, DiaSemana.JUEVES, DiaSemana.VIERNES],
            duracionCitaMinutos: 30,
            hospital: { idHospital: 0, nombreHospital: '', direccionHospital: '', telefonoHospital: '', emailHospital: '', tipoHospital: '' },
            departamento: { idDepartamento: 0, nombreDepartamento: '', ubicacionDepartamento: '', telefonoDepartamento: '', especialidad: '', hospital: { idHospital: 0, nombreHospital: '', direccionHospital: '', telefonoHospital: '', emailHospital: '', tipoHospital: '' } }
        };
        this.editando = false;
        this.mensajeError = '';
    }
}
