import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Cita } from '../models/cita.model';
import { EstadoCita } from '../models/enums';

@Injectable({
    providedIn: 'root'
})
export class CitaService {
    private apiUrl = `${environment.apiUrl}/citas`;

    constructor(private http: HttpClient) { }

    findAll(): Observable<Cita[]> {
        return this.http.get<Cita[]>(this.apiUrl);
    }

    findById(id: number): Observable<Cita> {
        return this.http.get<Cita>(`${this.apiUrl}/${id}`);
    }

    findByDoctorId(doctorId: number): Observable<Cita[]> {
        return this.http.get<Cita[]>(`${this.apiUrl}/doctor/${doctorId}`);
    }

    findByPacienteId(pacienteId: number): Observable<Cita[]> {
        return this.http.get<Cita[]>(`${this.apiUrl}/paciente/${pacienteId}`);
    }

    findByEstado(estado: EstadoCita): Observable<Cita[]> {
        return this.http.get<Cita[]>(`${this.apiUrl}/estado/${estado}`);
    }

    getHorariosDisponibles(doctorId: number, fecha: string): Observable<string[]> {
        return this.http.get<string[]>(`${this.apiUrl}/doctor/${doctorId}/horarios?fecha=${fecha}`);
    }

    solicitarCita(data: any): Observable<Cita> {
        return this.http.post<Cita>(`${this.apiUrl}/solicitar`, data);
    }

    confirmarCita(citaId: number): Observable<Cita> {
        return this.http.post<Cita>(`${this.apiUrl}/${citaId}/confirmar`, {});
    }

    cambiarEstado(citaId: number, request: any): Observable<Cita> {
        return this.http.put<Cita>(`${this.apiUrl}/${citaId}/estado`, request);
    }

    cancelarCita(citaId: number, motivo?: string): Observable<Cita> {
        return this.http.delete<Cita>(`${this.apiUrl}/${citaId}/cancelar?motivo=${motivo || ''}`);
    }
}
