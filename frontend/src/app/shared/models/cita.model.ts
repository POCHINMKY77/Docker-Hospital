import { Doctor } from './doctor.model';
import { Paciente } from './paciente.model';
import { EstadoCita } from './enums';

export interface Cita {
    idCita: number;
    fechaHoraCita: string;
    motivoConsulta: string;
    estadoCita: EstadoCita;
    observaciones?: string;
    fechaSolicitud: string;
    fechaConfirmacion?: string;
    fechaCompletada?: string;
    mensajeDoctor?: string;
    mensajePaciente?: string;
    requiereAprobacion: boolean;
    doctor: Doctor;
    paciente: Paciente;
}

// Re-exportar EstadoCita para que esté disponible desde este módulo
export { EstadoCita };
