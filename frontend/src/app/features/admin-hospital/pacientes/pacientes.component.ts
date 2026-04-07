import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PacienteService } from '../../../shared/services/paciente.service';
import { Paciente } from '../../../shared/models/paciente.model';

@Component({
    selector: 'app-pacientes',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './pacientes.component.html',
    styleUrls: ['./pacientes.component.css']
})
export class PacientesComponent implements OnInit {
    pacientes: Paciente[] = [];
    pacienteSeleccionado: Paciente = {
        idPaciente: 0,
        nombrePaciente: '',
        apellidoPaciente: '',
        cedulaPaciente: '',
        fechaNacimiento: '',
        telefonoPaciente: '',
        emailPaciente: '',
        direccionPaciente: '',
        tipoSangre: ''
    };
    tiposSangre = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
    editando: boolean = false;
    mensajeError: string = '';
    mensajeExito: string = '';
    loading: boolean = false;

    constructor(private pacienteService: PacienteService) { }

    ngOnInit(): void {
        this.cargarPacientes();
    }

    cargarPacientes(): void {
        this.loading = true;
        this.pacienteService.findAll().subscribe({
            next: (data) => {
                this.pacientes = data;
                this.loading = false;
            },
            error: () => {
                this.mensajeError = 'Error al cargar pacientes';
                this.loading = false;
            }
        });
    }

    guardar(): void {
        if (!this.validar()) return;

        this.loading = true;

        if (this.editando && this.pacienteSeleccionado.idPaciente) {
            this.pacienteService.update(this.pacienteSeleccionado.idPaciente, this.pacienteSeleccionado).subscribe({
                next: () => {
                    this.mensajeExito = 'Paciente actualizado exitosamente';
                    this.cargarPacientes();
                    this.limpiar();
                    this.loading = false;
                    setTimeout(() => this.mensajeExito = '', 3000);
                },
                error: () => {
                    this.mensajeError = 'Error al actualizar paciente';
                    this.loading = false;
                }
            });
        } else {
            this.pacienteService.create(this.pacienteSeleccionado).subscribe({
                next: () => {
                    this.mensajeExito = 'Paciente creado exitosamente';
                    this.cargarPacientes();
                    this.limpiar();
                    this.loading = false;
                    setTimeout(() => this.mensajeExito = '', 3000);
                },
                error: () => {
                    this.mensajeError = 'Error al crear paciente';
                    this.loading = false;
                }
            });
        }
    }

    editar(paciente: Paciente): void {
        this.editando = true;
        this.pacienteSeleccionado = { ...paciente };
    }

    eliminar(id: number): void {
        if (confirm('¿Está seguro de eliminar este paciente?')) {
            this.pacienteService.delete(id).subscribe({
                next: () => {
                    this.mensajeExito = 'Paciente eliminado exitosamente';
                    this.cargarPacientes();
                    setTimeout(() => this.mensajeExito = '', 3000);
                },
                error: () => {
                    this.mensajeError = 'Error al eliminar paciente';
                }
            });
        }
    }

    validar(): boolean {
        if (!this.pacienteSeleccionado.nombrePaciente.trim()) {
            this.mensajeError = 'El nombre es obligatorio';
            return false;
        }
        if (!this.pacienteSeleccionado.apellidoPaciente.trim()) {
            this.mensajeError = 'El apellido es obligatorio';
            return false;
        }
        if (!this.pacienteSeleccionado.cedulaPaciente.trim()) {
            this.mensajeError = 'La cédula es obligatoria';
            return false;
        }
        if (!this.pacienteSeleccionado.emailPaciente.trim()) {
            this.mensajeError = 'El email es obligatorio';
            return false;
        }
        return true;
    }

    limpiar(): void {
        this.pacienteSeleccionado = {
            idPaciente: 0,
            nombrePaciente: '',
            apellidoPaciente: '',
            cedulaPaciente: '',
            fechaNacimiento: '',
            telefonoPaciente: '',
            emailPaciente: '',
            direccionPaciente: '',
            tipoSangre: ''
        };
        this.editando = false;
        this.mensajeError = '';
    }
}
