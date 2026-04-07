import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  credentials = {
    username: '',
    password: ''
  };
  errorMessage: string = '';
  loading: boolean = false;

  constructor(private authService: AuthService, private router: Router) { }

  onSubmit(): void {
    if (!this.credentials.username || !this.credentials.password) {
      this.errorMessage = 'Por favor complete todos los campos';
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this.authService.login(this.credentials).subscribe({
      next: (response) => {
        console.log('Login exitoso, rol:', response.rol);

        if (response.rol === 'ADMIN_RED_MEDICA') {
          this.router.navigate(['/admin-red/dashboard']);
        } else if (response.rol === 'ADMIN_HOSPITAL') {
          this.router.navigate(['/admin-hospital/dashboard']);
        } else if (response.rol === 'DOCTOR') {
          this.router.navigate(['/doctor/dashboard']);
        } else if (response.rol === 'PACIENTE') {
          this.router.navigate(['/paciente/dashboard']);
        } else {
          this.router.navigate(['/citas']);
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Error en login:', error);
        this.errorMessage = error.error?.message || 'Credenciales inválidas';
        this.loading = false;
      }
    });
  }
}
