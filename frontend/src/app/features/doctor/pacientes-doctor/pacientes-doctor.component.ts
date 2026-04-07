import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CitaService } from '../../../shared/services/cita.service';
import { Cita } from '../../../shared/models/cita.model';

@Component({
    selector: 'app-pacientes-doctor',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './pacientes-doctor.component.html',
    styleUrls: ['./pacientes-doctor.component.css']
})
export class PacientesDoctorComponent implements OnInit {
    pacientes: any[] = [];
    loading: boolean = false;
    mensajeError: string = '';

    constructor(private citaService: CitaService) { }

    ngOnInit(): void {
        this.cargarPacientes();
    }

    cargarPacientes(): void {
        this.loading = true;
        this.citaService.findAll().subscribe({
            next: (citas) => {
                // Obtener pacientes únicos de las citas
                const pacientesMap = new Map();
                citas.forEach(cita => {
                    if (cita.paciente && !pacientesMap.has(cita.paciente.idPaciente)) {
                        pacientesMap.set(cita.paciente.idPaciente, {
                            id: cita.paciente.idPaciente,
                            nombre: cita.paciente.nombrePaciente,
                            apellido: cita.paciente.apellidoPaciente,
                            cedula: cita.paciente.cedulaPaciente,
                            telefono: cita.paciente.telefonoPaciente,
                            email: cita.paciente.emailPaciente,
                            ultimaCita: cita.fechaHoraCita
                        });
                    }
                });
                this.pacientes = Array.from(pacientesMap.values());
                this.loading = false;
            },
            error: () => {
                this.mensajeError = 'Error al cargar pacientes';
                this.loading = false;
            }
        });
    }
}
