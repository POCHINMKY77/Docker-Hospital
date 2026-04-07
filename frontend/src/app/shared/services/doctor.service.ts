import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Doctor } from '../models/doctor.model';

@Injectable({
    providedIn: 'root'
})
export class DoctorService {
    private apiUrl = `${environment.apiUrl}/doctores`;

    constructor(private http: HttpClient) { }

    findAll(): Observable<Doctor[]> {
        return this.http.get<Doctor[]>(this.apiUrl);
    }

    findById(id: number): Observable<Doctor> {
        return this.http.get<Doctor>(`${this.apiUrl}/${id}`);
    }

    findByHospitalId(hospitalId: number): Observable<Doctor[]> {
        return this.http.get<Doctor[]>(`${this.apiUrl}/hospital/${hospitalId}`);
    }

    findByDepartamentoId(departamentoId: number): Observable<Doctor[]> {
        return this.http.get<Doctor[]>(`${this.apiUrl}/departamento/${departamentoId}`);
    }

    findByEspecialidad(especialidad: string): Observable<Doctor[]> {
        return this.http.get<Doctor[]>(`${this.apiUrl}/especialidad/${especialidad}`);
    }

    create(doctor: Doctor): Observable<Doctor> {
        return this.http.post<Doctor>(this.apiUrl, doctor);
    }

    update(id: number, doctor: Doctor): Observable<Doctor> {
        return this.http.put<Doctor>(`${this.apiUrl}/${id}`, doctor);
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
