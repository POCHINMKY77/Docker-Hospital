import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HospitalService } from '../../services/hospital.service';
import { Hospital } from '../../models/hospital';

@Component({
    selector: 'app-hospital',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './hospital.component.html',
    styleUrls: ['./hospital.component.css']
})
export class HospitalComponent implements OnInit {

    hospitales: Hospital[] = [];
    hospitalSeleccionado: Hospital = {
        nombreHospital: '',
        direccionHospital: '',
        telefonoHospital: '',
        emailHospital: '',
        tipoHospital: ''
    };

    editando: boolean = false;
    mensajeError: string = '';
    mensajeExito: string = '';
    loading: boolean = false;

    tiposHospital: string[] = [
        'General',
        'Especializado',
        'Universitario',
        'Pedriátrico',
        'Materno Infantil',
        'Psiquiátrico',
        'Clínica Privada'
    ];

    constructor(private hospitalService: HospitalService) { }

    ngOnInit(): void {
        this.cargarHospitales();
    }

    cargarHospitales(): void {
        this.loading = true;
        this.hospitalService.listarHospitales().subscribe({
            next: (data) => {
                this.hospitales = data;
                this.loading = false;
            },
            error: (error) => {
                this.mensajeError = 'Error al cargar hospitales';
                this.loading = false;
                console.error(error);
            }
        });
    }

    guardarHospital(): void {
        if (!this.validarFormulario()) {
            return;
        }

        this.loading = true;

        if (this.editando && this.hospitalSeleccionado.idHospital) {
            // Actualizar hospital existente
            this.hospitalService.actualizarHospital(this.hospitalSeleccionado.idHospital, this.hospitalSeleccionado).subscribe({
                next: () => {
                    this.mensajeExito = 'Hospital actualizado exitosamente';
                    this.cargarHospitales();
                    this.limpiarFormulario();
                    this.loading = false;
                    setTimeout(() => { this.mensajeExito = ''; }, 3000);
                },
                error: (error) => {
                    this.mensajeError = error.error?.message || 'Error al actualizar hospital';
                    this.loading = false;
                }
            });
        } else {
            // Crear nuevo hospital
            this.hospitalService.crearHospital(this.hospitalSeleccionado).subscribe({
                next: () => {
                    this.mensajeExito = 'Hospital creado exitosamente';
                    this.cargarHospitales();
                    this.limpiarFormulario();
                    this.loading = false;
                    setTimeout(() => { this.mensajeExito = ''; }, 3000);
                },
                error: (error) => {
                    this.mensajeError = error.error?.message || 'Error al crear hospital';
                    this.loading = false;
                }
            });
        }
    }

    editarHospital(hospital: Hospital): void {
        this.editando = true;
        this.hospitalSeleccionado = { ...hospital };
        this.mensajeError = '';
    }

    eliminarHospital(id: number): void {
        if (confirm('¿Está seguro de eliminar este hospital?')) {
            this.loading = true;
            this.hospitalService.eliminarHospital(id).subscribe({
                next: () => {
                    this.mensajeExito = 'Hospital eliminado exitosamente';
                    this.cargarHospitales();
                    this.loading = false;
                    setTimeout(() => { this.mensajeExito = ''; }, 3000);
                },
                error: (error) => {
                    this.mensajeError = 'Error al eliminar hospital';
                    this.loading = false;
                }
            });
        }
    }

    validarFormulario(): boolean {
        this.mensajeError = '';

        if (!this.hospitalSeleccionado.nombreHospital?.trim()) {
            this.mensajeError = 'El nombre del hospital es obligatorio';
            return false;
        }
        if (!this.hospitalSeleccionado.direccionHospital?.trim()) {
            this.mensajeError = 'La dirección es obligatoria';
            return false;
        }
        if (!this.hospitalSeleccionado.telefonoHospital?.trim()) {
            this.mensajeError = 'El teléfono es obligatorio';
            return false;
        }
        if (!this.hospitalSeleccionado.emailHospital?.trim()) {
            this.mensajeError = 'El email es obligatorio';
            return false;
        }
        if (!this.hospitalSeleccionado.tipoHospital) {
            this.mensajeError = 'Debe seleccionar un tipo de hospital';
            return false;
        }

        return true;
    }

    limpiarFormulario(): void {
        this.hospitalSeleccionado = {
            nombreHospital: '',
            direccionHospital: '',
            telefonoHospital: '',
            emailHospital: '',
            tipoHospital: ''
        };
        this.editando = false;
        this.mensajeError = '';
    }

    cancelarEdicion(): void {
        this.limpiarFormulario();
    }
}
