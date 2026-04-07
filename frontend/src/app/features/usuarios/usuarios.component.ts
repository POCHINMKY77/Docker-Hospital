import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { AuthService } from '../../core/services/auth.service';
import { SidebarComponent } from '../../shared/components/sidebar/sidebar.component';

@Component({
    selector: 'app-usuarios',
    standalone: true,
    imports: [CommonModule, FormsModule, SidebarComponent],
    templateUrl: './usuarios.component.html',
    styleUrls: ['./usuarios.component.css']
})
export class UsuariosComponent implements OnInit {
    usuarios: any[] = [];
    hospitales: any[] = [];
    doctores: any[] = [];
    pacientes: any[] = [];

    nuevoUsuario = {
        username: '',
        password: '123456',
        email: '',
        rol: 'PACIENTE',
        hospitalId: null,
        doctorId: null,
        pacienteId: null
    };

    roles = [
        { value: 'ADMIN_RED_MEDICA', label: 'Administrador Red Médica' },
        { value: 'ADMIN_HOSPITAL', label: 'Administrador Hospital' },
        { value: 'DOCTOR', label: 'Doctor' },
        { value: 'PACIENTE', label: 'Paciente' }
    ];

    mensajeError: string = '';
    mensajeExito: string = '';
    loading: boolean = false;
    userRole: string = '';

    constructor(private http: HttpClient, private authService: AuthService) { }

    ngOnInit(): void {
        const user = this.authService.getUser();
        this.userRole = user?.rol || '';
        this.cargarUsuarios();
        this.cargarHospitales();
        this.cargarDoctores();
        this.cargarPacientes();
    }

    cargarUsuarios(): void {
        this.http.get(`${environment.apiUrl}/usuarios`).subscribe({
            next: (data: any) => {
                this.usuarios = data;
            },
            error: (error) => {
                console.error('Error al cargar usuarios:', error);
            }
        });
    }

    cargarHospitales(): void {
        this.http.get(`${environment.apiUrl}/hospitales`).subscribe({
            next: (data: any) => {
                this.hospitales = data;
            },
            error: (error) => {
                console.error('Error al cargar hospitales:', error);
            }
        });
    }

    cargarDoctores(): void {
        this.http.get(`${environment.apiUrl}/doctores`).subscribe({
            next: (data: any) => {
                this.doctores = data;
            },
            error: (error) => {
                console.error('Error al cargar doctores:', error);
            }
        });
    }

    cargarPacientes(): void {
        this.http.get(`${environment.apiUrl}/pacientes`).subscribe({
            next: (data: any) => {
                this.pacientes = data;
            },
            error: (error) => {
                console.error('Error al cargar pacientes:', error);
            }
        });
    }

    crearUsuario(): void {
        if (!this.nuevoUsuario.username || !this.nuevoUsuario.email) {
            this.mensajeError = 'Complete los campos obligatorios';
            return;
        }

        this.loading = true;

        this.http.post(`${environment.apiUrl}/auth/register`, this.nuevoUsuario).subscribe({
            next: () => {
                this.mensajeExito = 'Usuario creado exitosamente';
                this.limpiarFormulario();
                this.cargarUsuarios();
                this.loading = false;
                setTimeout(() => { this.mensajeExito = ''; }, 3000);
            },
            error: (error) => {
                this.mensajeError = error.error?.error || 'Error al crear usuario';
                this.loading = false;
            }
        });
    }

    limpiarFormulario(): void {
        this.nuevoUsuario = {
            username: '',
            password: '123456',
            email: '',
            rol: 'PACIENTE',
            hospitalId: null,
            doctorId: null,
            pacienteId: null
        };
        this.mensajeError = '';
    }

    eliminarUsuario(id: number): void {
        if (confirm('¿Está seguro de eliminar este usuario?')) {
            this.http.delete(`${environment.apiUrl}/usuarios/${id}`).subscribe({
                next: () => {
                    this.mensajeExito = 'Usuario eliminado exitosamente';
                    this.cargarUsuarios();
                    setTimeout(() => { this.mensajeExito = ''; }, 3000);
                },
                error: (error) => {
                    this.mensajeError = 'Error al eliminar usuario';
                }
            });
        }
    }

    getRolTexto(rol: string): string {
        if (rol === 'ADMIN_RED_MEDICA') return 'Admin Red Médica';
        if (rol === 'ADMIN_HOSPITAL') return 'Admin Hospital';
        if (rol === 'DOCTOR') return 'Doctor';
        if (rol === 'PACIENTE') return 'Paciente';
        return rol;
    }
}
