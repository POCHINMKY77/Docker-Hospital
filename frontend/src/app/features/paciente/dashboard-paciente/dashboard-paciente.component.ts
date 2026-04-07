import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CitaService } from '../../../shared/services/cita.service';
import { AuthService } from '../../../core/services/auth.service';
import { EstadoCita } from '../../../shared/models/enums';

@Component({
    selector: 'app-dashboard-paciente',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './dashboard-paciente.component.html',
    styleUrls: ['./dashboard-paciente.component.css']
})
export class DashboardPacienteComponent implements OnInit {
    proximasCitas: number = 0;
    totalCitas: number = 0;
    loading: boolean = true;
    pacienteNombre: string = '';

    constructor(
        private citaService: CitaService,
        private authService: AuthService
    ) { }

    ngOnInit(): void {
        const user = this.authService.getUser();
        this.pacienteNombre = user?.username || 'Paciente';
        this.cargarEstadisticas();
    }

    cargarEstadisticas(): void {
        // Cargar solo citas, no mensajes (para evitar error 404)
        this.citaService.findAll().subscribe({
            next: (data) => {
                this.totalCitas = data.length;
                this.proximasCitas = data.filter(c =>
                    c.estadoCita !== EstadoCita.CANCELADA &&
                    c.estadoCita !== EstadoCita.COMPLETADA
                ).length;
                this.loading = false;
            },
            error: (error) => {
                console.error('Error al cargar estadísticas:', error);
                this.loading = false;
            }
        });
    }
}