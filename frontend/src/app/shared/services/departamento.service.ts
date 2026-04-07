import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Departamento } from '../models/departamento.model';

@Injectable({
    providedIn: 'root'
})
export class DepartamentoService {
    private apiUrl = `${environment.apiUrl}/departamentos`;

    constructor(private http: HttpClient) { }

    findAll(): Observable<Departamento[]> {
        return this.http.get<Departamento[]>(this.apiUrl);
    }

    findById(id: number): Observable<Departamento> {
        return this.http.get<Departamento>(`${this.apiUrl}/${id}`);
    }

    findByHospitalId(hospitalId: number): Observable<Departamento[]> {
        return this.http.get<Departamento[]>(`${this.apiUrl}/hospital/${hospitalId}`);
    }

    create(departamento: Departamento): Observable<Departamento> {
        return this.http.post<Departamento>(this.apiUrl, departamento);
    }

    update(id: number, departamento: Departamento): Observable<Departamento> {
        return this.http.put<Departamento>(`${this.apiUrl}/${id}`, departamento);
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
