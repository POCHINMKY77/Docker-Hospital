import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MensajeService } from '../../services/mensaje.service';
import { AuthService } from '../../services/auth.service';
import { Mensaje, TipoMensaje } from '../../models/mensaje';
import { CitaService } from '../../services/cita.service';
import { Cita } from '../../models/cita';

@Component({
    selector: 'app-mensajes',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './mensajes.component.html',
    styleUrls: ['./mensajes.component.css']
})
export class MensajesComponent implements OnInit {

    mensajes: Mensaje[] = [];
    citas: Cita[] = [];

    nuevoMensaje: Mensaje = {
        remitente: null,
        destinatario: null,
        asunto: '',
        contenido: '',
        leido: false,
        tipo: TipoMensaje.GENERAL
    };

    destinatarios: any[] = [];
    tiposMensaje = Object.values(TipoMensaje);

    mensajeError: string = '';
    mensajeExito: string = '';
    loading: boolean = false;
    usuarioActual: any = null;

    constructor(
        private mensajeService: MensajeService,
        private authService: AuthService,
        private citaService: CitaService
    ) { }

    ngOnInit(): void {
        this.cargarUsuarioActual();
        this.cargarMensajes();
        this.cargarCitas();
    }

    cargarUsuarioActual(): void {
        // Obtener información del usuario actual
        const username = this.authService.getUsername();
        const roles = this.authService.getRoles();
        this.usuarioActual = { username, roles };
    }

    cargarMensajes(): void {
        this.loading = true;
        // Por ahora usamos un ID temporal, después se obtiene del usuario autenticado
        const idUsuarioTemp = 1;
        this.mensajeService.obtenerMensajesPorUsuario(idUsuarioTemp).subscribe({
            next: (data) => {
                this.mensajes = data;
                this.loading = false;
            },
            error: (error) => {
                this.mensajeError = 'Error al cargar mensajes';
                this.loading = false;
                console.error(error);
            }
        });
    }

    cargarCitas(): void {
        this.citaService.listarCitas().subscribe({
            next: (data) => {
                this.citas = data;
            },
            error: (error) => {
                console.error('Error al cargar citas:', error);
            }
        });
    }

    enviarMensaje(): void {
        if (!this.validarFormulario()) {
            return;
        }

        this.loading = true;
        this.nuevoMensaje.fechaEnvio = new Date().toISOString();

        this.mensajeService.enviarMensaje(this.nuevoMensaje).subscribe({
            next: () => {
                this.mensajeExito = 'Mensaje enviado exitosamente';
                this.cargarMensajes();
                this.limpiarFormulario();
                this.loading = false;
                setTimeout(() => { this.mensajeExito = ''; }, 3000);
            },
            error: (error) => {
                this.mensajeError = error.error?.message || 'Error al enviar mensaje';
                this.loading = false;
            }
        });
    }

    marcarComoLeido(id: number): void {
        this.mensajeService.marcarComoLeido(id).subscribe({
            next: () => {
                const mensaje = this.mensajes.find(m => m.idMensaje === id);
                if (mensaje) {
                    mensaje.leido = true;
                }
            },
            error: (error) => {
                console.error('Error al marcar como leído:', error);
            }
        });
    }

    validarFormulario(): boolean {
        this.mensajeError = '';

        if (!this.nuevoMensaje.destinatario) {
            this.mensajeError = 'Debe seleccionar un destinatario';
            return false;
        }
        if (!this.nuevoMensaje.asunto?.trim()) {
            this.mensajeError = 'El asunto es obligatorio';
            return false;
        }
        if (!this.nuevoMensaje.contenido?.trim()) {
            this.mensajeError = 'El contenido es obligatorio';
            return false;
        }

        return true;
    }

    limpiarFormulario(): void {
        this.nuevoMensaje = {
            remitente: null,
            destinatario: null,
            asunto: '',
            contenido: '',
            leido: false,
            tipo: TipoMensaje.GENERAL
        };
        this.mensajeError = '';
    }

    formatearFecha(fecha: string | undefined): string {
        if (!fecha) return '';
        return new Date(fecha).toLocaleString('es-ES');
    }

    obtenerIconoTipo(tipo: TipoMensaje): string {
        switch (tipo) {
            case TipoMensaje.SOLICITUD_CITA:
                return '📅';
            case TipoMensaje.CONFIRMACION_CITA:
                return '✅';
            case TipoMensaje.RECORDATORIO:
                return '⏰';
            case TipoMensaje.CANCELACION:
                return '❌';
            default:
                return '💬';
        }
    }
}
