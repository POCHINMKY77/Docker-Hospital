import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CitaService } from '../../services/cita.service';
import { DoctorService } from '../../services/doctor.service';
import { PacienteService } from '../../services/paciente.service';
import { Cita, EstadoCita } from '../../models/cita';
import { Doctor } from '../../models/doctor';
import { Paciente } from '../../models/paciente';

@Component({
    selector: 'app-cita',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './cita.component.html',
    styleUrls: ['./cita.component.css']
})
export class CitaComponent implements OnInit {

    citas: Cita[] = [];
    doctores: Doctor[] = [];
    pacientes: Paciente[] = [];

    // Variables para el formulario
    doctorSeleccionadoId: number = 0;
    pacienteSeleccionadoId: number = 0;

    nuevaCita: Cita = {
        motivoConsulta: '',
        estadoCita: undefined,
        observaciones: '',
        requiereAprobacion: true
    };

    estadosCita = Object.values(EstadoCita);
    editando: boolean = false;
    mensajeError: string = '';
    mensajeExito: string = '';
    loading: boolean = false;

    constructor(
        private citaService: CitaService,
        private doctorService: DoctorService,
        private pacienteService: PacienteService
    ) { }

    ngOnInit(): void {
        this.cargarCitas();
        this.cargarDoctores();
        this.cargarPacientes();
    }

    cargarCitas(): void {
        this.loading = true;
        this.citaService.listarCitas().subscribe({
            next: (data) => {
                this.citas = data;
                this.loading = false;
            },
            error: (error) => {
                this.mensajeError = 'No hay citas disponibles o error de conexión';
                this.loading = false;
                console.error(error);
            }
        });
    }

    cargarDoctores(): void {
        this.doctorService.listarDoctores().subscribe({
            next: (data) => {
                this.doctores = data;
            },
            error: (error) => {
                console.error('Error al cargar doctores:', error);
            }
        });
    }

    cargarPacientes(): void {
        this.pacienteService.listarPacientes().subscribe({
            next: (data) => {
                this.pacientes = data;
            },
            error: (error) => {
                console.error('Error al cargar pacientes:', error);
            }
        });
    }

    agregarCita(): void {
        if (!this.validarFormulario()) {
            return;
        }

        this.loading = true;

        // Asignar doctor y paciente
        const doctorSeleccionado = this.doctores.find(d => d.idDoctor === this.doctorSeleccionadoId);
        const pacienteSeleccionado = this.pacientes.find(p => p.idPaciente === this.pacienteSeleccionadoId);

        this.nuevaCita.doctor = doctorSeleccionado;
        this.nuevaCita.paciente = pacienteSeleccionado;

        this.citaService.solicitarCita(this.nuevaCita).subscribe({
            next: () => {
                this.mensajeExito = 'Cita solicitada exitosamente';
                this.cargarCitas();
                this.limpiarFormulario();
                this.loading = false;
                setTimeout(() => { this.mensajeExito = ''; }, 3000);
            },
            error: (error) => {
                this.mensajeError = error.error?.message || 'Error al solicitar cita';
                this.loading = false;
            }
        });
    }

    cambiarEstado(cita: Cita, nuevoEstado: EstadoCita): void {
        if (!cita.idCita) return;

        this.citaService.cambiarEstado(cita.idCita, nuevoEstado).subscribe({
            next: () => {
                this.mensajeExito = `Cita actualizada a ${this.getEstadoTexto(nuevoEstado)}`;
                this.cargarCitas();
                setTimeout(() => { this.mensajeExito = ''; }, 3000);
            },
            error: (error) => {
                this.mensajeError = 'Error al cambiar estado';
                console.error(error);
            }
        });
    }

    eliminarCita(id: number): void {
        if (confirm('¿Está seguro de cancelar esta cita?')) {
            this.citaService.eliminarCita(id).subscribe({
                next: () => {
                    this.mensajeExito = 'Cita cancelada exitosamente';
                    this.cargarCitas();
                    setTimeout(() => { this.mensajeExito = ''; }, 3000);
                },
                error: (error) => {
                    this.mensajeError = 'Error al cancelar cita';
                    console.error(error);
                }
            });
        }
    }

    validarFormulario(): boolean {
        this.mensajeError = '';

        if (!this.nuevaCita.motivoConsulta?.trim()) {
            this.mensajeError = 'El motivo de consulta es obligatorio';
            return false;
        }
        if (!this.doctorSeleccionadoId || this.doctorSeleccionadoId === 0) {
            this.mensajeError = 'Debe seleccionar un doctor';
            return false;
        }
        if (!this.pacienteSeleccionadoId || this.pacienteSeleccionadoId === 0) {
            this.mensajeError = 'Debe seleccionar un paciente';
            return false;
        }

        return true;
    }

    limpiarFormulario(): void {
        this.nuevaCita = {
            motivoConsulta: '',
            estadoCita: undefined,
            observaciones: '',
            requiereAprobacion: true
        };
        this.doctorSeleccionadoId = 0;
        this.pacienteSeleccionadoId = 0;
        this.editando = false;
        this.mensajeError = '';
    }

    formatearFecha(fecha: string | undefined): string {
        if (!fecha) return 'No programada';
        return new Date(fecha).toLocaleString('es-ES');
    }

    getBadgeClass(estado: EstadoCita | undefined): string {
        if (!estado) return 'badge-secondary';

        switch (estado) {
            case EstadoCita.SOLICITADA:
                return 'badge-warning';
            case EstadoCita.CONFIRMADA:
                return 'badge-info';
            case EstadoCita.PROGRAMADA:
                return 'badge-primary';
            case EstadoCita.EN_CURSO:
                return 'badge-success';
            case EstadoCita.COMPLETADA:
                return 'badge-success';
            case EstadoCita.CANCELADA:
                return 'badge-danger';
            default:
                return 'badge-secondary';
        }
    }

    getEstadoTexto(estado: EstadoCita | undefined): string {
        if (!estado) return 'Desconocido';

        switch (estado) {
            case EstadoCita.SOLICITADA:
                return 'Solicitada';
            case EstadoCita.CONFIRMADA:
                return 'Confirmada';
            case EstadoCita.PROGRAMADA:
                return 'Programada';
            case EstadoCita.EN_CURSO:
                return 'En Curso';
            case EstadoCita.COMPLETADA:
                return 'Completada';
            case EstadoCita.CANCELADA:
                return 'Cancelada';
            default:
                return estado;
        }
    }
}
