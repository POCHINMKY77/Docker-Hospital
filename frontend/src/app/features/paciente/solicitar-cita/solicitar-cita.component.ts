import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CitaService } from '../../../shared/services/cita.service';
import { DoctorService } from '../../../shared/services/doctor.service';
import { Doctor } from '../../../shared/models/doctor.model';

@Component({
    selector: 'app-solicitar-cita',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './solicitar-cita.component.html',
    styleUrls: ['./solicitar-cita.component.css']
})
export class SolicitarCitaComponent implements OnInit {
    doctores: Doctor[] = [];
    doctorSeleccionadoId: number = 0;
    fechaSeleccionada: string = '';
    horariosDisponibles: string[] = [];
    horarioSeleccionado: string = '';

    solicitud = {
        doctorId: 0,
        fechaHoraCita: '',
        motivoConsulta: '',
        mensajePaciente: ''
    };

    mensajeError: string = '';
    mensajeExito: string = '';
    loading: boolean = false;

    constructor(
        private citaService: CitaService,
        private doctorService: DoctorService
    ) { }

    ngOnInit(): void {
        this.cargarDoctores();
    }

    cargarDoctores(): void {
        this.doctorService.findAll().subscribe({
            next: (data) => {
                this.doctores = data;
                console.log('Doctores cargados:', this.doctores);
            },
            error: (error) => {
                console.error('Error al cargar doctores:', error);
                this.mensajeError = 'Error al cargar doctores';
            }
        });
    }

    cargarHorarios(): void {
        if (this.doctorSeleccionadoId && this.fechaSeleccionada) {
            console.log('Cargando horarios para doctor:', this.doctorSeleccionadoId, 'fecha:', this.fechaSeleccionada);

            this.citaService.getHorariosDisponibles(this.doctorSeleccionadoId, this.fechaSeleccionada).subscribe({
                next: (data) => {
                    console.log('Horarios recibidos del backend:', data);

                    if (data && data.length > 0) {
                        this.horariosDisponibles = data.map(horario => {
                            const fecha = new Date(horario);
                            return fecha.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
                        });
                        console.log('Horarios formateados:', this.horariosDisponibles);
                    } else {
                        this.horariosDisponibles = [];
                    }
                    this.horarioSeleccionado = '';
                },
                error: (error) => {
                    console.error('Error al cargar horarios:', error);
                    this.horariosDisponibles = [];
                    this.mensajeError = 'Error al cargar horarios';
                }
            });
        }
    }

    seleccionarHorario(horario: string): void {
        this.horarioSeleccionado = horario;

        const [hours, minutes] = horario.split(':');
        const fechaHora = new Date(this.fechaSeleccionada);
        fechaHora.setHours(parseInt(hours), parseInt(minutes), 0, 0);
        this.solicitud.fechaHoraCita = fechaHora.toISOString();

        console.log('Horario seleccionado:', horario, '->', this.solicitud.fechaHoraCita);
    }

    guardar(): void {
        console.log('=== VALIDANDO FORMULARIO ===');
        console.log('doctorSeleccionadoId:', this.doctorSeleccionadoId);
        console.log('horarioSeleccionado:', this.horarioSeleccionado);
        console.log('solicitud.motivoConsulta:', this.solicitud.motivoConsulta);

        if (!this.doctorSeleccionadoId || this.doctorSeleccionadoId === 0) {
            this.mensajeError = 'Debe seleccionar un doctor';
            return;
        }

        if (!this.horarioSeleccionado) {
            this.mensajeError = 'Debe seleccionar un horario';
            return;
        }

        if (!this.solicitud.motivoConsulta || this.solicitud.motivoConsulta.trim() === '') {
            this.mensajeError = 'Debe ingresar un motivo de consulta';
            return;
        }

        this.solicitud.doctorId = this.doctorSeleccionadoId;

        console.log('Enviando solicitud:', this.solicitud);

        this.loading = true;

        this.citaService.solicitarCita(this.solicitud).subscribe({
            next: (response) => {
                console.log('Respuesta del servidor:', response);
                this.mensajeExito = 'Cita solicitada exitosamente';
                this.limpiarFormulario();
                this.loading = false;
                setTimeout(() => { this.mensajeExito = ''; }, 3000);
            },
            error: (error) => {
                console.error('Error al solicitar cita:', error);
                this.mensajeError = error.error?.message || 'Error al solicitar cita';
                this.loading = false;
            }
        });
    }

    limpiarFormulario(): void {
        this.solicitud = {
            doctorId: 0,
            fechaHoraCita: '',
            motivoConsulta: '',
            mensajePaciente: ''
        };
        this.doctorSeleccionadoId = 0;
        this.fechaSeleccionada = '';
        this.horariosDisponibles = [];
        this.horarioSeleccionado = '';
        this.mensajeError = '';
    }
}
