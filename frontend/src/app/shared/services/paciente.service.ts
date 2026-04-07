import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Paciente } from '../models/paciente.model';

@Injectable({
    providedIn: 'root'
})
export class PacienteService {
    private apiUrl = `${environment.apiUrl}/pacientes`;

    constructor(private http: HttpClient) { }

    findAll(): Observable<Paciente[]> {
        return this.http.get<Paciente[]>(this.apiUrl);
    }

    findById(id: number): Observable<Paciente> {
        return this.http.get<Paciente>(`${this.apiUrl}/${id}`);
    }

    findByCedula(cedula: string): Observable<Paciente> {
        return this.http.get<Paciente>(`${this.apiUrl}/cedula/${cedula}`);
    }

    create(paciente: Paciente): Observable<Paciente> {
        return this.http.post<Paciente>(this.apiUrl, paciente);
    }

    update(id: number, paciente: Paciente): Observable<Paciente> {
        return this.http.put<Paciente>(`${this.apiUrl}/${id}`, paciente);
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
