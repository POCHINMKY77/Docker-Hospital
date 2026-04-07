import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HospitalService } from '../../../shared/services/hospital.service';
import { Hospital } from '../../../shared/models/hospital.model';

@Component({
    selector: 'app-hospitales',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './hospitales.component.html',
    styleUrls: ['./hospitales.component.css']
})
export class HospitalesComponent implements OnInit {
    hospitales: Hospital[] = [];
    hospitalSeleccionado: Hospital = {
        idHospital: 0,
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

    tiposHospital = ['General', 'Especializado', 'Universitario', 'Pedriátrico', 'Materno Infantil'];

    constructor(private hospitalService: HospitalService) { }

    ngOnInit(): void {
        this.cargarHospitales();
    }

    cargarHospitales(): void {
        this.loading = true;
        this.hospitalService.findAll().subscribe({
            next: (data) => {
                this.hospitales = data;
                this.loading = false;
            },
            error: () => {
                this.mensajeError = 'Error al cargar hospitales';
                this.loading = false;
            }
        });
    }

    guardar(): void {
        if (!this.validar()) return;

        this.loading = true;

        if (this.editando && this.hospitalSeleccionado.idHospital) {
            this.hospitalService.update(this.hospitalSeleccionado.idHospital, this.hospitalSeleccionado).subscribe({
                next: () => {
                    this.mensajeExito = 'Hospital actualizado exitosamente';
                    this.cargarHospitales();
                    this.limpiar();
                    this.loading = false;
                    setTimeout(() => this.mensajeExito = '', 3000);
                },
                error: () => {
                    this.mensajeError = 'Error al actualizar hospital';
                    this.loading = false;
                }
            });
        } else {
            this.hospitalService.create(this.hospitalSeleccionado).subscribe({
                next: () => {
                    this.mensajeExito = 'Hospital creado exitosamente';
                    this.cargarHospitales();
                    this.limpiar();
                    this.loading = false;
                    setTimeout(() => this.mensajeExito = '', 3000);
                },
                error: () => {
                    this.mensajeError = 'Error al crear hospital';
                    this.loading = false;
                }
            });
        }
    }

    editar(hospital: Hospital): void {
        this.editando = true;
        this.hospitalSeleccionado = { ...hospital };
    }

    eliminar(id: number): void {
        if (confirm('¿Está seguro de eliminar este hospital?')) {
            this.hospitalService.delete(id).subscribe({
                next: () => {
                    this.mensajeExito = 'Hospital eliminado exitosamente';
                    this.cargarHospitales();
                    setTimeout(() => this.mensajeExito = '', 3000);
                },
                error: () => {
                    this.mensajeError = 'Error al eliminar hospital';
                }
            });
        }
    }

    limpiar(): void {
        this.hospitalSeleccionado = {
            idHospital: 0,
            nombreHospital: '',
            direccionHospital: '',
            telefonoHospital: '',
            emailHospital: '',
            tipoHospital: ''
        };
        this.editando = false;
        this.mensajeError = '';
    }

    validar(): boolean {
        if (!this.hospitalSeleccionado.nombreHospital.trim()) {
            this.mensajeError = 'El nombre es obligatorio';
            return false;
        }
        if (!this.hospitalSeleccionado.direccionHospital.trim()) {
            this.mensajeError = 'La dirección es obligatoria';
            return false;
        }
        if (!this.hospitalSeleccionado.telefonoHospital.trim()) {
            this.mensajeError = 'El teléfono es obligatorio';
            return false;
        }
        if (!this.hospitalSeleccionado.emailHospital.trim()) {
            this.mensajeError = 'El email es obligatorio';
            return false;
        }
        return true;
    }
}
