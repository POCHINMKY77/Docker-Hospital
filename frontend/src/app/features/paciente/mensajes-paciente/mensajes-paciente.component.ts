import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MensajeService } from '../../../shared/services/mensaje.service';
import { AuthService } from '../../../core/services/auth.service';
import { Mensaje, TipoMensaje } from '../../../shared/models/mensaje.model';

@Component({
    selector: 'app-mensajes-paciente',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './mensajes-paciente.component.html',
    styleUrls: ['./mensajes-paciente.component.css']
})
export class MensajesPacienteComponent implements OnInit {
    mensajes: Mensaje[] = [];
    nuevoMensaje = {
        destinatarioId: 0,
        asunto: '',
        contenido: '',
        tipo: TipoMensaje.GENERAL
    };
    tiposMensaje = Object.values(TipoMensaje);
    loading: boolean = false;
    mensajeError: string = '';
    mensajeExito: string = '';
    usuarioId: number = 0;

    constructor(
        private mensajeService: MensajeService,
        private authService: AuthService
    ) { }

    ngOnInit(): void {
        const user = this.authService.getUser();
        this.usuarioId = user?.usuarioId || 0;
        this.cargarMensajes();
    }

    cargarMensajes(): void {
        this.loading = true;
        this.mensajeService.getRecibidos().subscribe({
            next: (data) => {
                this.mensajes = data;
                this.loading = false;
            },
            error: () => {
                this.mensajeError = 'Error al cargar mensajes';
                this.loading = false;
            }
        });
    }

    enviarMensaje(): void {
        if (!this.nuevoMensaje.destinatarioId || !this.nuevoMensaje.asunto || !this.nuevoMensaje.contenido) {
            this.mensajeError = 'Complete todos los campos';
            return;
        }

        this.loading = true;
        this.mensajeService.enviarMensaje(this.nuevoMensaje).subscribe({
            next: () => {
                this.mensajeExito = 'Mensaje enviado exitosamente';
                this.limpiarFormulario();
                this.cargarMensajes();
                this.loading = false;
                setTimeout(() => this.mensajeExito = '', 3000);
            },
            error: () => {
                this.mensajeError = 'Error al enviar mensaje';
                this.loading = false;
            }
        });
    }

    marcarComoLeido(id: number): void {
        this.mensajeService.marcarComoLeido(id).subscribe({
            next: () => {
                const mensaje = this.mensajes.find(m => m.idMensaje === id);
                if (mensaje) mensaje.leido = true;
            },
            error: () => {
                console.error('Error al marcar como leído');
            }
        });
    }

    limpiarFormulario(): void {
        this.nuevoMensaje = {
            destinatarioId: 0,
            asunto: '',
            contenido: '',
            tipo: TipoMensaje.GENERAL
        };
        this.mensajeError = '';
    }

    formatearFecha(fecha: string): string {
        return new Date(fecha).toLocaleString('es-ES');
    }

    getTipoIcono(tipo: TipoMensaje): string {
        const iconos: Record<string, string> = {
            'SOLICITUD_CITA': '📅',
            'CONFIRMACION_CITA': '✅',
            'RECORDATORIO': '⏰',
            'CANCELACION': '❌',
            'GENERAL': '💬'
        };
        return iconos[tipo] || '💬';
    }
}
