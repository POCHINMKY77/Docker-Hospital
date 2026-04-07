import { Hospital } from './hospital.model';

export interface Departamento {
    idDepartamento: number;
    nombreDepartamento: string;
    ubicacionDepartamento: string;
    telefonoDepartamento: string;
    especialidad: string;
    hospital: Hospital;
}
