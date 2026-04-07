import { RolUsuario } from './enums';
import { Hospital } from './hospital.model';
import { Doctor } from './doctor.model';
import { Paciente } from './paciente.model';

export interface Usuario {
    idUsuario: number;
    username: string;
    password?: string;
    email: string;
    rol: RolUsuario;
    hospital?: Hospital;
    doctor?: Doctor;
    paciente?: Paciente;
    activo: boolean;
    fechaRegistro: Date;
    ultimoAcceso?: Date;
}
