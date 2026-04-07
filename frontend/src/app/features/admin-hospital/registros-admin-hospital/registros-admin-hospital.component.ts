import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CitaService } from '../../../shared/services/cita.service';
import { Cita } from '../../../shared/models/cita.model';

@Component({
    selector: 'app-registros-admin-hospital',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './registros-admin-hospital.component.html',
    styleUrls: ['./registros-admin-hospital.component.css']
})
export class RegistrosAdminHospitalComponent implements OnInit {
    citas: Cita[] = [];
    loading: boolean = false;
    mensajeError: string = '';

    constructor(private citaService: CitaService) { }

    ngOnInit(): void {
        this.cargarRegistros();
    }

    cargarRegistros(): void {
        this.loading = true;
        this.citaService.findAll().subscribe({
            next: (data) => {
                this.citas = data;
                this.loading = false;
            },
            error: () => {
                this.mensajeError = 'Error al cargar registros';
                this.loading = false;
            }
        });
    }

    getEstadoTexto(estado: string): string {
        const estados: { [key: string]: string } = {
            SOLICITADA: 'Solicitada',
            CONFIRMADA: 'Confirmada',
            PROGRAMADA: 'Programada',
            EN_CURSO: 'En Curso',
            COMPLETADA: 'Completada',
            CANCELADA: 'Cancelada'
        };
        return estados[estado] || estado;
    }

    formatearFecha(fecha: string): string {
        return new Date(fecha).toLocaleString('es-ES');
    }
}
