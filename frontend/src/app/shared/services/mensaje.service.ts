import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Mensaje } from '../models/mensaje.model';

@Injectable({
    providedIn: 'root'
})
export class MensajeService {
    private apiUrl = `${environment.apiUrl}/mensajes`;

    constructor(private http: HttpClient) { }

    getRecibidos(): Observable<Mensaje[]> {
        return this.http.get<Mensaje[]>(`${this.apiUrl}/recibidos`);
    }

    getEnviados(): Observable<Mensaje[]> {
        return this.http.get<Mensaje[]>(`${this.apiUrl}/enviados`);
    }

    getConversacion(otroUsuarioId: number): Observable<Mensaje[]> {
        return this.http.get<Mensaje[]>(`${this.apiUrl}/conversacion/${otroUsuarioId}`);
    }

    getByCita(citaId: number): Observable<Mensaje[]> {
        return this.http.get<Mensaje[]>(`${this.apiUrl}/cita/${citaId}`);
    }

    getNoLeidosCount(): Observable<number> {
        return this.http.get<number>(`${this.apiUrl}/no-leidos/count`);
    }

    enviarMensaje(data: any): Observable<Mensaje> {
        return this.http.post<Mensaje>(`${this.apiUrl}/enviar`, data);
    }

    marcarComoLeido(mensajeId: number): Observable<Mensaje> {
        return this.http.patch<Mensaje>(`${this.apiUrl}/${mensajeId}/leido`, {});
    }

    eliminar(mensajeId: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${mensajeId}`);
    }
}
