import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Hospital } from '../models/hospital.model';

@Injectable({
    providedIn: 'root'
})
export class HospitalService {
    private apiUrl = `${environment.apiUrl}/hospitales`;

    constructor(private http: HttpClient) { }

    findAll(): Observable<Hospital[]> {
        return this.http.get<Hospital[]>(this.apiUrl);
    }

    findById(id: number): Observable<Hospital> {
        return this.http.get<Hospital>(`${this.apiUrl}/${id}`);
    }

    create(hospital: Hospital): Observable<Hospital> {
        return this.http.post<Hospital>(this.apiUrl, hospital);
    }

    update(id: number, hospital: Hospital): Observable<Hospital> {
        return this.http.put<Hospital>(`${this.apiUrl}/${id}`, hospital);
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
