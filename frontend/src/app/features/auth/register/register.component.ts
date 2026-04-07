import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';

@Component({
    selector: 'app-register',
    standalone: true,
    imports: [FormsModule, CommonModule, RouterLink],
    templateUrl: './register.component.html',
    styleUrls: ['./register.component.css']
})
export class RegisterComponent {
    usuario = {
        username: '',
        password: '',
        confirmPassword: '',
        email: '',
        rol: 'PACIENTE',
        nombre: '',
        apellido: ''
    };

    errorMessage: string = '';
    successMessage: string = '';
    loading: boolean = false;

    constructor(private authService: AuthService, private router: Router) { }

    onSubmit(): void {
        if (!this.usuario.username || !this.usuario.password || !this.usuario.email) {
            this.errorMessage = 'Por favor complete todos los campos';
            return;
        }

        if (!this.usuario.nombre || !this.usuario.apellido) {
            this.errorMessage = 'Por favor ingrese su nombre y apellido';
            return;
        }

        if (this.usuario.password !== this.usuario.confirmPassword) {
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

        const requestData = {
            username: this.usuario.username,
            password: this.usuario.password,
            email: this.usuario.email,
            rol: this.usuario.rol
        };

        this.authService.register(requestData).subscribe({
            next: (response) => {
                console.log('Registro exitoso:', response);
                this.successMessage = 'Registro exitoso. Ahora puede iniciar sesión.';
                setTimeout(() => {
                    this.router.navigate(['/login']);
                }, 2000);
                this.loading = false;
            },
            error: (error) => {
                this.errorMessage = error.error?.message || 'Error al registrar usuario';
                this.loading = false;
            }
        });
    }
}
