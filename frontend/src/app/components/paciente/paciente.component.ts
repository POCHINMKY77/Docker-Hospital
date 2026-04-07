import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PacienteService } from '../../services/paciente.service';
import { Paciente } from '../../models/paciente';

@Component({
    selector: 'app-paciente',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './paciente.component.html',
    styleUrls: ['./paciente.component.css']
})
export class PacienteComponent implements OnInit {

    pacientes: Paciente[] = [];
    nuevoPaciente: Paciente = {
        nombrePaciente: '',
        apellidoPaciente: '',
        cedulaPaciente: '',
        fechaNacimiento: '',
        telefonoPaciente: '',
        emailPaciente: '',
        direccionPaciente: '',
        tipoSangre: ''
    };

    tiposSangre: string[] = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
    editando: boolean = false;
    mensajeError: string = '';
    mensajeExito: string = '';
    loading: boolean = false;

    constructor(private pacienteService: PacienteService) { }

    ngOnInit(): void {
        this.cargarPacientes();
    }

    cargarPacientes(): void {
        this.loading = true;
        this.pacienteService.listarPacientes().subscribe({
            next: (data) => {
                this.pacientes = data;
                this.loading = false;
            },
            error: (error) => {
                this.mensajeError = 'Error al cargar pacientes';
                this.loading = false;
                console.error(error);
            }
        });
    }

    agregarPaciente(): void {
        if (!this.validarFormulario()) {
            return;
        }

        this.loading = true;

        this.pacienteService.crearPaciente(this.nuevoPaciente).subscribe({
            next: () => {
                this.mensajeExito = 'Paciente registrado exitosamente';
                this.cargarPacientes();
                this.limpiarFormulario();
                this.loading = false;
                setTimeout(() => { this.mensajeExito = ''; }, 3000);
            },
            error: (error) => {
                this.mensajeError = error.error?.message || 'Error al registrar paciente';
                this.loading = false;
            }
        });
    }

    editarPaciente(paciente: Paciente): void {
        this.editando = true;
        this.nuevoPaciente = { ...paciente };
        this.mensajeError = '';
    }

    actualizarPaciente(): void {
        if (!this.validarFormulario() || !this.nuevoPaciente.idPaciente) {
            return;
        }

        this.loading = true;

        this.pacienteService.actualizarPaciente(this.nuevoPaciente.idPaciente, this.nuevoPaciente).subscribe({
            next: () => {
                this.mensajeExito = 'Paciente actualizado exitosamente';
                this.cargarPacientes();
                this.limpiarFormulario();
                this.loading = false;
                setTimeout(() => { this.mensajeExito = ''; }, 3000);
            },
            error: (error) => {
                this.mensajeError = error.error?.message || 'Error al actualizar paciente';
                this.loading = false;
            }
        });
    }

    eliminarPaciente(id: number): void {
        if (confirm('¿Está seguro de eliminar este paciente?')) {
            this.loading = true;
            this.pacienteService.eliminarPaciente(id).subscribe({
                next: () => {
                    this.mensajeExito = 'Paciente eliminado exitosamente';
                    this.cargarPacientes();
                    this.loading = false;
                    setTimeout(() => { this.mensajeExito = ''; }, 3000);
                },
                error: (error) => {
                    this.mensajeError = 'Error al eliminar paciente';
                    this.loading = false;
                }
            });
        }
    }

    validarFormulario(): boolean {
        this.mensajeError = '';

        if (!this.nuevoPaciente.nombrePaciente?.trim()) {
            this.mensajeError = 'El nombre es obligatorio';
            return false;
        }
        if (!this.nuevoPaciente.apellidoPaciente?.trim()) {
            this.mensajeError = 'El apellido es obligatorio';
            return false;
        }
        if (!this.nuevoPaciente.cedulaPaciente?.trim()) {
            this.mensajeError = 'La cédula es obligatoria';
            return false;
        }
        if (!/^\d{10}$/.test(this.nuevoPaciente.cedulaPaciente)) {
            this.mensajeError = 'La cédula debe tener exactamente 10 dígitos';
            return false;
        }
        if (!this.nuevoPaciente.telefonoPaciente?.trim()) {
            this.mensajeError = 'El teléfono es obligatorio';
            return false;
        }
        if (!this.nuevoPaciente.emailPaciente?.trim()) {
            this.mensajeError = 'El email es obligatorio';
            return false;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.nuevoPaciente.emailPaciente)) {
            this.mensajeError = 'El email no es válido';
            return false;
        }
        if (!this.nuevoPaciente.direccionPaciente?.trim()) {
            this.mensajeError = 'La dirección es obligatoria';
            return false;
        }

        return true;
    }

    limpiarFormulario(): void {
        this.nuevoPaciente = {
            nombrePaciente: '',
            apellidoPaciente: '',
            cedulaPaciente: '',
            fechaNacimiento: '',
            telefonoPaciente: '',
            emailPaciente: '',
            direccionPaciente: '',
            tipoSangre: ''
        };
        this.editando = false;
        this.mensajeError = '';
    }

    cancelarEdicion(): void {
        this.limpiarFormulario();
    }

    formatearFecha(fecha: string | undefined): string {
        if (!fecha) return 'No registrada';
        return new Date(fecha).toLocaleDateString('es-ES');
    }
}
