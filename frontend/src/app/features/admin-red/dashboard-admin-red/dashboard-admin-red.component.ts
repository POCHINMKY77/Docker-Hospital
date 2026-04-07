import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HospitalService } from '../../../shared/services/hospital.service';
import { DoctorService } from '../../../shared/services/doctor.service';
import { PacienteService } from '../../../shared/services/paciente.service';
import { CitaService } from '../../../shared/services/cita.service';

@Component({
    selector: 'app-dashboard-admin-red',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './dashboard-admin-red.component.html',
    styleUrls: ['./dashboard-admin-red.component.css']
})
export class DashboardAdminRedComponent implements OnInit {
    totalHospitales: number = 0;
    totalDoctores: number = 0;
    totalPacientes: number = 0;
    totalCitas: number = 0;
    loading: boolean = true;

    constructor(
        private hospitalService: HospitalService,
        private doctorService: DoctorService,
        private pacienteService: PacienteService,
        private citaService: CitaService
    ) { }

    ngOnInit(): void {
        this.cargarEstadisticas();
    }

    cargarEstadisticas(): void {
        this.hospitalService.findAll().subscribe(data => {
            this.totalHospitales = data.length;
            this.verificarCarga();
        });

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
    }

    verificarCarga(): void {
        if (this.totalHospitales !== undefined &&
            this.totalDoctores !== undefined &&
            this.totalPacientes !== undefined &&
            this.totalCitas !== undefined) {
            this.loading = false;
        }
    }
}
