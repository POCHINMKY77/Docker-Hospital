import { Component, OnInit } from '@angular/core';
import { DepartamentoService } from '../../services/departamento.service';
import { HospitalService } from '../../services/hospital';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Departamento } from '../../models/departamento';
import { Hospital } from '../../models/hospital';

@Component({
    selector: 'app-departamento',
    standalone: true,
    imports: [FormsModule, CommonModule],
    templateUrl: './departamento.component.html',
    styleUrl: './departamento.component.css'
})
export class DepartamentoComponent implements OnInit {

    departamentos: Departamento[] = [];
    hospitales: Hospital[] = [];

    nuevoDepartamento: Departamento = {
        nombreDepartamento: '',
        ubicacionDepartamento: '',
        telefonoDepartamento: '',
        especialidad: '',
        hospital: undefined
    };

    mensajeError: string = '';
    mensajeExito: string = '';
    hospitalSeleccionadoId: number = 0;

    especialidades: string[] = [
        'Cardiología', 'Neurología', 'Pediatría', 'Oncología',
        'Traumatología', 'Ginecología', 'Urgencias', 'Radiología',
        'Cirugía General', 'Medicina Interna'
    ];

    constructor(
        private departamentoService: DepartamentoService,
        private hospitalService: HospitalService
    ) { }

    ngOnInit(): void {
        this.cargarDepartamentos();
        this.cargarHospitales();
    }

    cargarDepartamentos(): void {
        this.departamentoService.listarDepartamentos().subscribe({
            next: (res) => {
                this.departamentos = res;
            },
            error: (err) => {
                console.error('Error al cargar departamentos:', err);
                this.mensajeError = 'Error al cargar la lista de departamentos';
            }
        });
    }

    cargarHospitales(): void {
        this.hospitalService.getHospitales().subscribe({
            next: (res) => {
                this.hospitales = res;
            },
            error: (err) => {
                console.error('Error al cargar hospitales:', err);
            }
        });
    }

    validarFormulario(): boolean {
        this.mensajeError = '';

        if (!this.nuevoDepartamento.nombreDepartamento.trim()) {
            this.mensajeError = 'El nombre del departamento es obligatorio';
            return false;
        }
        if (this.nuevoDepartamento.nombreDepartamento.length < 3) {
            this.mensajeError = 'El nombre debe tener al menos 3 caracteres';
            return false;
        }
        if (!this.nuevoDepartamento.ubicacionDepartamento.trim()) {
            this.mensajeError = 'La ubicación es obligatoria';
            return false;
        }
        if (!this.nuevoDepartamento.telefonoDepartamento.trim()) {
            this.mensajeError = 'El teléfono es obligatorio';
            return false;
        }
        const telefonoRegex = /^0[2-9]\d{8}$/;
        if (!telefonoRegex.test(this.nuevoDepartamento.telefonoDepartamento)) {
            this.mensajeError = 'El teléfono debe tener 10 dígitos y comenzar con 02-09';
            return false;
        }
        if (!this.nuevoDepartamento.especialidad) {
            this.mensajeError = 'Debe seleccionar una especialidad';
            return false;
        }
        if (!this.hospitalSeleccionadoId || this.hospitalSeleccionadoId === 0) {
            this.mensajeError = 'Debe seleccionar un hospital';
            return false;
        }
        return true;
    }

    agregarDepartamento(): void {
        if (!this.validarFormulario()) return;

        const hospitalSeleccionado = this.hospitales.find(
            h => h.idHospital === +this.hospitalSeleccionadoId
        );
        this.nuevoDepartamento.hospital = hospitalSeleccionado;

        this.departamentoService.crearDepartamento(this.nuevoDepartamento).subscribe({
            next: (data) => {
                this.mensajeExito = 'Departamento creado exitosamente';
                this.mensajeError = '';
                this.cargarDepartamentos();
                this.limpiarFormulario();
                setTimeout(() => { this.mensajeExito = ''; }, 3000);
            },
            error: (error) => {
                console.error('Error al crear departamento:', error);
                this.mensajeError = error.error?.message || 'Error al crear el departamento';
            }
        });
    }

    eliminarDepartamento(id: number): void {
        if (confirm('¿Está seguro de eliminar este departamento?')) {
            this.departamentoService.eliminarDepartamento(id).subscribe({
                next: () => {
                    this.mensajeExito = 'Departamento eliminado exitosamente';
                    this.cargarDepartamentos();
                    setTimeout(() => { this.mensajeExito = ''; }, 3000);
                },
                error: (err) => {
                    this.mensajeError = 'Error al eliminar el departamento';
                }
            });
        }
    }

    limpiarFormulario(): void {
        this.nuevoDepartamento = {
            nombreDepartamento: '',
            ubicacionDepartamento: '',
            telefonoDepartamento: '',
            especialidad: '',
            hospital: undefined
        };
        this.hospitalSeleccionadoId = 0;
        this.mensajeError = '';
    }
}
