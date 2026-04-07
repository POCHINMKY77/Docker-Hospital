import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DepartamentoService } from '../../../shared/services/departamento.service';
import { HospitalService } from '../../../shared/services/hospital.service';
import { Departamento } from '../../../shared/models/departamento.model';
import { Hospital } from '../../../shared/models/hospital.model';

@Component({
    selector: 'app-departamentos',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './departamentos.component.html',
    styleUrls: ['./departamentos.component.css']
})
export class DepartamentosComponent implements OnInit {
    departamentos: Departamento[] = [];
    hospitales: Hospital[] = [];
    departamentoSeleccionado: Departamento = {
        idDepartamento: 0,
        nombreDepartamento: '',
        ubicacionDepartamento: '',
        telefonoDepartamento: '',
        especialidad: '',
        hospital: { idHospital: 0, nombreHospital: '', direccionHospital: '', telefonoHospital: '', emailHospital: '', tipoHospital: '' }
    };
    editando: boolean = false;
    mensajeError: string = '';
    mensajeExito: string = '';
    loading: boolean = false;

    constructor(
        private departamentoService: DepartamentoService,
        private hospitalService: HospitalService
    ) { }

    ngOnInit(): void {
        this.cargarDepartamentos();
        this.cargarHospitales();
    }

    cargarDepartamentos(): void {
        this.loading = true;
        this.departamentoService.findAll().subscribe({
            next: (data) => {
                this.departamentos = data;
                this.loading = false;
            },
            error: () => {
                this.mensajeError = 'Error al cargar departamentos';
                this.loading = false;
            }
        });
    }

    cargarHospitales(): void {
        this.hospitalService.findAll().subscribe({
            next: (data) => {
                this.hospitales = data;
            },
            error: () => {
                console.error('Error al cargar hospitales');
            }
        });
    }

    guardar(): void {
        if (!this.departamentoSeleccionado.nombreDepartamento.trim()) {
            this.mensajeError = 'El nombre es obligatorio';
            return;
        }

        this.loading = true;

        if (this.editando && this.departamentoSeleccionado.idDepartamento) {
            this.departamentoService.update(this.departamentoSeleccionado.idDepartamento, this.departamentoSeleccionado).subscribe({
                next: () => {
                    this.mensajeExito = 'Departamento actualizado exitosamente';
                    this.cargarDepartamentos();
                    this.limpiar();
                    this.loading = false;
                    setTimeout(() => this.mensajeExito = '', 3000);
                },
                error: () => {
                    this.mensajeError = 'Error al actualizar departamento';
                    this.loading = false;
                }
            });
        } else {
            this.departamentoService.create(this.departamentoSeleccionado).subscribe({
                next: () => {
                    this.mensajeExito = 'Departamento creado exitosamente';
                    this.cargarDepartamentos();
                    this.limpiar();
                    this.loading = false;
                    setTimeout(() => this.mensajeExito = '', 3000);
                },
                error: () => {
                    this.mensajeError = 'Error al crear departamento';
                    this.loading = false;
                }
            });
        }
    }

    editar(departamento: Departamento): void {
        this.editando = true;
        this.departamentoSeleccionado = { ...departamento };
    }

    eliminar(id: number): void {
        if (confirm('¿Está seguro de eliminar este departamento?')) {
            this.departamentoService.delete(id).subscribe({
                next: () => {
                    this.mensajeExito = 'Departamento eliminado exitosamente';
                    this.cargarDepartamentos();
                    setTimeout(() => this.mensajeExito = '', 3000);
                },
                error: () => {
                    this.mensajeError = 'Error al eliminar departamento';
                }
            });
        }
    }

    limpiar(): void {
        this.departamentoSeleccionado = {
            idDepartamento: 0,
            nombreDepartamento: '',
            ubicacionDepartamento: '',
            telefonoDepartamento: '',
            especialidad: '',
            hospital: { idHospital: 0, nombreHospital: '', direccionHospital: '', telefonoHospital: '', emailHospital: '', tipoHospital: '' }
        };
        this.editando = false;
        this.mensajeError = '';
    }
}
