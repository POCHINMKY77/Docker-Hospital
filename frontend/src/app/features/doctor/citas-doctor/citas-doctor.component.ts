import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CitaService } from '../../../shared/services/cita.service';
import { Cita, EstadoCita } from '../../../shared/models/cita.model';

@Component({
    selector: 'app-citas-doctor',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './citas-doctor.component.html',
    styleUrls: ['./citas-doctor.component.css']
})
export class CitasDoctorComponent implements OnInit {
    citas: Cita[] = [];
    loading: boolean = false;
    mensajeError: string = '';
    mensajeExito: string = '';
    EstadoCita = EstadoCita;

    constructor(private citaService: CitaService) { }

    ngOnInit(): void {
        this.cargarCitas();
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

    cambiarEstado(id: number, estado: EstadoCita): void {
        this.citaService.cambiarEstado(id, { nuevoEstado: estado }).subscribe({
            next: () => {
                this.mensajeExito = `Cita ${this.getEstadoTexto(estado)}`;
                this.cargarCitas();
                setTimeout(() => { this.mensajeExito = ''; }, 3000);
            },
            error: () => {
                this.mensajeError = 'Error al cambiar estado';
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
}
