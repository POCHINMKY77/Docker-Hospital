import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CitaService } from '../../shared/services/cita.service';
import { DoctorService } from '../../shared/services/doctor.service';
import { PacienteService } from '../../shared/services/paciente.service';
import { AuthService } from '../../core/services/auth.service';
import { Cita, EstadoCita } from '../../shared/models/cita.model';
import { Doctor } from '../../shared/models/doctor.model';
import { Paciente } from '../../shared/models/paciente.model';
import { SidebarComponent } from '../../shared/components/sidebar/sidebar.component';

@Component({
    selector: 'app-citas',
    standalone: true,
    imports: [CommonModule, FormsModule, SidebarComponent],
    templateUrl: './citas.component.html',
    styleUrls: ['./citas.component.css']
})
export class CitasComponent implements OnInit {
    citas: Cita[] = [];
    doctores: Doctor[] = [];
    pacientes: Paciente[] = [];
    loading: boolean = false;
    mensajeError: string = '';
    mensajeExito: string = '';
    userRole: string = '';

    constructor(
        private citaService: CitaService,
        private doctorService: DoctorService,
        private pacienteService: PacienteService,
        private authService: AuthService
    ) { }

    ngOnInit(): void {
        const user = this.authService.getUser();
        this.userRole = user?.rol || '';
        this.cargarCitas();
        this.cargarDoctores();
        this.cargarPacientes();
    }

    cargarCitas(): void {
        this.loading = true;
        this.citaService.findAll().subscribe({
            next: (data) => {
                this.citas = data;
                this.loading = false;
            },
            error: () => {
                this.mensajeError = 'Error al cargar citas';
                this.loading = false;
            }
        });
    }

    cargarDoctores(): void {
        this.doctorService.findAll().subscribe({
            next: (data) => {
                this.doctores = data;
            },
            error: () => {
                console.error('Error al cargar doctores');
            }
        });
    }

    cargarPacientes(): void {
        this.pacienteService.findAll().subscribe({
            next: (data) => {
                this.pacientes = data;
            },
            error: () => {
                console.error('Error al cargar pacientes');
            }
        });
    }

    getEstadoTexto(estado: EstadoCita): string {
        const estados: Record<string, string> = {
            'SOLICITADA': 'Solicitada',
            'CONFIRMADA': 'Confirmada',
            'PROGRAMADA': 'Programada',
            'EN_CURSO': 'En Curso',
            'COMPLETADA': 'Completada',
            'CANCELADA': 'Cancelada'
        };
        return estados[estado] || estado;
    }

    getBadgeClass(estado: EstadoCita): string {
        const clases: Record<string, string> = {
            'SOLICITADA': 'badge-warning',
            'CONFIRMADA': 'badge-info',
            'PROGRAMADA': 'badge-primary',
            'EN_CURSO': 'badge-success',
            'COMPLETADA': 'badge-success',
            'CANCELADA': 'badge-danger'
        };
        return clases[estado] || 'badge-secondary';
    }

    formatearFecha(fecha: string): string {
        return new Date(fecha).toLocaleString('es-ES');
    }

    confirmarCita(id: number): void {
        this.citaService.confirmarCita(id).subscribe({
            next: () => {
                this.mensajeExito = 'Cita confirmada exitosamente';
                this.cargarCitas();
                setTimeout(() => { this.mensajeExito = ''; }, 3000);
            },
            error: () => {
                this.mensajeError = 'Error al confirmar cita';
            }
        });
    }

    cancelarCita(id: number): void {
        if (confirm('¿Está seguro de cancelar esta cita?')) {
            this.citaService.cancelarCita(id).subscribe({
                next: () => {
                    this.mensajeExito = 'Cita cancelada exitosamente';
                    this.cargarCitas();
                    setTimeout(() => { this.mensajeExito = ''; }, 3000);
                },
                error: () => {
                    this.mensajeError = 'Error al cancelar cita';
                }
            });
        }
    }
}
