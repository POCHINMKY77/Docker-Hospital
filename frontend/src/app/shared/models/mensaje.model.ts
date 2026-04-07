import { Usuario } from './usuario.model';
import { Cita } from './cita.model';
import { TipoMensaje } from './enums';

export interface Mensaje {
    idMensaje: number;
    remitente: Usuario;
    destinatario: Usuario;
    cita?: Cita;
    asunto: string;
    contenido: string;
    fechaEnvio: string;
    leido: boolean;
    tipo: TipoMensaje;
}

// Re-exportar TipoMensaje para que esté disponible desde este módulo
export { TipoMensaje };
