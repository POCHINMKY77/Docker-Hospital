import { Component, OnInit } from '@angular/core';
import { DoctorService } from '../../services/doctor.service';
import { DepartamentoService } from '../../services/departamento.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Doctor } from '../../models/doctor';
import { Departamento } from '../../models/departamento';

@Component({
    selector: 'app-doctor',
    standalone: true,
    imports: [FormsModule, CommonModule],
    templateUrl: './doctor.component.html',
    styleUrl: './doctor.component.css'
})
export class DoctorComponent implements OnInit {

    doctores: Doctor[] = [];
    departamentos: Departamento[] = [];

    nuevoDoctor: Doctor = {
        nombreDoctor: '',
        apellidoDoctor: '',
        cedulaDoctor: '',
        especialidadDoctor: '',
        telefonoDoctor: '',
        emailDoctor: '',
        departamento: undefined
    };

    mensajeError: string = '';
    mensajeExito: string = '';
    departamentoSeleccionadoId: number = 0;

    especialidades: string[] = [
        'Cardiología', 'Neurología', 'Pediatría', 'Oncología',
        'Traumatología', 'Ginecología', 'Urgencias', 'Radiología',
        'Cirugía General', 'Medicina Interna'
    ];

    constructor(
        private doctorService: DoctorService,
        private departamentoService: DepartamentoService
    ) { }

    ngOnInit(): void {
        this.cargarDoctores();
        this.cargarDepartamentos();
    }

    cargarDoctores(): void {
        this.doctorService.listarDoctores().subscribe({
            next: (res) => { this.doctores = res; },
            error: (err) => { this.mensajeError = 'Error al cargar doctores'; }
        });
    }

    cargarDepartamentos(): void {
        this.departamentoService.listarDepartamentos().subscribe({
            next: (res) => { this.departamentos = res; },
            error: (err) => { console.error('Error al cargar departamentos:', err); }
        });
    }

    validarFormulario(): boolean {
        this.mensajeError = '';

        if (!this.nuevoDoctor.nombreDoctor.trim()) {
            this.mensajeError = 'El nombre es obligatorio'; return false;
        }
        if (!this.nuevoDoctor.apellidoDoctor.trim()) {
            this.mensajeError = 'El apellido es obligatorio'; return false;
        }
        if (!this.nuevoDoctor.cedulaDoctor.trim()) {
            this.mensajeError = 'La cédula es obligatoria'; return false;
        }
        if (!/^\d{10}$/.test(this.nuevoDoctor.cedulaDoctor)) {
            this.mensajeError = 'La cédula debe tener exactamente 10 dígitos'; return false;
        }
        if (!this.nuevoDoctor.especialidadDoctor) {
            this.mensajeError = 'Debe seleccionar una especialidad'; return false;
        }
        if (!this.nuevoDoctor.telefonoDoctor.trim()) {
            this.mensajeError = 'El teléfono es obligatorio'; return false;
        }
        if (!/^0[2-9]\d{8}$/.test(this.nuevoDoctor.telefonoDoctor)) {
            this.mensajeError = 'El teléfono debe tener 10 dígitos y comenzar con 02-09'; return false;
        }
        if (!this.nuevoDoctor.emailDoctor.trim()) {
            this.mensajeError = 'El email es obligatorio'; return false;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.nuevoDoctor.emailDoctor)) {
            this.mensajeError = 'El email no es válido'; return false;
        }
        if (!this.departamentoSeleccionadoId || this.departamentoSeleccionadoId === 0) {
            this.mensajeError = 'Debe seleccionar un departamento'; return false;
        }
        return true;
    }

    agregarDoctor(): void {
        if (!this.validarFormulario()) return;

        const depSeleccionado = this.departamentos.find(
            d => d.idDepartamento === +this.departamentoSeleccionadoId
        );
        this.nuevoDoctor.departamento = depSeleccionado;

        this.doctorService.crearDoctor(this.nuevoDoctor).subscribe({
            next: (data) => {
                this.mensajeExito = 'Doctor creado exitosamente';
                this.mensajeError = '';
                this.cargarDoctores();
                this.limpiarFormulario();
                setTimeout(() => { this.mensajeExito = ''; }, 3000);
            },
            error: (error) => {
                this.mensajeError = error.error?.message || 'Error al crear el doctor';
            }
        });
    }

    eliminarDoctor(id: number): void {
        if (confirm('¿Está seguro de eliminar este doctor?')) {
            this.doctorService.eliminarDoctor(id).subscribe({
                next: () => {
                    this.mensajeExito = 'Doctor eliminado exitosamente';
                    this.cargarDoctores();
                    setTimeout(() => { this.mensajeExito = ''; }, 3000);
                },
                error: () => { this.mensajeError = 'Error al eliminar el doctor'; }
            });
        }
    }

    limpiarFormulario(): void {
        this.nuevoDoctor = {
            nombreDoctor: '',
            apellidoDoctor: '',
            cedulaDoctor: '',
            especialidadDoctor: '',
            telefonoDoctor: '',
            emailDoctor: '',
            departamento: undefined
        };
        this.departamentoSeleccionadoId = 0;
        this.mensajeError = '';
    }
}