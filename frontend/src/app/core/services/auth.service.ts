import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface LoginRequest {
    username: string;
    password: string;
}

export interface LoginResponse {
    token: string;
    username: string;
    email: string;
    rol: string;
    usuarioId: number;
    hospitalId: number | null;
    doctorId: number | null;
    pacienteId: number | null;
}

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private apiUrl = `${environment.apiUrl}/auth`;

    constructor(private http: HttpClient) {
        console.log('AuthService iniciado, API URL:', this.apiUrl);
    }

    login(credentials: LoginRequest): Observable<LoginResponse> {
        console.log('Enviando login a:', `${this.apiUrl}/login`);
        console.log('Credenciales:', credentials);

        return this.http.post<LoginResponse>(`${this.apiUrl}/login`, credentials).pipe(
            tap(response => {
                console.log('Respuesta del servidor:', response);
                if (response.token) {
                    localStorage.setItem('token', response.token);
                    localStorage.setItem('user', JSON.stringify(response));
                }
            })
        );
    }

    register(usuario: any): Observable<any> {
        console.log('Enviando registro a:', `${this.apiUrl}/register`);
        console.log('Datos de registro:', usuario);
        return this.http.post(`${this.apiUrl}/register`, usuario);
    }

    logout(): void {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    }

    getToken(): string | null {
        return localStorage.getItem('token');
    }

    getUser(): LoginResponse | null {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    }

    isAuthenticated(): boolean {
        return this.getToken() !== null;
    }

    getRoles(): string[] {
        const user = this.getUser();
        return user ? [user.rol] : [];
    }

    hasRole(role: string): boolean {
        const roles = this.getRoles();
        return roles.includes(role);
    }

    // AGREGAR ESTE MÉTODO
    hasAnyRole(roles: string[]): boolean {
        const userRoles = this.getRoles();
        return roles.some(role => userRoles.includes(role));
    }
}
