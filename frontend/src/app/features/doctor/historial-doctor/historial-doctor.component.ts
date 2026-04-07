import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CitaService } from '../../../shared/services/cita.service';
import { Cita, EstadoCita } from '../../../shared/models/cita.model';

@Component({
    selector: 'app-historial-doctor',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './historial-doctor.component.html',
    styleUrls: ['./historial-doctor.component.css']
})
export class HistorialDoctorComponent implements OnInit {
    citasCompletadas: Cita[] = [];
    loading: boolean = false;
    mensajeError: string = '';

    constructor(private citaService: CitaService) { }

    ngOnInit(): void {
        this.cargarHistorial();
    }

    cargarHistorial(): void {
        this.loading = true;
        this.citaService.findAll().subscribe({
            next: (data) => {
                this.citasCompletadas = data.filter(c => c.estadoCita === EstadoCita.COMPLETADA);
                this.loading = false;
            },
            error: () => {
                this.mensajeError = 'Error al cargar historial';
                this.loading = false;
            }
        });
    }

    formatearFecha(fecha: string): string {
        return new Date(fecha).toLocaleString('es-ES');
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
}
