import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CitaService } from '../../../shared/services/cita.service';
import { AuthService } from '../../../core/services/auth.service';
import { EstadoCita } from '../../../shared/models/enums';

@Component({
    selector: 'app-dashboard-doctor',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './dashboard-doctor.component.html',
    styleUrls: ['./dashboard-doctor.component.css']
})
export class DashboardDoctorComponent implements OnInit {
    citasHoy: number = 0;
    citasPendientes: number = 0;
    totalPacientes: number = 0;
    loading: boolean = true;
    doctorNombre: string = '';

    constructor(
        private citaService: CitaService,
        private authService: AuthService
    ) { }

    ngOnInit(): void {
        const user = this.authService.getUser();
        this.doctorNombre = user?.username || 'Doctor';
        this.cargarEstadisticas();
    }

    cargarEstadisticas(): void {
        const hoy = new Date().toDateString();

        this.citaService.findAll().subscribe({
            next: (data) => {
                // Citas de hoy
                this.citasHoy = data.filter(c => new Date(c.fechaHoraCita).toDateString() === hoy).length;

                // Citas pendientes (solicitadas o confirmadas)
                this.citasPendientes = data.filter(c =>
                    c.estadoCita === EstadoCita.SOLICITADA ||
                    c.estadoCita === EstadoCita.CONFIRMADA
                ).length;

                // Pacientes únicos
                const pacientesUnicos = new Set(data.map(c => c.paciente?.idPaciente));
                this.totalPacientes = pacientesUnicos.size;

                this.loading = false;
            },
            error: (error) => {
                console.error('Error al cargar estadísticas:', error);
                this.loading = false;
            }
        });
    }
}
