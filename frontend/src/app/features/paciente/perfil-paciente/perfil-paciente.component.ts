import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { PacienteService } from '../../../shared/services/paciente.service';
import { Paciente } from '../../../shared/models/paciente.model';

@Component({
    selector: 'app-perfil-paciente',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './perfil-paciente.component.html',
    styleUrls: ['./perfil-paciente.component.css']
})
export class PerfilPacienteComponent implements OnInit {
    paciente: Paciente = {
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

    usuarioActual: any = null;
    editando: boolean = false;
    loading: boolean = false;
    mensajeError: string = '';
    mensajeExito: string = '';

    tiposSangre = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

    constructor(
        private authService: AuthService,
        private pacienteService: PacienteService
    ) { }

    ngOnInit(): void {
        this.cargarPerfil();
    }

    cargarPerfil(): void {
        this.loading = true;
        const user = this.authService.getUser();
        this.usuarioActual = user;

        // Buscar paciente por email del usuario logueado
        if (user && user.email) {
            this.pacienteService.findAll().subscribe({
                next: (pacientes) => {
                    const pacienteEncontrado = pacientes.find(p => p.emailPaciente === user.email);
                    if (pacienteEncontrado) {
                        this.paciente = pacienteEncontrado;
                    } else {
                        // Si no existe, crear uno nuevo con datos del usuario
                        this.paciente.emailPaciente = user.email;
                        this.paciente.nombrePaciente = user.username || '';
                    }
                    this.loading = false;
                },
                error: () => {
                    this.mensajeError = 'Error al cargar perfil';
                    this.loading = false;
                }
            });
        } else {
            this.loading = false;
        }
    }

    guardar(): void {
        if (!this.validar()) return;

        this.loading = true;

        if (this.paciente.idPaciente && this.paciente.idPaciente > 0) {
            // Actualizar paciente existente
            this.pacienteService.update(this.paciente.idPaciente, this.paciente).subscribe({
                next: () => {
                    this.mensajeExito = 'Perfil actualizado exitosamente';
                    this.editando = false;
                    this.loading = false;
                    setTimeout(() => this.mensajeExito = '', 3000);
                },
                error: () => {
                    this.mensajeError = 'Error al actualizar perfil';
                    this.loading = false;
                }
            });
        } else {
            // Crear nuevo paciente
            this.pacienteService.create(this.paciente).subscribe({
                next: (nuevoPaciente) => {
                    this.paciente = nuevoPaciente;
                    this.mensajeExito = 'Perfil creado exitosamente';
                    this.editando = false;
                    this.loading = false;
                    setTimeout(() => this.mensajeExito = '', 3000);
                },
                error: () => {
                    this.mensajeError = 'Error al crear perfil';
                    this.loading = false;
                }
            });
        }
    }

    validar(): boolean {
        if (!this.paciente.nombrePaciente?.trim()) {
            this.mensajeError = 'El nombre es obligatorio';
            return false;
        }
        if (!this.paciente.apellidoPaciente?.trim()) {
            this.mensajeError = 'El apellido es obligatorio';
            return false;
        }
        return true;
    }

    cancelar(): void {
        this.editando = false;
        this.cargarPerfil();
        this.mensajeError = '';
    }

    formatearFecha(fecha: string): string {
        if (!fecha) return '';
        return new Date(fecha).toLocaleDateString('es-ES');
    }
}
