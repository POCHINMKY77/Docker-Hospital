import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { Usuario } from '../../models/usuario';

@Component({
    selector: 'app-register',
    standalone: true,
    imports: [FormsModule, CommonModule, RouterLink],
    templateUrl: './register.component.html',
    styleUrls: ['./register.component.css']
})
export class RegisterComponent {
    usuario: Usuario = {
        username: '',
        password: '',
        email: '',
        rol: 'PACIENTE',
        activo: true
    };

    confirmPassword: string = '';
    errorMessage: string = '';
    successMessage: string = '';
    loading: boolean = false;

    roles = [
        { value: 'ADMIN_RED_MEDICA', label: 'Administrador Red Médica' },
        { value: 'ADMIN_HOSPITAL', label: 'Administrador Hospital' },
        { value: 'DOCTOR', label: 'Doctor' },
        { value: 'PACIENTE', label: 'Paciente' }
    ];

    constructor(private authService: AuthService, private router: Router) { }

    onSubmit(): void {
        if (!this.usuario.username || !this.usuario.password || !this.usuario.email) {
            this.errorMessage = 'Por favor complete todos los campos';
            return;
        }

        if (this.usuario.password !== this.confirmPassword) {
            this.errorMessage = 'Las contraseñas no coinciden';
            return;
        }

        if (this.usuario.password.length < 6) {
            this.errorMessage = 'La contraseña debe tener al menos 6 caracteres';
            return;
        }

        this.loading = true;
        this.errorMessage = '';
        this.successMessage = '';

        this.authService.register(this.usuario).subscribe({
            next: () => {
                this.successMessage = 'Registro exitoso. Ahora puede iniciar sesión.';
                setTimeout(() => {
                    this.router.navigate(['/login']);
                }, 2000);
            },
            error: (error: any) => {
                this.errorMessage = error.error?.error || error.error?.message || 'Error al registrar usuario';
                this.loading = false;
            }
        });
    }
}
