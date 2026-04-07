import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CitaService } from '../../../shared/services/cita.service';
import { Cita, EstadoCita } from '../../../shared/models/cita.model';

@Component({
    selector: 'app-mis-citas',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './mis-citas.component.html',
    styleUrls: ['./mis-citas.component.css']
})
export class MisCitasComponent implements OnInit {
    citas: Cita[] = [];
    loading: boolean = false;
    mensajeError: string = '';
    mensajeExito: string = '';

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
