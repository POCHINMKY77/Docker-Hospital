import { Hospital } from './hospital.model';
import { Departamento } from './departamento.model';
import { DiaSemana } from './enums';

export interface Doctor {
    idDoctor: number;
    nombreDoctor: string;
    apellidoDoctor: string;
    cedulaDoctor: string;
    especialidadDoctor: string;
    telefonoDoctor: string;
    emailDoctor: string;
    horaInicio: string;
    horaFin: string;
    horasPorDia: number;
    diasLaborales: DiaSemana[];
    duracionCitaMinutos: number;
    hospital: Hospital;
    departamento: Departamento;
}
