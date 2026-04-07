import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DoctorService } from '../../../shared/services/doctor.service';
import { PacienteService } from '../../../shared/services/paciente.service';
import { CitaService } from '../../../shared/services/cita.service';
import { DepartamentoService } from '../../../shared/services/departamento.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
    selector: 'app-dashboard-admin-hospital',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './dashboard-admin-hospital.component.html',
    styleUrls: ['./dashboard-admin-hospital.component.css']
})
export class DashboardAdminHospitalComponent implements OnInit {
    totalDoctores: number = 0;
    totalPacientes: number = 0;
    totalCitas: number = 0;
    totalDepartamentos: number = 0;
    loading: boolean = true;
    hospitalNombre: string = '';

    constructor(
        private doctorService: DoctorService,
        private pacienteService: PacienteService,
        private citaService: CitaService,
        private departamentoService: DepartamentoService,
        private authService: AuthService
    ) { }

    ngOnInit(): void {
        const user = this.authService.getUser();
        this.hospitalNombre = user?.hospitalId ? 'Hospital' : 'Mi Hospital';
        this.cargarEstadisticas();
    }

    cargarEstadisticas(): void {
        this.doctorService.findAll().subscribe(data => {
            this.totalDoctores = data.length;
            this.verificarCarga();
        });

        this.pacienteService.findAll().subscribe(data => {
            this.totalPacientes = data.length;
            this.verificarCarga();
        });

        this.citaService.findAll().subscribe(data => {
            this.totalCitas = data.length;
            this.verificarCarga();
        });

        this.departamentoService.findAll().subscribe(data => {
            this.totalDepartamentos = data.length;
            this.verificarCarga();
        });
    }

    verificarCarga(): void {
        if (this.totalDoctores !== undefined &&
            this.totalPacientes !== undefined &&
            this.totalCitas !== undefined &&
            this.totalDepartamentos !== undefined) {
            this.loading = false;
        }
    }
}
